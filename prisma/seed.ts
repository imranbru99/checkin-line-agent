import bcrypt from "bcryptjs";
import { prisma } from "../src/lib/db";
import { daysCsv } from "../src/lib/csv";
import { isoDate, parseDay, shiftIso, todayIso } from "../src/lib/dates";
import { sentenceHeld } from "../src/lib/guard";
import { assertHeldSentenceDropped } from "../src/lib/hold-check";
import { processDueJobs } from "../src/lib/jobs";
import { storeSentence } from "../src/lib/notes";
import { PERMISSIONS, STAFF_EXCLUDED, USER_PERMISSIONS } from "../src/lib/permissions";

function article(blocks: string[]) {
  return blocks.join("\n\n");
}

async function main() {
  await prisma.job.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.auditLog.deleteMany();
  await prisma.note.deleteMany();
  await prisma.day.deleteMany();
  await prisma.contactMessage.deleteMany();
  await prisma.rolePermission.deleteMany();
  await prisma.user.deleteMany();
  await prisma.permission.deleteMany();
  await prisma.role.deleteMany();
  await prisma.mediaAsset.deleteMany();
  await prisma.setting.deleteMany();
  await prisma.blogPost.deleteMany();
  await prisma.testimonial.deleteMany();
  await prisma.pricingPlan.deleteMany();

  const permissionRows = [];
  for (const item of PERMISSIONS) {
    permissionRows.push(await prisma.permission.create({ data: item }));
  }
  const excluded = new Set<string>(STAFF_EXCLUDED);
  const userKeys = new Set<string>(USER_PERMISSIONS);

  const adminRole = await prisma.role.create({
    data: {
      name: "ADMIN",
      description: "Full control of this Day Word install, including role permissions, account deletion, and the wordEnabled flag.",
    },
  });
  const staffRole = await prisma.role.create({
    data: {
      name: "STAFF",
      description: "House desk. Edit days, run DAY_WORD, and manage the journal. Cannot edit roles or delete accounts.",
    },
  });
  const userRole = await prisma.role.create({
    data: {
      name: "USER",
      description: "Personal day book. Save your own mood word and sentence, and read your own lines.",
    },
  });

  await prisma.rolePermission.createMany({
    data: permissionRows.map((permission) => ({ roleId: adminRole.id, permissionId: permission.id })),
  });
  await prisma.rolePermission.createMany({
    data: permissionRows
      .filter((permission) => !excluded.has(permission.key))
      .map((permission) => ({ roleId: staffRole.id, permissionId: permission.id })),
  });
  await prisma.rolePermission.createMany({
    data: permissionRows
      .filter((permission) => userKeys.has(permission.key))
      .map((permission) => ({ roleId: userRole.id, permissionId: permission.id })),
  });

  const staffPerms = await prisma.rolePermission.findMany({
    where: { roleId: staffRole.id },
    include: { permission: true },
  });
  if (staffPerms.some((row) => row.permission.key === "users.delete" || row.permission.key === "roles.write")) {
    throw new Error("Staff seed includes a blocked permission.");
  }

  const [adminHash, staffHash, userHash] = await Promise.all([
    bcrypt.hash("Admin12345!", 10),
    bcrypt.hash("Staff12345!", 10),
    bcrypt.hash("User12345!", 10),
  ]);

  const admin = await prisma.user.create({
    data: {
      email: "admin@dayword.test",
      passwordHash: adminHash,
      name: "Leona Voss",
      phone: "01225 000 410",
      address: "12 Linen Court, Bath",
      roleId: adminRole.id,
    },
  });
  await prisma.user.create({
    data: {
      email: "staff@dayword.test",
      passwordHash: staffHash,
      name: "Ellis Hart",
      phone: "01225 000 414",
      address: "12 Linen Court, Bath",
      roleId: staffRole.id,
    },
  });
  const member = await prisma.user.create({
    data: {
      email: "user@dayword.test",
      passwordHash: userHash,
      name: "Mina Sol",
      phone: "01225 000 418",
      address: "4 Violet Yard, Bath",
      roleId: userRole.id,
    },
  });

  await prisma.setting.createMany({
    data: [
      { key: "companyName", value: "Day Word" },
      { key: "supportEmail", value: "hello@dayword.test" },
      { key: "bookName", value: "Linen day book" },
      { key: "wordEnabled", value: "true" },
    ],
  });

  const dayOf = parseDay(shiftIso(todayIso(), -1));
  if (!dayOf) throw new Error("Could not build the seed date.");

  const day = await prisma.day.create({
    data: {
      userId: member.id,
      dayOf,
      typedWord: "steady",
      moodWord: "",
    },
  });
  const ordinary = await storeSentence({
    dayId: day.id,
    userId: member.id,
    sentence: "The morning was quiet.",
  });
  if (!ordinary.stored) throw new Error("Ordinary sentence was not stored.");

  await prisma.job.create({
    data: {
      type: "DAY_WORD",
      payload: JSON.stringify({ dayId: day.id }),
      status: "pending",
      createdById: admin.id,
    },
  });
  await processDueJobs();

  const stored = await prisma.day.findUnique({ where: { id: day.id } });
  if (!stored || stored.moodWord !== "steady") throw new Error("DAY_WORD did not store the mood word.");
  if ((await prisma.day.count()) !== 1) throw new Error("Seed should contain one ordinary day.");
  const note = await prisma.note.findUnique({ where: { dayId: day.id } });
  if (note?.sentence !== "The morning was quiet.") throw new Error("Ordinary sentence was not kept.");

  await assertHeldSentenceDropped(day.id, member.id);

  const csv = daysCsv([{ date: isoDate(day.dayOf), moodWord: "steady" }]);
  if (!csv.startsWith("date,mood word")) throw new Error("CSV header is not date and mood word.");
  if (csv.split(/\r?\n/)[0]?.split(",").length !== 2) throw new Error("CSV must have two columns.");
  if (csv.toLowerCase().includes("morning")) throw new Error("CSV included a sentence.");

  const jobs = await prisma.job.findMany();
  for (const job of jobs) {
    const parsed = JSON.parse(job.payload) as Record<string, unknown>;
    const keys = Object.keys(parsed);
    if (keys.length !== 1 || keys[0] !== "dayId") throw new Error("DAY_WORD payload should carry only a day id.");
    if (sentenceHeld(job.payload) || sentenceHeld(job.result) || sentenceHeld(job.lastError)) {
      throw new Error("A held sentence is present on a job row.");
    }
  }

  const audits = await prisma.auditLog.findMany();
  if (audits.some((row) => sentenceHeld(row.detail))) {
    throw new Error("A held sentence is present in the audit log.");
  }

  await prisma.job.create({
    data: {
      type: "DAY_WORD",
      payload: "{",
      status: "failed",
      attempts: 1,
      lastError: "Job payload is not valid JSON.",
      createdById: admin.id,
    },
  });
  const tomorrow = parseDay(shiftIso(todayIso(), 1));
  if (!tomorrow) throw new Error("Could not build a future job time.");
  await prisma.job.create({
    data: {
      type: "DAY_WORD",
      payload: JSON.stringify({ dayId: day.id }),
      status: "pending",
      runAt: tomorrow,
      createdById: admin.id,
    },
  });

  await prisma.auditLog.create({
    data: {
      actorId: admin.id,
      action: "book.seed",
      entity: "Day",
      entityId: day.id,
      detail: "Seeded one ordinary day, stored the mood word steady, and checked that a held sentence is not written.",
    },
  });

  await prisma.blogPost.create({
    data: {
      slug: "one-word-is-a-record",
      title: "One word is a record, not a verdict",
      excerpt: "A mood word keeps the day small enough to reread. It is not a grade, and it does not need a chart of failure.",
      authorName: "Leona Voss",
      published: true,
      content: article([
        "People abandon long journals for a simple reason: the blank page asks for a story, and most days are not a story. They are a commute, a conversation, a meal, and a stretch of quiet. A one-word day log accepts that scale. You write one sentence so the day has a fact, then you choose one word so the fact has a handle.",
        "The word is a record you made, not a verdict someone else issued. Steady does not mean the day was impressive. Thin does not mean you failed to live it properly. If you start scoring the words, the book becomes a test, and tests are easy to skip. Day Word stores the word you typed and leaves the interpretation to you.",
        "That is also why the CSV is only the date and the mood word. A file of words can be scanned in a minute. The sentences stay in the book, where a single line still has room to be specific. When you export, you are sharing the handles, not the whole page.",
        "If you keep the practice for a month, read the words in order before you count them. A run of spare days might be rest. A run of loud days might be a project. The count is available in the lexicon, but the count is the second look, not the first.",
        "Close the book when the line is done. The value is the repeated act of naming the day, not the length of the entry. One honest word will still make sense when you meet it again.",
      ]),
    },
  });

  await prisma.blogPost.create({
    data: {
      slug: "write-the-sentence-first",
      title: "Write the sentence before you pick the word",
      excerpt: "The sentence is the fact. The mood word should be chosen to fit that fact, not the other way around.",
      authorName: "Ellis Hart",
      published: true,
      content: article([
        "It is tempting to pick the word first because a word feels faster. The trouble is that a word chosen in the abstract has nothing to lean on. Bright, chosen before you remember the day, often means you hope the day was bright. A sentence forces a detail: the morning was quiet, the platform was crowded, the kitchen stayed soft after supper.",
        "Write the sentence in ordinary language. Name a place, a person, or a task if that is what the day actually contained. Keep it to one sentence so you cannot hide inside a paragraph. Then read it once and ask which single word still fits if the sentence were put away.",
        "If two words fit, choose the one you would understand in six months from the CSV alone. The file will not carry the sentence. Well-rested can be a word, because a hyphen is allowed. A phrase with a space cannot, because the desk stores one token.",
        "Editing is part of the practice. If the afternoon changes the day, open the line and change the word. Day Word clears the stored mood word and queues DAY_WORD again, so the book does not pretend the old word is still current. Changing only the sentence leaves the stored word in place.",
        "The order is the whole method: sentence, then word, then stop. You do not need a rubric. You need a fact and a handle.",
      ]),
    },
  });

  await prisma.blogPost.create({
    data: {
      slug: "reading-a-month-of-words",
      title: "How to read a month of words",
      excerpt: "Lay the stored words out by date. Look for repeats. Do not turn the month into a score.",
      authorName: "Leona Voss",
      published: true,
      content: article([
        "At the end of a month, open the calendar before the lexicon. The calendar shows gaps, and gaps matter. A missing Tuesday is information. It means you did not write, not that the day was bad. Resist the urge to backfill a month with vague sentences just to make the grid look full.",
        "Then read the week strip. Seven words in a row are enough to see a shape: quiet, then crowded, then spare. If you only look at totals, three steady days and three loud days become a tie, and the order disappears. The order is the month.",
        "The lexicon is for the second pass. It answers a plainer question: which word did I actually keep using? If spare shows up eight times, you can go back to those sentences and see whether spare meant rest or whether it meant the days were hard to enter. The word does not answer that by itself. The sentence does.",
        "When you share a month with someone else, send the CSV. Date and mood word are enough for a conversation, and they leave the sentences in your book. If a sentence was never stored, it will not be in the file and it will not be on the desk. That boundary is part of reading honestly: you can only review what was kept.",
        "Put the month away after one sitting. A one-word log is a practice of return, not a dossier. Next month starts with another sentence.",
      ]),
    },
  });

  await prisma.testimonial.createMany({
    data: [
      {
        name: "Adele Quinn",
        role: "Ceramicist",
        quote: "One word on the studio shelf is the whole record. I stopped trying to write a paragraph after firing day.",
        sortOrder: 1,
      },
      {
        name: "Jonah Peck",
        role: "Teacher",
        quote: "The sentence stays in the book. The file I send my sister is only dates and words.",
        sortOrder: 2,
      },
      {
        name: "Mara Ellison",
        role: "Archivist",
        quote: "I can see a month of thin and bright without turning it into a chart of failure.",
        sortOrder: 3,
      },
    ],
  });

  await prisma.pricingPlan.createMany({
    data: [
      {
        name: "Personal",
        price: "£0",
        period: "for one book",
        description: "A private day book for one person, with a CSV of dates and mood words.",
        features: "One mood word and one sentence a day\nWeek, calendar, and lexicon\nCSV with two columns\nIn-app notice when a word is stored",
        highlighted: false,
        sortOrder: 1,
      },
      {
        name: "House",
        price: "£12",
        period: "listed per month",
        description: "A shared desk for a household. Staff can read the book and run DAY_WORD. No card is taken here.",
        features: "Everything in Personal\nStaff can edit days\nHouse job button\nStaff cannot delete accounts",
        highlighted: true,
        sortOrder: 2,
      },
      {
        name: "Studio",
        price: "£36",
        period: "listed per month",
        description: "For a small studio that wants roles, an audit trail, and the wordEnabled switch.",
        features: "Everything in House\nRole permissions for an admin\nAudit log\nJournal editing",
        highlighted: false,
        sortOrder: 3,
      },
    ],
  });

  await prisma.mediaAsset.createMany({
    data: [
      {
        name: "Violet stitch mark",
        path: "/icon",
        mime: "image/png",
        note: "Drawn by the app icon route. This row is a register entry, not an uploaded file.",
      },
      {
        name: "Word card",
        path: "/words",
        mime: "text/html",
        note: "Public lexicon of example mood words. The words are teaching examples, not a scale.",
      },
      {
        name: "Practice page",
        path: "/practice",
        mime: "text/html",
        note: "The four-step page: date, sentence, word, then DAY_WORD.",
      },
    ],
  });

  await prisma.contactMessage.create({
    data: {
      name: "Adele Quinn",
      email: "adele@example.com",
      subject: "What is in the CSV?",
      message: "I want to send my sister a file of the month. Please confirm it is only the date and the mood word, and that the sentences stay in the book.",
      handled: false,
    },
  });

  console.log("Seeded Day Word with one ordinary day.");
}

main()
  .catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

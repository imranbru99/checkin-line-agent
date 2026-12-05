import { writeAudit } from "@/lib/audit";
import { isoDate } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { wordEnabled } from "@/lib/settings";

export function parseDayWordPayload(payload: string) {
  let parsed: { dayId?: string };
  try {
    parsed = JSON.parse(payload) as { dayId?: string };
  } catch {
    throw new Error("Job payload is not valid JSON.");
  }
  if (!parsed.dayId || typeof parsed.dayId !== "string") {
    throw new Error("Job payload is missing dayId.");
  }
  return { dayId: parsed.dayId };
}

export async function applyDayWord(dayId: string, actorId: string | null) {
  const day = await prisma.day.findUnique({ where: { id: dayId }, include: { user: true } });
  if (!day) throw new Error("That day is no longer in the book.");
  const when = isoDate(day.dayOf);

  if (!(await wordEnabled())) {
    const detail = `Skipped ${when} for ${day.user.email} because wordEnabled is off. The mood word was not stored.`;
    await writeAudit(actorId, "word.skip", "Day", dayId, detail);
    return detail;
  }

  if (!day.typedWord) throw new Error("That day has no mood word to store.");

  await prisma.day.update({
    where: { id: dayId },
    data: { moodWord: day.typedWord },
  });

  const detail = `DAY_WORD stored ${day.typedWord} for ${day.user.email} on ${when}.`;
  await writeAudit(actorId, "word.store", "Day", dayId, detail);

  if (day.user.notifyOnWord && day.user.active) {
    await prisma.notification.create({
      data: {
        userId: day.userId,
        title: "Mood word stored",
        body: `${when}: ${day.typedWord}. The sentence stays in the day book. The CSV keeps the date and the mood word.`,
      },
    });
  }

  return detail;
}

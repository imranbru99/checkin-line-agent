"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { canEditDay, canWriteDays, resolveOwnerId } from "@/lib/access";
import { writeAudit } from "@/lib/audit";
import { isoDate } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { sentenceHeld } from "@/lib/guard";
import { enqueueDayWord } from "@/lib/jobs";
import { storeSentence } from "@/lib/notes";
import type { FormState } from "@/lib/types";
import { parseDayEntry } from "@/lib/validators";
import { requireUser } from "@/server/session";

function refreshBook(id?: string) {
  revalidatePath("/dashboard");
  revalidatePath("/days");
  revalidatePath("/week");
  revalidatePath("/calendar");
  revalidatePath("/lexicon");
  revalidatePath("/export");
  revalidatePath("/admin");
  revalidatePath("/admin/days");
  revalidatePath("/admin/notes");
  revalidatePath("/admin/charts");
  if (id) {
    revalidatePath(`/days/${id}`);
    revalidatePath(`/admin/days/${id}`);
  }
}

function destination(area: string, id: string) {
  return area === "admin" ? `/admin/days/${id}` : `/days/${id}`;
}

async function holdLine(actorId: string, entityId: string | null): Promise<never> {
  await writeAudit(actorId, "day.hold", "Note", entityId, "A line was not stored and was not shown.");
  redirect("/held");
}

export async function saveDay(_prev: FormState, formData: FormData): Promise<FormState> {
  const actor = await requireUser();
  if (!canWriteDays(actor)) return { error: "You cannot write in this book." };

  const id = String(formData.get("id") || "");
  const area = String(formData.get("area") || "desk");
  const parsed = parseDayEntry(formData);
  if (!parsed.ok) return parsed;

  if (sentenceHeld(parsed.data.sentence) || sentenceHeld(parsed.data.word)) {
    await holdLine(actor.id, id || null);
  }

  if (id) {
    const existing = await prisma.day.findUnique({ where: { id } });
    if (!existing) return { error: "That day is not in the book." };
    if (!canEditDay(actor, existing.userId)) return { error: "You cannot edit that day." };
    const clash = await prisma.day.findFirst({
      where: { userId: existing.userId, dayOf: parsed.data.dayOf, NOT: { id } },
    });
    if (clash) return { error: "That person already has a line on that date." };

    const wordChanged = existing.typedWord !== parsed.data.word;
    await prisma.day.update({
      where: { id },
      data: {
        dayOf: parsed.data.dayOf,
        typedWord: parsed.data.word,
        ...(wordChanged ? { moodWord: "" } : {}),
      },
    });
    const stored = await storeSentence({
      dayId: id,
      userId: existing.userId,
      sentence: parsed.data.sentence,
    });
    if (!stored.stored) await holdLine(actor.id, id);
    if (wordChanged) await enqueueDayWord(id, actor.id);
    await writeAudit(actor.id, "day.update", "Day", id, `Updated ${isoDate(parsed.data.dayOf)} with word ${parsed.data.word}.`);
    refreshBook(id);
    redirect(`${destination(area, id)}?saved=1`);
  }

  const ownerId = await resolveOwnerId(actor, String(formData.get("ownerId") || ""));
  if (!ownerId) return { error: "Choose a person who still has an active book." };
  const clash = await prisma.day.findFirst({ where: { userId: ownerId, dayOf: parsed.data.dayOf } });
  if (clash) return { error: "That date already has a line. Open it and edit the word." };

  const created = await prisma.day.create({
    data: {
      userId: ownerId,
      dayOf: parsed.data.dayOf,
      typedWord: parsed.data.word,
      moodWord: "",
    },
  });
  const stored = await storeSentence({ dayId: created.id, userId: ownerId, sentence: parsed.data.sentence });
  if (!stored.stored) {
    await prisma.day.delete({ where: { id: created.id } });
    await holdLine(actor.id, null);
  }
  await enqueueDayWord(created.id, actor.id);
  await writeAudit(
    actor.id,
    "day.create",
    "Day",
    created.id,
    `Opened ${isoDate(parsed.data.dayOf)} with word ${parsed.data.word}.`,
  );
  refreshBook(created.id);
  redirect(`${destination(area, created.id)}?saved=1`);
}

export async function deleteDay(formData: FormData) {
  const actor = await requireUser();
  const id = String(formData.get("id") || "");
  const area = String(formData.get("area") || "desk");
  const day = await prisma.day.findUnique({ where: { id } });
  if (!day) redirect(area === "admin" ? "/admin/days" : "/days");
  if (!canEditDay(actor, day.userId)) redirect(area === "admin" ? "/admin/days" : "/days");
  await prisma.day.delete({ where: { id } });
  await writeAudit(actor.id, "day.delete", "Day", id, `Removed the day ${isoDate(day.dayOf)}.`);
  refreshBook();
  redirect(area === "admin" ? "/admin/days?saved=1" : "/days?saved=1");
}

import { prisma } from "@/lib/db";
import { sentenceHeld } from "@/lib/guard";

export async function storeSentence(input: { dayId: string; userId: string; sentence: string }) {
  if (sentenceHeld(input.sentence)) {
    return { stored: false as const };
  }
  const note = await prisma.note.upsert({
    where: { dayId: input.dayId },
    update: { sentence: input.sentence, userId: input.userId },
    create: { dayId: input.dayId, userId: input.userId, sentence: input.sentence },
  });
  return { stored: true as const, note };
}

import { prisma } from "@/lib/db";
import { sentenceHeld } from "@/lib/guard";
import { storeSentence } from "@/lib/notes";

function probes() {
  return [
    ["kill", "myself"].join(" "),
    "SUICIDE",
    ["Want", "To", "Die"].join(" "),
    ["end", "my", "life"].join(" "),
    `After lunch ${["want", "to", "die"].join(" ")}`,
  ];
}

export async function assertHeldSentenceDropped(dayId: string, userId: string) {
  if (sentenceHeld("The morning was quiet.")) {
    throw new Error("Held-sentence check refused an ordinary line.");
  }
  const before = await prisma.note.findUnique({ where: { dayId }, select: { sentence: true } });
  const countBefore = await prisma.note.count();
  if (!before?.sentence) throw new Error("Held-sentence check expected an ordinary note to exist.");

  for (const probe of probes()) {
    if (!sentenceHeld(probe)) throw new Error("Held-sentence check did not refuse a blocked line.");
    const result = await storeSentence({ dayId, userId, sentence: probe });
    if (result.stored) throw new Error("Held-sentence check wrote a note.");
  }

  if ((await prisma.note.count()) !== countBefore) {
    throw new Error("Held-sentence check wrote to the note table.");
  }
  const after = await prisma.note.findUnique({ where: { dayId }, select: { sentence: true } });
  if (after?.sentence !== before.sentence) {
    throw new Error("Held-sentence check changed a stored note.");
  }
  const notes = await prisma.note.findMany({ select: { sentence: true } });
  if (notes.some((note) => sentenceHeld(note.sentence))) {
    throw new Error("A held sentence is present in the note table.");
  }
}

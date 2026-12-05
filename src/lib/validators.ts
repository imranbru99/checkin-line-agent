import { parseDay, todayIso } from "@/lib/dates";

export type DayInput = {
  dayOf: Date;
  word: string;
  sentence: string;
};

export function cleanEmail(value: FormDataEntryValue | null) {
  return String(value || "")
    .trim()
    .toLowerCase();
}

export function validEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 160;
}

export function cleanText(value: FormDataEntryValue | null, max: number) {
  return String(value || "")
    .trim()
    .replace(/\s+/g, " ")
    .slice(0, max);
}

export function cleanSentence(value: FormDataEntryValue | null, max: number) {
  return String(value || "")
    .replace(/\r\n/g, "\n")
    .trim()
    .slice(0, max);
}

export function slugify(value: string) {
  const slug = value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
  return slug || "note";
}

export function safeNext(value: FormDataEntryValue | null) {
  if (typeof value !== "string") return "/dashboard";
  if (!value.startsWith("/") || value.startsWith("//") || value.includes("\\") || value.includes("?")) {
    return "/dashboard";
  }
  return value;
}

export function parseMoodWord(value: FormDataEntryValue | null) {
  const word = String(value || "")
    .trim()
    .toLowerCase();
  if (!/^[a-z][a-z'-]{1,23}$/.test(word)) return null;
  return word;
}

export function parseDayEntry(formData: FormData): { ok: true; data: DayInput } | { ok: false; error: string } {
  const dayOf = parseDay(String(formData.get("dayOf") || ""));
  const word = parseMoodWord(formData.get("word"));
  const sentence = cleanSentence(formData.get("sentence"), 500);

  if (!dayOf) return { ok: false, error: "Enter the calendar date for this line." };
  if (dayOf.toISOString().slice(0, 10) > todayIso()) {
    return { ok: false, error: "A day line cannot be dated in the future." };
  }
  if (!word) {
    return { ok: false, error: "Enter one mood word, using letters, with an optional hyphen or apostrophe." };
  }
  if (sentence.length < 8) return { ok: false, error: "Write one sentence of at least a few words." };
  if (sentence.includes("\n")) return { ok: false, error: "Keep the day to a single sentence." };

  return { ok: true, data: { dayOf, word, sentence } };
}

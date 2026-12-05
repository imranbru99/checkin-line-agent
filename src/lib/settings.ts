import { prisma } from "@/lib/db";

export async function getSetting(key: string, fallback = "") {
  const row = await prisma.setting.findUnique({ where: { key } });
  return row?.value ?? fallback;
}

export async function wordEnabled() {
  return (await getSetting("wordEnabled", "true")) === "true";
}

export async function publicBrand() {
  const [companyName, supportEmail, bookName, wordsOn] = await Promise.all([
    getSetting("companyName", "Day Word"),
    getSetting("supportEmail", "hello@dayword.test"),
    getSetting("bookName", "Linen day book"),
    wordEnabled(),
  ]);
  return { companyName, supportEmail, bookName, wordEnabled: wordsOn };
}

import { prisma } from "@/lib/db";

export const dayInclude = {
  user: { select: { id: true, name: true, email: true } },
  note: true,
} as const;

export async function loadDay(id: string) {
  return prisma.day.findUnique({ where: { id }, include: dayInclude });
}

export type DayRecord = NonNullable<Awaited<ReturnType<typeof loadDay>>>;

import { NextResponse } from "next/server";
import { canExportAll, canReadDays, dayWhere } from "@/lib/access";
import { daysCsv } from "@/lib/csv";
import { isoDate } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { getSessionUser } from "@/server/session";

export async function GET(request: Request) {
  const user = await getSessionUser();
  if (!user) return NextResponse.redirect(new URL("/login", request.url));
  if (!canReadDays(user)) return NextResponse.redirect(new URL("/dashboard", request.url));

  const rows = await prisma.day.findMany({
    where: { ...(canExportAll(user) ? {} : dayWhere(user)), moodWord: { not: "" } },
    select: { dayOf: true, moodWord: true },
    orderBy: { dayOf: "asc" },
  });
  const csv = daysCsv(rows.map((row) => ({ date: isoDate(row.dayOf), moodWord: row.moodWord })));
  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="day-word.csv"',
      "Cache-Control": "no-store",
    },
  });
}

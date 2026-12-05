import Link from "next/link";
import { PageIntro } from "@/components/bits";
import { dayWhere } from "@/lib/access";
import { isoDate, monthCells, monthKey, parseMonth, shiftMonth } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { requireUser } from "@/server/session";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default async function CalendarPage({
  searchParams,
}: {
  searchParams: Promise<{ month?: string }>;
}) {
  const user = await requireUser();
  const query = await searchParams;
  const current = parseMonth(query.month);
  const prev = shiftMonth(current.year, current.month, -1);
  const next = shiftMonth(current.year, current.month, 1);
  const start = new Date(Date.UTC(current.year, current.month - 1, 1));
  const end = new Date(Date.UTC(current.year, current.month, 0));
  const rows = await prisma.day.findMany({
    where: { AND: [dayWhere(user), { dayOf: { gte: start, lte: end } }] },
    orderBy: { dayOf: "asc" },
  });
  const byDate = new Map<string, typeof rows>();
  for (const row of rows) {
    const key = isoDate(row.dayOf);
    const list = byDate.get(key) || [];
    list.push(row);
    byDate.set(key, list);
  }
  const cells = monthCells(current.year, current.month);
  return (
    <div className="stack">
      <PageIntro kicker="Calendar" title={monthKey(current.year, current.month)} />
      <div className="row-actions">
        <Link className="btn btn-ghost" href={`/calendar?month=${monthKey(prev.year, prev.month)}`}>
          Previous
        </Link>
        <Link className="btn btn-ghost" href={`/calendar?month=${monthKey(next.year, next.month)}`}>
          Next
        </Link>
      </div>
      <div className="month" aria-label="Month">
        {WEEKDAYS.map((name) => (
          <div key={name} className="day-name">
            {name}
          </div>
        ))}
        {cells.map((cell, index) =>
          cell ? (
            <div key={cell.iso} className="day-cell">
              <strong>{cell.label}</strong>
              {(byDate.get(cell.iso) || []).map((row) => (
                <div key={row.id}>
                  <Link href={`/days/${row.id}`}>{row.moodWord || "wait"}</Link>
                </div>
              ))}
            </div>
          ) : (
            <div key={`empty-${index}`} className="day-cell empty" />
          ),
        )}
      </div>
    </div>
  );
}

import Link from "next/link";
import { PageIntro } from "@/components/bits";
import { dayWhere } from "@/lib/access";
import { isoDate, lastSeven, prettyDate } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { requireUser } from "@/server/session";

export default async function WeekPage() {
  const user = await requireUser();
  const days = lastSeven();
  const rows = await prisma.day.findMany({
    where: { AND: [dayWhere(user), { dayOf: { gte: days[0], lte: days[6] } }] },
    include: { note: true, user: { select: { name: true } } },
    orderBy: { dayOf: "asc" },
  });
  return (
    <div className="stack">
      <PageIntro kicker="Week" title="Seven dates, including today." lede="A gap is an empty day. It is not a failed streak." />
      <div className="stack">
        {days.map((date) => {
          const matches = rows.filter((row) => isoDate(row.dayOf) === isoDate(date));
          return (
            <section key={isoDate(date)} className="panel">
              <h2>{prettyDate(date)}</h2>
              {matches.length === 0 ? (
                <p className="muted">No line.</p>
              ) : (
                matches.map((row) => (
                  <p key={row.id}>
                    <Link href={`/days/${row.id}`}>{row.moodWord || "Not stored yet"}</Link>
                    {matches.length > 1 ? ` · ${row.user.name}` : ""}
                    {row.note?.sentence ? ` — ${row.note.sentence}` : ""}
                  </p>
                ))
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}

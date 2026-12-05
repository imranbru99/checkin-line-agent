import { PageIntro } from "@/components/bits";
import { canExportAll, dayWhere } from "@/lib/access";
import { prettyDate } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { requireUser } from "@/server/session";

export default async function ExportPage() {
  const user = await requireUser();
  const all = canExportAll(user);
  const rows = await prisma.day.findMany({
    where: { AND: [all ? {} : dayWhere(user), { moodWord: { not: "" } }] },
    select: { id: true, dayOf: true, moodWord: true },
    orderBy: { dayOf: "asc" },
  });
  return (
    <div className="stack">
      <PageIntro
        kicker="CSV"
        title="Date and mood word only."
        lede={
          all
            ? "This file includes every stored mood word you can see. The sentence is not a column."
            : "This file includes your stored mood words. The sentence is not a column."
        }
      />
      <p>
        <a className="btn btn-violet" href="/api/days/export">
          Download day-word.csv
        </a>
      </p>
      <table className="ledger">
        <thead>
          <tr>
            <th>Date</th>
            <th>Mood word</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              <td>{prettyDate(row.dayOf)}</td>
              <td>{row.moodWord}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {rows.length === 0 ? <p className="muted">No stored mood word to export yet.</p> : null}
    </div>
  );
}

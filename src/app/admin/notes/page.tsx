import Link from "next/link";
import { PageIntro } from "@/components/bits";
import { prettyDate } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { requireDesk } from "@/server/session";

export default async function NotesPage() {
  await requireDesk();
  const notes = await prisma.note.findMany({
    include: { day: true, user: { select: { name: true } } },
    orderBy: { createdAt: "desc" },
  });
  return (
    <div className="stack">
      <PageIntro
        kicker="Sentences"
        title="Notes kept in the book."
        lede="This list is the note table. A sentence the desk refuses is never written here."
      />
      {notes.length === 0 ? <p className="muted">No sentences are stored.</p> : null}
      <table className="ledger">
        <thead>
          <tr>
            <th>Date</th>
            <th>Person</th>
            <th>Sentence</th>
          </tr>
        </thead>
        <tbody>
          {notes.map((note) => (
            <tr key={note.id}>
              <td>
                <Link href={`/admin/days/${note.dayId}`}>{prettyDate(note.day.dayOf)}</Link>
              </td>
              <td>{note.user.name}</td>
              <td>{note.sentence}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

import Link from "next/link";
import { PrintButton } from "@/components/print-button";
import { prettyDate } from "@/lib/dates";
import type { DayRecord } from "@/lib/days";
import { deleteDay } from "@/server/day-actions";

export function DayDetail({
  day,
  area,
  showPerson,
  canEdit,
}: {
  day: DayRecord;
  area: "desk" | "admin";
  showPerson: boolean;
  canEdit: boolean;
}) {
  const base = area === "admin" ? "/admin/days" : "/days";
  return (
    <article className="stack">
      <header>
        <p className="kicker">{prettyDate(day.dayOf)}</p>
        <p className="word-tile">{day.moodWord || "Not stored yet"}</p>
        {!day.moodWord ? <p className="muted">Chosen word: {day.typedWord}. DAY_WORD has not stored it yet.</p> : null}
        {showPerson ? (
          <p className="muted">
            {day.user.name} · {day.user.email}
          </p>
        ) : null}
      </header>
      <section className="panel">
        <h2>Sentence</h2>
        {day.note?.sentence ? <p className="quote">{day.note.sentence}</p> : <p className="muted">No sentence is stored for this day.</p>}
      </section>
      {canEdit ? (
        <div className="row-actions no-print">
          <Link className="btn btn-violet" href={`${base}/${day.id}/edit`}>
            Edit
          </Link>
          <PrintButton />
          <form action={deleteDay}>
            <input type="hidden" name="id" value={day.id} />
            <input type="hidden" name="area" value={area} />
            <button className="btn btn-ghost" type="submit">
              Remove this day
            </button>
          </form>
        </div>
      ) : (
        <PrintButton />
      )}
    </article>
  );
}

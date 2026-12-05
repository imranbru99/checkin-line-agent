import Link from "next/link";
import { prettyDate } from "@/lib/dates";
import type { DayRecord } from "@/lib/days";

export function DayTable({ days, base, showPerson }: { days: DayRecord[]; base: string; showPerson: boolean }) {
  return (
    <table className="ledger">
      <thead>
        <tr>
          <th>Date</th>
          <th>Mood word</th>
          {showPerson ? <th>Person</th> : null}
          <th>Sentence</th>
        </tr>
      </thead>
      <tbody>
        {days.map((day) => (
          <tr key={day.id}>
            <td>
              <Link href={`${base}/${day.id}`}>{prettyDate(day.dayOf)}</Link>
            </td>
            <td>{day.moodWord || "Not stored yet"}</td>
            {showPerson ? <td>{day.user.name}</td> : null}
            <td>{day.note?.sentence || "No sentence stored"}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

"use client";

import { useActionState } from "react";
import { saveDay } from "@/server/day-actions";
import type { FormState, PersonOption } from "@/lib/types";

const empty: FormState = { error: "" };

export function DayEditor({
  id,
  area,
  dayOf,
  word,
  sentence,
  people,
  ownerId,
}: {
  id?: string;
  area: "desk" | "admin";
  dayOf: string;
  word: string;
  sentence: string;
  people?: PersonOption[];
  ownerId?: string;
}) {
  const [state, action, pending] = useActionState(saveDay, empty);
  return (
    <form action={action} className="fields">
      {id ? <input type="hidden" name="id" value={id} /> : null}
      <input type="hidden" name="area" value={area} />
      {state.error ? <p className="note-bad">{state.error}</p> : null}
      {people && !id ? (
        <label>
          Person
          <select name="ownerId" defaultValue={ownerId}>
            {people.map((person) => (
              <option key={person.id} value={person.id}>
                {person.name} ({person.email})
              </option>
            ))}
          </select>
        </label>
      ) : null}
      <div className="inline-fields">
        <label>
          Date
          <input name="dayOf" type="date" defaultValue={dayOf} required />
        </label>
        <label>
          Mood word
          <input name="word" defaultValue={word} required maxLength={24} autoCapitalize="none" />
        </label>
      </div>
      <label>
        Sentence
        <textarea name="sentence" defaultValue={sentence} required maxLength={500} />
      </label>
      <p className="muted">One word for the mood. One sentence for the day. The DAY_WORD job stores the word.</p>
      <button className="btn btn-violet" type="submit" disabled={pending}>
        {pending ? "Saving" : id ? "Update this day" : "Save this day"}
      </button>
    </form>
  );
}

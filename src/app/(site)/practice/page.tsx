import type { Metadata } from "next";
import { PageIntro } from "@/components/bits";

export const metadata: Metadata = { title: "Practice" };

export default function PracticePage() {
  return (
    <div className="wrap page-block prose">
      <PageIntro
        kicker="Practice"
        title="Four quiet steps, then close the book."
        lede="A one-word day log works when the sentence comes first and the word is chosen to fit it. The whole entry should take a few minutes."
      />
      <h2>1. Use the calendar day</h2>
      <p>
        Open today, or a day that has already happened. Day Word will not accept a future date. One person keeps one line
        per date. If the date already has a line, edit it instead of adding a second.
      </p>
      <h2>2. Write the sentence</h2>
      <p>
        Use one sentence of ordinary language. Name what the day actually did: a walk, a meeting, a quiet morning, a
        crowded afternoon. Do not turn the sentence into a list of tasks. If you need a second sentence, wait until
        tomorrow.
      </p>
      <h2>3. Choose the mood word</h2>
      <p>
        Pick a single word that fits the sentence. Steady, bright, thin, crowded, clear, spare, soft, and loud are
        useful starting words. They are not a scale. Two people can both write steady and mean different days. The word
        is stored in lower case so the lexicon can group repeats.
      </p>
      <h2>4. Let DAY_WORD store it</h2>
      <p>
        Saving the line queues a DAY_WORD job. When wordEnabled is on, the job copies the chosen word into the stored
        mood word. Until then the desk says the word is not stored yet. An admin or a staff member can run due jobs from
        the house desk, and the same queue runs from npm run jobs on the server.
      </p>
      <p>
        Later, the CSV download contains the date and the stored mood word. The sentence remains in the book for you to
        read, and it is left out of the file on purpose.
      </p>
    </div>
  );
}

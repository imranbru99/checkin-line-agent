import type { Metadata } from "next";
import { PageIntro } from "@/components/bits";

export const metadata: Metadata = { title: "Rhythm" };

export default function RhythmPage() {
  return (
    <div className="wrap page-block prose">
      <PageIntro
        kicker="Rhythm"
        title="Thirty days of words, without a streak."
        lede="A one-word log is easier to keep when a missed day is just a gap. Day Word does not award points, badges, or a count of perfect weeks."
      />
      <p>
        Start with the week view. Seven dates in a row will show a stored word, a word that is still waiting for
        DAY_WORD, or an empty day. Empty is allowed. The calendar is there so you can see the gap, not so you can erase
        it with a fake sentence.
      </p>
      <p>
        At the end of a month, open the lexicon. It groups the stored mood words and shows how often each one appears.
        A month of steady is a real finding. A month that swings between loud and spare is also a real finding. Neither
        one is a grade.
      </p>
      <p>
        If you share the file, share the CSV. It has two columns: date and mood word. The sentences stay in the book.
        That split is deliberate. A sentence is context. A word is the piece you might want a friend, a coach, or your
        future self to scan quickly.
      </p>
      <p>
        When the practice feels heavy, write a shorter sentence rather than skipping the word. The morning was quiet is
        a complete line. You can edit it later in the day if the afternoon changes the word. Editing the word queues
        DAY_WORD again and clears the stored word until the job runs.
      </p>
      <p>
        The rhythm page is the public companion to the in-book guide. The guide covers buttons and jobs. This page
        covers the habit: one line, most days, read once a month, no score.
      </p>
    </div>
  );
}

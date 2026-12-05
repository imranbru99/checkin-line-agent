import type { Metadata } from "next";
import { PageIntro } from "@/components/bits";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <div className="wrap page-block prose">
      <PageIntro
        kicker="About"
        title="A desk for people who want a smaller record."
        lede="Day Word is a day book with one mood word and one sentence. It is built for a person, a household, or a small studio that wants the record to stay readable."
      />
      <p>
        The shape comes from a paper habit: a date on the left, a word in the middle, and a sentence underneath. Software
        should not add a score, a streak prize, or a diagnosis on top of that line. The word is yours. The sentence is
        the context you still want to reread.
      </p>
      <p>
        The house desk is the staff side of the same book. Staff can help keep days, run the DAY_WORD job, and edit the
        journal. They cannot edit role permissions and they cannot delete accounts. Those two actions stay with an admin.
      </p>
      <p>
        Day Word stores the mood word through a job named DAY_WORD. A setting called wordEnabled decides whether that job
        writes the word. When the flag is off, the sentence can still be an ordinary note, and the mood word waits.
      </p>
      <p>
        The studio behind this install keeps the book on SQLite, signs sessions with an httpOnly cookie, and does not
        send the day line to an outside model. There is no checkout and no file upload. If you want a house plan, write
        to the desk from the contact page.
      </p>
    </div>
  );
}

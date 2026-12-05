import type { Metadata } from "next";
import { PageIntro } from "@/components/bits";

export const metadata: Metadata = { title: "Boundaries" };

export default function BoundariesPage() {
  return (
    <div className="wrap page-block prose">
      <PageIntro
        kicker="Boundaries"
        title="A day log, with a clear edge."
        lede="Day Word is for ordinary sentences and a mood word. It is not a clinic, a hotline, or a place to store a sentence that needs urgent help."
      />
      <p>
        Ordinary sentences are written to the note table and shown on the day. The mood word is shown after DAY_WORD
        stores it. The CSV still contains only the date and the mood word.
      </p>
      <p>
        If a sentence needs urgent help, the desk does not keep it. That sentence is not written to the note table, is
        not shown in the book, and is not added to a CSV. The screen then shows a short support notice and nothing from
        the sentence. The desk does not list methods or steps.
      </p>
      <p>
        The seed data on a fresh install is one ordinary day. The sample line on the front page uses the same shape: the
        word steady, and a sentence about a quiet morning.
      </p>
      <p>
        If you are supporting someone else, use Day Word only as their own record. Do not treat a month of words as a
        clinical chart. If a person needs care, contact local emergency services or a clinician they already trust.
      </p>
    </div>
  );
}

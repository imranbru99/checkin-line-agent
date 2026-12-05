import type { Metadata } from "next";
import { PageIntro } from "@/components/bits";
import { publicBrand } from "@/lib/settings";

export const metadata: Metadata = { title: "Features" };

export default async function FeaturesPage() {
  const brand = await publicBrand();
  return (
    <div className="wrap page-block">
      <PageIntro
        kicker="Features"
        title="What the linen desk actually does."
        lede={`${brand.bookName} is a day book with a house desk beside it. wordEnabled is ${brand.wordEnabled ? "on" : "off"} on this install.`}
      />
      <div className="card-grid">
        <article className="card">
          <h2>Day line</h2>
          <p>Each person keeps one date, one mood word, and one sentence. Future dates are refused. Duplicate dates are refused.</p>
        </article>
        <article className="card">
          <h2>DAY_WORD</h2>
          <p>The job stores the mood word. The queue is visible to the house desk, and the same runner is npm run jobs.</p>
        </article>
        <article className="card">
          <h2>wordEnabled</h2>
          <p>When the flag is off, DAY_WORD skips the write and records that the mood word was not stored.</p>
        </article>
        <article className="card">
          <h2>Week and calendar</h2>
          <p>Seven days in a strip, and a month grid with the stored word in each cell that has one.</p>
        </article>
        <article className="card">
          <h2>Lexicon</h2>
          <p>Stored words are counted. The chart on the house desk uses the same grouping, drawn as simple bars.</p>
        </article>
        <article className="card">
          <h2>CSV</h2>
          <p>The download has two columns only: date and mood word. Sentences are not included.</p>
        </article>
        <article className="card">
          <h2>Roles</h2>
          <p>Admin, staff, and member. Staff can run the book. Staff cannot edit roles or delete people.</p>
        </article>
        <article className="card">
          <h2>Journal</h2>
          <p>The public journal is a real set of notes about keeping a one-word day log. The house desk can edit posts.</p>
        </article>
        <article className="card">
          <h2>Notices</h2>
          <p>When a mood word is stored, the person can receive an in-app notice. Nothing is emailed.</p>
        </article>
      </div>
    </div>
  );
}

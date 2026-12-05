import type { Metadata } from "next";
import { PageIntro } from "@/components/bits";

export const metadata: Metadata = { title: "Words" };

const WORDS = [
  ["steady", "The day held its shape. Nothing dramatic, and that was welcome."],
  ["bright", "Something opened: light, news, or a conversation that felt easy."],
  ["thin", "The day felt slight. You moved through it, but it did not have much weight."],
  ["crowded", "Too many claims on the hours. The sentence should name which ones."],
  ["clear", "You could see the next step. The word is about sight, not about being correct."],
  ["spare", "Little happened, and that was the point. Spare is not a failure."],
  ["soft", "The edges were kind. A slow meal, a short walk, a room that stayed quiet."],
  ["loud", "The day arrived all at once. Noise, news, or a room full of people."],
];

export default function WordsPage() {
  return (
    <div className="wrap page-block">
      <PageIntro
        kicker="Words"
        title="A small lexicon, not a scale."
        lede="These eight words are examples the studio uses when teaching the practice. Your book can use any single word. Repeating a word is useful. Inventing a private scale is not required."
      />
      <div className="card-grid">
        {WORDS.map(([word, meaning]) => (
          <article key={word} className="card">
            <h2 className="word-tile" style={{ fontSize: "2rem" }}>
              {word}
            </h2>
            <p>{meaning}</p>
          </article>
        ))}
      </div>
      <section className="prose" style={{ marginTop: "1.4rem" }}>
        <h2>How to pick when two words fit</h2>
        <p>
          Read the sentence aloud. If both bright and clear seem true, choose the one you would still understand in six
          months without the sentence in front of you. The CSV will show only that word next to the date, so the word
          has to carry a memory on its own.
        </p>
        <p>
          Hyphens are allowed, so well-rested can be a word. Spaces are not. Numbers are not. The desk stores the word
          in lower case, which keeps Well-Rested and well-rested as one lexicon entry.
        </p>
      </section>
    </div>
  );
}

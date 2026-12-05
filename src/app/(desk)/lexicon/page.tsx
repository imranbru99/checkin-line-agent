import Link from "next/link";
import { Empty, PageIntro } from "@/components/bits";
import { dayWhere } from "@/lib/access";
import { prisma } from "@/lib/db";
import { requireUser } from "@/server/session";

export default async function LexiconPage() {
  const user = await requireUser();
  const days = await prisma.day.findMany({
    where: { AND: [dayWhere(user), { moodWord: { not: "" } }] },
    select: { moodWord: true },
  });
  const counts = new Map<string, number>();
  for (const day of days) counts.set(day.moodWord, (counts.get(day.moodWord) || 0) + 1);
  const words = [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  return (
    <div className="stack">
      <PageIntro
        kicker="Lexicon"
        title="Words already stored."
        lede="Only mood words written by DAY_WORD are counted. A word still waiting in the queue is not here yet."
      />
      {words.length === 0 ? (
        <Empty title="No stored words" body="Save a day and run DAY_WORD. The lexicon fills from the stored mood word." href="/days/new" action="Write a day" />
      ) : (
        <ul className="bars">
          {words.map(([word, count]) => (
            <li key={word}>
              <div className="bar-meta">
                <Link href={`/days?word=${encodeURIComponent(word)}`}>{word}</Link>
                <span>{count}</span>
              </div>
              <div className="track" aria-hidden="true">
                <div className="fill" style={{ width: `${Math.max(8, (count / words[0][1]) * 100)}%` }} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

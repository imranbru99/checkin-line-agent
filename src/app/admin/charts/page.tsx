import { Empty, PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { requireDesk } from "@/server/session";

export default async function ChartsPage() {
  await requireDesk();
  const days = await prisma.day.findMany({ where: { moodWord: { not: "" } }, select: { moodWord: true } });
  const counts = new Map<string, number>();
  for (const day of days) counts.set(day.moodWord, (counts.get(day.moodWord) || 0) + 1);
  const words = [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  const peak = words[0]?.[1] || 1;
  return (
    <div className="stack">
      <PageIntro kicker="Charts" title="Stored mood words" lede="Bars count the mood word after DAY_WORD has stored it. Sentences are not charted." />
      {words.length === 0 ? (
        <Empty title="No stored words" body="The chart fills after the first DAY_WORD job completes." />
      ) : (
        <ul className="bars">
          {words.map(([word, count]) => (
            <li key={word}>
              <div className="bar-meta">
                <span>{word}</span>
                <span>{count}</span>
              </div>
              <div className="track">
                <div className="fill" style={{ width: `${Math.max(8, (count / peak) * 100)}%` }} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

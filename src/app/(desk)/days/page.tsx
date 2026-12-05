import Link from "next/link";
import { Empty, Flash, PageIntro } from "@/components/bits";
import { DayTable } from "@/components/day-table";
import { dayWhere, seesAllDays } from "@/lib/access";
import { dayInclude } from "@/lib/days";
import { prisma } from "@/lib/db";
import { requireUser } from "@/server/session";

export default async function DaysPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; word?: string }>;
}) {
  const user = await requireUser();
  const query = await searchParams;
  const word = (query.word || "").trim().toLowerCase();
  const days = await prisma.day.findMany({
    where: { AND: [dayWhere(user), ...(word ? [{ moodWord: word }] : [])] },
    include: dayInclude,
    orderBy: { dayOf: "desc" },
  });
  return (
    <div className="stack">
      <PageIntro kicker="Days" title="The day book" lede="Each row is one date. The mood word appears after DAY_WORD stores it." />
      <Flash saved={query.saved} savedMessage="The book was updated." />
      <form className="row-actions" method="get">
        <label>
          Stored word
          <input name="word" defaultValue={word} placeholder="steady" />
        </label>
        <button className="btn btn-violet" type="submit">
          Filter
        </button>
        <Link className="btn btn-ghost" href="/days/new">
          New day
        </Link>
      </form>
      {days.length === 0 ? (
        <Empty title="No days in this view" body="Write a line, or clear the filter if you were searching for a word." href="/days/new" action="Write a day" />
      ) : (
        <DayTable days={days} base="/days" showPerson={seesAllDays(user)} />
      )}
    </div>
  );
}

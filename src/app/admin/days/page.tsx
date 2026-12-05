import Link from "next/link";
import { Empty, Flash, PageIntro } from "@/components/bits";
import { DayTable } from "@/components/day-table";
import { dayInclude } from "@/lib/days";
import { prisma } from "@/lib/db";
import { requireDesk } from "@/server/session";

export default async function AdminDaysPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; word?: string }>;
}) {
  await requireDesk();
  const query = await searchParams;
  const word = (query.word || "").trim().toLowerCase();
  const days = await prisma.day.findMany({
    where: word ? { moodWord: word } : {},
    include: dayInclude,
    orderBy: { dayOf: "desc" },
  });
  return (
    <div className="stack">
      <PageIntro kicker="Days" title="Every day book" />
      <Flash saved={query.saved} savedMessage="The book was updated." />
      <form className="row-actions" method="get">
        <label>
          Stored word
          <input name="word" defaultValue={word} />
        </label>
        <button className="btn btn-violet" type="submit">
          Filter
        </button>
        <Link className="btn btn-ghost" href="/admin/days/new">
          New day
        </Link>
      </form>
      {days.length === 0 ? (
        <Empty title="No days" body="The install does not have a day in this filter." href="/admin/days/new" action="Write a day" />
      ) : (
        <DayTable days={days} base="/admin/days" showPerson />
      )}
    </div>
  );
}

import { notFound } from "next/navigation";
import { Flash } from "@/components/bits";
import { DayDetail } from "@/components/day-detail";
import { canEditDay, canViewDay, seesAllDays } from "@/lib/access";
import { loadDay } from "@/lib/days";
import { requireUser } from "@/server/session";

export default async function DayPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string }>;
}) {
  const user = await requireUser();
  const { id } = await params;
  const query = await searchParams;
  const day = await loadDay(id);
  if (!day || !canViewDay(user, day.userId)) notFound();
  return (
    <div className="stack">
      <Flash saved={query.saved} savedMessage="The day was saved. Run DAY_WORD if the mood word is still waiting." />
      <DayDetail day={day} area="desk" showPerson={seesAllDays(user)} canEdit={canEditDay(user, day.userId)} />
    </div>
  );
}

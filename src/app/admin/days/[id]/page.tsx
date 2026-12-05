import { notFound } from "next/navigation";
import { Flash } from "@/components/bits";
import { DayDetail } from "@/components/day-detail";
import { canEditDay } from "@/lib/access";
import { loadDay } from "@/lib/days";
import { requireDesk } from "@/server/session";

export default async function AdminDayPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string }>;
}) {
  const user = await requireDesk();
  const { id } = await params;
  const query = await searchParams;
  const day = await loadDay(id);
  if (!day) notFound();
  return (
    <div className="stack">
      <Flash saved={query.saved} savedMessage="The day was saved." />
      <DayDetail day={day} area="admin" showPerson canEdit={canEditDay(user, day.userId)} />
    </div>
  );
}

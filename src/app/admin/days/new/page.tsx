import { PageIntro } from "@/components/bits";
import { DayEditor } from "@/components/day-editor";
import { activePeople } from "@/lib/access";
import { todayIso } from "@/lib/dates";
import { requirePermission } from "@/server/session";

export default async function AdminNewDayPage() {
  const user = await requirePermission("days.write.all");
  const people = await activePeople();
  return (
    <div className="stack">
      <PageIntro kicker="New day" title="Write a line for someone in the house." />
      <div className="panel">
        <DayEditor area="admin" dayOf={todayIso()} word="" sentence="" people={people} ownerId={user.id} />
      </div>
    </div>
  );
}

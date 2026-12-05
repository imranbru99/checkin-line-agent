import { PageIntro } from "@/components/bits";
import { DayEditor } from "@/components/day-editor";
import { activePeople, canWriteAll } from "@/lib/access";
import { todayIso } from "@/lib/dates";
import { requireUser } from "@/server/session";

export default async function NewDayPage() {
  const user = await requireUser();
  const people = canWriteAll(user) ? await activePeople() : undefined;
  return (
    <div className="stack">
      <PageIntro kicker="New day" title="Write one word and one sentence." />
      <div className="panel">
        <DayEditor area="desk" dayOf={todayIso()} word="" sentence="" people={people} ownerId={user.id} />
      </div>
    </div>
  );
}

import { notFound } from "next/navigation";
import { PageIntro } from "@/components/bits";
import { DayEditor } from "@/components/day-editor";
import { canEditDay } from "@/lib/access";
import { isoDate } from "@/lib/dates";
import { loadDay } from "@/lib/days";
import { requireUser } from "@/server/session";

export default async function EditDayPage({ params }: { params: Promise<{ id: string }> }) {
  const user = await requireUser();
  const { id } = await params;
  const day = await loadDay(id);
  if (!day || !canEditDay(user, day.userId)) notFound();
  return (
    <div className="stack">
      <PageIntro kicker="Edit" title={`Edit ${isoDate(day.dayOf)}`} />
      <div className="panel">
        <DayEditor
          id={day.id}
          area="desk"
          dayOf={isoDate(day.dayOf)}
          word={day.typedWord}
          sentence={day.note?.sentence || ""}
        />
      </div>
    </div>
  );
}

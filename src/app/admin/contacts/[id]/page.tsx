import { notFound } from "next/navigation";
import { Flash, PageIntro } from "@/components/bits";
import { prettyStamp } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { markMessage } from "@/server/content-actions";
import { requirePermission } from "@/server/session";

export default async function ContactDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string }>;
}) {
  await requirePermission("messages.read");
  const { id } = await params;
  const query = await searchParams;
  const message = await prisma.contactMessage.findUnique({ where: { id } });
  if (!message) notFound();
  return (
    <div className="stack">
      <PageIntro kicker="Message" title={message.subject} lede={`${message.name} · ${message.email} · ${prettyStamp(message.createdAt)}`} />
      <Flash saved={query.saved} savedMessage="Message updated." />
      <article className="panel">
        <p>{message.message}</p>
      </article>
      <form action={markMessage} className="panel">
        <input type="hidden" name="id" value={message.id} />
        <label style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
          <input type="checkbox" name="handled" defaultChecked={message.handled} style={{ width: "auto" }} />
          Mark handled
        </label>
        <button className="btn btn-violet" type="submit">
          Save
        </button>
      </form>
    </div>
  );
}

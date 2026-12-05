import { PageIntro } from "@/components/bits";
import { prettyStamp } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export default async function AdminNoticesPage() {
  await requirePermission("notifications.read");
  const notices = await prisma.notification.findMany({
    include: { user: { select: { name: true, email: true } } },
    orderBy: { createdAt: "desc" },
    take: 80,
  });
  return (
    <div className="stack">
      <PageIntro kicker="Notices" title="Notices across accounts" lede="These stay inside the product. Day Word does not email them." />
      {notices.length === 0 ? <p className="muted">No notices yet.</p> : null}
      {notices.map((notice) => (
        <article key={notice.id} className="panel">
          <h2>{notice.title}</h2>
          <p>{notice.body}</p>
          <p className="muted">
            {notice.user.name} · {notice.user.email} · {prettyStamp(notice.createdAt)} · {notice.read ? "Read" : "Unread"}
          </p>
        </article>
      ))}
    </div>
  );
}

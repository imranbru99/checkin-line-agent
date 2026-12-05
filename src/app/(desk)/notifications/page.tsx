import { Flash, PageIntro } from "@/components/bits";
import { prettyStamp } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { markAllNoticesRead, markNoticeRead } from "@/server/account-actions";
import { requireUser } from "@/server/session";

export default async function NoticesPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  const user = await requireUser();
  const query = await searchParams;
  const notices = await prisma.notification.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
    take: 50,
  });
  return (
    <div className="stack">
      <PageIntro kicker="Notices" title="In-app notes from the desk." />
      <Flash saved={query.saved} savedMessage="Notices updated." />
      {notices.some((notice) => !notice.read) ? (
        <form action={markAllNoticesRead}>
          <button className="btn btn-ghost" type="submit">
            Mark all read
          </button>
        </form>
      ) : null}
      {notices.length === 0 ? <p className="muted">No notices yet. A stored mood word can create one.</p> : null}
      {notices.map((notice) => (
        <article key={notice.id} className="panel">
          <h2>{notice.title}</h2>
          <p>{notice.body}</p>
          <p className="muted">
            {prettyStamp(notice.createdAt)} · {notice.read ? "Read" : "Unread"}
          </p>
          {notice.read ? null : (
            <form action={markNoticeRead}>
              <input type="hidden" name="id" value={notice.id} />
              <button className="btn btn-violet" type="submit">
                Mark read
              </button>
            </form>
          )}
        </article>
      ))}
    </div>
  );
}

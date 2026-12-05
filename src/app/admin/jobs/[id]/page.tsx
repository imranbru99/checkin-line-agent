import { notFound } from "next/navigation";
import { Flash, PageIntro } from "@/components/bits";
import { prettyStamp } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export default async function JobDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string }>;
}) {
  await requirePermission("jobs.read");
  const { id } = await params;
  const query = await searchParams;
  const job = await prisma.job.findUnique({ where: { id }, include: { createdBy: { select: { email: true } } } });
  if (!job) notFound();
  return (
    <div className="stack">
      <PageIntro kicker="Job" title={job.type} lede={job.status} />
      <Flash saved={query.saved} savedMessage="Job queued." />
      <dl className="panel">
        <div>
          <dt>Run at</dt>
          <dd>{prettyStamp(job.runAt)}</dd>
        </div>
        <div>
          <dt>Attempts</dt>
          <dd>{job.attempts}</dd>
        </div>
        <div>
          <dt>Created by</dt>
          <dd>{job.createdBy?.email || "system"}</dd>
        </div>
        <div>
          <dt>Payload</dt>
          <dd>
            <code>{job.payload}</code>
          </dd>
        </div>
        <div>
          <dt>Result</dt>
          <dd>{job.result || "None yet"}</dd>
        </div>
        <div>
          <dt>Last error</dt>
          <dd>{job.lastError || "None"}</dd>
        </div>
      </dl>
    </div>
  );
}

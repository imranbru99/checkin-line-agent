import Link from "next/link";
import { Flash, PageIntro } from "@/components/bits";
import { prettyStamp } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { can } from "@/lib/permissions";
import { enqueueWord, processJobs } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export default async function JobsPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; error?: string; processed?: string; completed?: string; failed?: string; queued?: string }>;
}) {
  const actor = await requirePermission("jobs.read");
  const query = await searchParams;
  const [jobs, days] = await Promise.all([
    prisma.job.findMany({ orderBy: { createdAt: "desc" }, take: 40, include: { createdBy: { select: { email: true } } } }),
    prisma.day.findMany({ include: { user: { select: { name: true } } }, orderBy: { dayOf: "desc" } }),
  ]);
  const summary =
    query.processed !== undefined
      ? `Processed ${query.processed}. Completed ${query.completed}. Failed ${query.failed}.`
      : query.queued === "0"
        ? "That day is already waiting in the queue."
        : "The queue was updated.";
  return (
    <div className="stack">
      <PageIntro
        kicker="Jobs"
        title="DAY_WORD queue"
        lede="The admin button and npm run jobs call the same runner. A job payload carries the day id only."
      />
      <Flash saved={query.saved} error={query.error} savedMessage={summary} />
      {can(actor, "jobs.process") ? (
        <div className="split">
          <form action={processJobs} className="panel">
            <h2>Run due jobs</h2>
            <p>Pending jobs whose time has arrived will store mood words when wordEnabled is on.</p>
            <button className="btn btn-violet" type="submit">
              Run due jobs
            </button>
          </form>
          <form action={enqueueWord} className="panel fields">
            <h2>Queue a day</h2>
            <label>
              Day
              <select name="dayId" required>
                {days.map((day) => (
                  <option key={day.id} value={day.id}>
                    {day.dayOf.toISOString().slice(0, 10)} · {day.user.name} · {day.typedWord}
                  </option>
                ))}
              </select>
            </label>
            <button className="btn btn-violet" type="submit">
              Enqueue DAY_WORD
            </button>
          </form>
        </div>
      ) : null}
      <table className="ledger">
        <thead>
          <tr>
            <th>Type</th>
            <th>Status</th>
            <th>When</th>
            <th>Result</th>
          </tr>
        </thead>
        <tbody>
          {jobs.map((job) => (
            <tr key={job.id}>
              <td>
                <Link href={`/admin/jobs/${job.id}`}>{job.type}</Link>
              </td>
              <td>{job.status}</td>
              <td>{prettyStamp(job.runAt)}</td>
              <td>{job.result || job.lastError || "Waiting"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

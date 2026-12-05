import Link from "next/link";
import { PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { publicBrand } from "@/lib/settings";
import { requireDesk } from "@/server/session";

export default async function AdminHomePage() {
  await requireDesk();
  const [people, days, notes, pending, messages, brand] = await Promise.all([
    prisma.user.count(),
    prisma.day.count(),
    prisma.note.count(),
    prisma.job.count({ where: { status: "pending" } }),
    prisma.contactMessage.count({ where: { handled: false } }),
    publicBrand(),
  ]);
  const stats = [
    ["People", people, "/admin/users"],
    ["Days", days, "/admin/days"],
    ["Sentences", notes, "/admin/notes"],
    ["Pending jobs", pending, "/admin/jobs"],
    ["Open messages", messages, "/admin/contacts"],
  ] as const;
  return (
    <div className="stack">
      <PageIntro
        kicker="House desk"
        title={brand.bookName}
        lede={`wordEnabled is ${brand.wordEnabled ? "on" : "off"}. DAY_WORD stores a mood word only while that flag is on.`}
      />
      <div className="stat-row">
        {stats.map(([label, value, href]) => (
          <Link key={label} href={href} className="card">
            <span className="muted">{label}</span>
            <b>{value}</b>
          </Link>
        ))}
      </div>
      <p>
        Run due jobs from <Link href="/admin/jobs">Jobs</Link> or from <code>npm run jobs</code> on the server.
      </p>
    </div>
  );
}

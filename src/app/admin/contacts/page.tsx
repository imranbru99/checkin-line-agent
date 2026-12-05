import Link from "next/link";
import { PageIntro } from "@/components/bits";
import { prettyStamp } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export default async function ContactsPage() {
  await requirePermission("messages.read");
  const messages = await prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <div className="stack">
      <PageIntro kicker="Messages" title="Contact form" lede="Messages are stored here. They are not forwarded by email." />
      <table className="ledger">
        <thead>
          <tr>
            <th>From</th>
            <th>Subject</th>
            <th>Status</th>
            <th>When</th>
          </tr>
        </thead>
        <tbody>
          {messages.map((message) => (
            <tr key={message.id}>
              <td>
                <Link href={`/admin/contacts/${message.id}`}>{message.name}</Link>
                <div className="muted">{message.email}</div>
              </td>
              <td>{message.subject}</td>
              <td>{message.handled ? "Handled" : "Open"}</td>
              <td>{prettyStamp(message.createdAt)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

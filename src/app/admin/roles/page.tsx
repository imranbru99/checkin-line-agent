import Link from "next/link";
import { Flash, PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { requireDesk } from "@/server/session";

export default async function RolesPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  await requireDesk();
  const query = await searchParams;
  const roles = await prisma.role.findMany({
    include: { _count: { select: { users: true, permissions: true } } },
    orderBy: { name: "asc" },
  });
  return (
    <div className="stack">
      <PageIntro
        kicker="Roles"
        title="ADMIN, STAFF, and USER"
        lede="Staff can read this page. Saving a role is refused unless the signed-in account is an admin."
      />
      <Flash saved={query.saved} error={query.error} savedMessage="Roles updated." />
      <table className="ledger">
        <thead>
          <tr>
            <th>Role</th>
            <th>People</th>
            <th>Permissions</th>
          </tr>
        </thead>
        <tbody>
          {roles.map((role) => (
            <tr key={role.id}>
              <td>
                <Link href={`/admin/roles/${role.id}`}>{role.name}</Link>
                <div className="muted">{role.description}</div>
              </td>
              <td>{role._count.users}</td>
              <td>{role._count.permissions}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

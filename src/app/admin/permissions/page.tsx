import { PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { requireDesk } from "@/server/session";

export default async function PermissionsPage() {
  await requireDesk();
  const permissions = await prisma.permission.findMany({
    include: { roles: { include: { role: true } } },
    orderBy: { key: "asc" },
  });
  return (
    <div className="stack">
      <PageIntro kicker="Permissions" title="What each key allows" />
      <table className="ledger">
        <thead>
          <tr>
            <th>Key</th>
            <th>Meaning</th>
            <th>Roles</th>
          </tr>
        </thead>
        <tbody>
          {permissions.map((permission) => (
            <tr key={permission.id}>
              <td>{permission.key}</td>
              <td>
                {permission.name}
                <div className="muted">{permission.description}</div>
              </td>
              <td>{permission.roles.map((row) => row.role.name).sort().join(", ")}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

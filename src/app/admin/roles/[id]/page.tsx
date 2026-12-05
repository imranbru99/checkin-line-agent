import { notFound } from "next/navigation";
import { Flash, PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { isAdmin } from "@/lib/permissions";
import { saveRole } from "@/server/admin-actions";
import { requireDesk } from "@/server/session";

export default async function RoleDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const actor = await requireDesk();
  const { id } = await params;
  const query = await searchParams;
  const role = await prisma.role.findUnique({
    where: { id },
    include: { permissions: true },
  });
  if (!role) notFound();
  const permissions = await prisma.permission.findMany({ orderBy: { key: "asc" } });
  const selected = new Set(role.permissions.map((row) => row.permissionId));
  const admin = isAdmin(actor);
  return (
    <div className="stack">
      <PageIntro kicker="Roles" title={role.name} lede={role.description} />
      <Flash saved={query.saved} error={query.error} savedMessage="Role saved." />
      {admin ? (
        <form action={saveRole} className="panel fields">
          <input type="hidden" name="id" value={role.id} />
          <label>
            Description
            <textarea name="description" defaultValue={role.description} required />
          </label>
          <div className="check-list">
            {permissions.map((permission) => (
              <label key={permission.id}>
                <input
                  type="checkbox"
                  name="permissionId"
                  value={permission.id}
                  defaultChecked={selected.has(permission.id)}
                  style={{ width: "auto" }}
                />
                <span>
                  <strong>{permission.key}</strong>
                  <span className="muted"> — {permission.description}</span>
                </span>
              </label>
            ))}
          </div>
          <button className="btn btn-violet" type="submit">
            Save role
          </button>
        </form>
      ) : (
        <div className="panel">
          <p>Staff accounts cannot edit roles. The current permissions are listed below.</p>
          <ul>
            {permissions
              .filter((permission) => selected.has(permission.id))
              .map((permission) => (
                <li key={permission.id}>
                  <strong>{permission.key}</strong> — {permission.name}
                </li>
              ))}
          </ul>
        </div>
      )}
    </div>
  );
}

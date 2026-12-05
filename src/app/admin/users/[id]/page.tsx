import { notFound } from "next/navigation";
import { Flash, PageIntro } from "@/components/bits";
import { UserForm } from "@/components/user-form";
import { prisma } from "@/lib/db";
import { isAdmin } from "@/lib/permissions";
import { deleteUser } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export default async function UserDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const actor = await requirePermission("users.read");
  const { id } = await params;
  const query = await searchParams;
  const person = await prisma.user.findUnique({ where: { id }, include: { role: true } });
  if (!person) notFound();
  const roles = await prisma.role.findMany({ orderBy: { name: "asc" } });
  const admin = isAdmin(actor);
  return (
    <div className="stack">
      <PageIntro kicker="People" title={person.name} lede={`${person.email} · ${person.role.name}`} />
      <Flash saved={query.saved} error={query.error} savedMessage="Account saved." />
      {admin || actor.permissions.includes("users.write") ? (
        <div className="panel">
          <UserForm
            allowAdminRole={admin}
            roles={roles}
            user={{
              id: person.id,
              name: person.name,
              email: person.email,
              phone: person.phone,
              address: person.address,
              roleId: person.roleId,
              active: person.active,
              notifyOnWord: person.notifyOnWord,
            }}
          />
        </div>
      ) : (
        <p className="muted">You can read this account. Editing needs the users.write permission.</p>
      )}
      {admin && actor.id !== person.id ? (
        <form action={deleteUser} className="panel">
          <h2>Delete this account</h2>
          <p>This removes the person, their days, and their sentences. Staff cannot perform this action.</p>
          <input type="hidden" name="id" value={person.id} />
          <label style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
            <input type="checkbox" name="confirm" style={{ width: "auto" }} />
            I understand this removal is permanent
          </label>
          <button className="btn btn-ghost" type="submit">
            Delete account
          </button>
        </form>
      ) : null}
    </div>
  );
}

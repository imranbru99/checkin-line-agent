import { PageIntro } from "@/components/bits";
import { UserForm } from "@/components/user-form";
import { prisma } from "@/lib/db";
import { isAdmin } from "@/lib/permissions";
import { requirePermission } from "@/server/session";

export default async function NewUserPage() {
  const actor = await requirePermission("users.write");
  const roles = await prisma.role.findMany({ orderBy: { name: "asc" } });
  return (
    <div className="stack">
      <PageIntro kicker="People" title="Create an account" />
      <div className="panel">
        <UserForm roles={roles} allowAdminRole={isAdmin(actor)} />
      </div>
    </div>
  );
}

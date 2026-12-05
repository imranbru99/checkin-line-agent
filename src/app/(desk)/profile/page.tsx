import { Flash, PageIntro } from "@/components/bits";
import { ProfileForm } from "@/components/forms";
import { requireUser } from "@/server/session";

export default async function ProfilePage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  const user = await requireUser();
  const query = await searchParams;
  return (
    <div className="stack">
      <PageIntro kicker="Profile" title="Name on the book" lede={`${user.email} · ${user.role}`} />
      <Flash saved={query.saved} savedMessage="Profile saved." />
      <div className="panel">
        <ProfileForm name={user.name} phone={user.phone} address={user.address} />
      </div>
    </div>
  );
}

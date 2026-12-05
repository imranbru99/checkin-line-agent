import { Flash, PageIntro } from "@/components/bits";
import { PreferencesForm } from "@/components/forms";
import { requireUser } from "@/server/session";

export default async function SettingsPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  const user = await requireUser();
  const query = await searchParams;
  return (
    <div className="stack">
      <PageIntro
        kicker="Preferences"
        title="Notices and password"
        lede="These settings belong to your account. wordEnabled is a house setting, changed from the house desk."
      />
      <Flash saved={query.saved} savedMessage="Preferences saved." />
      <div className="panel">
        <PreferencesForm notifyOnWord={user.notifyOnWord} />
      </div>
    </div>
  );
}

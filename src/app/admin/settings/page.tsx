import { Flash, PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { saveSettings } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export default async function SettingsPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  await requirePermission("settings.write");
  const query = await searchParams;
  const rows = await prisma.setting.findMany();
  const map = new Map(rows.map((row) => [row.key, row.value]));
  return (
    <div className="stack">
      <PageIntro
        kicker="Settings"
        title="Book settings"
        lede="wordEnabled controls whether DAY_WORD stores the mood word. Turning it off does not delete words already stored."
      />
      <Flash saved={query.saved} error={query.error} savedMessage="Settings saved." />
      <form action={saveSettings} className="panel fields">
        <label>
          Company name
          <input name="companyName" defaultValue={map.get("companyName") || "Day Word"} />
        </label>
        <label>
          Support email
          <input name="supportEmail" type="email" defaultValue={map.get("supportEmail") || "hello@dayword.test"} />
        </label>
        <label>
          Book name
          <input name="bookName" defaultValue={map.get("bookName") || "Linen day book"} />
        </label>
        <label style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
          <input type="checkbox" name="wordEnabled" defaultChecked={map.get("wordEnabled") !== "false"} style={{ width: "auto" }} />
          wordEnabled
        </label>
        <button className="btn btn-violet" type="submit">
          Save settings
        </button>
      </form>
    </div>
  );
}

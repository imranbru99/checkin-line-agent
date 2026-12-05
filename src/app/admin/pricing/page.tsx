import { Flash, PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { savePlan } from "@/server/content-actions";
import { requirePermission } from "@/server/session";

export default async function PricingAdminPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  await requirePermission("content.write");
  const query = await searchParams;
  const plans = await prisma.pricingPlan.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <div className="stack">
      <PageIntro kicker="Plans" title="Listed prices" lede="These descriptions appear on the public pricing page. Nothing here charges a card." />
      <Flash saved={query.saved} error={query.error} savedMessage="Plan saved." />
      {plans.map((plan) => (
        <form key={plan.id} action={savePlan} className="panel fields">
          <input type="hidden" name="id" value={plan.id} />
          <div className="inline-fields">
            <label>
              Name
              <input name="name" defaultValue={plan.name} />
            </label>
            <label>
              Price
              <input name="price" defaultValue={plan.price} />
            </label>
          </div>
          <label>
            Period
            <input name="period" defaultValue={plan.period} />
          </label>
          <label>
            Description
            <textarea name="description" defaultValue={plan.description} />
          </label>
          <label>
            Features, one per line
            <textarea name="features" defaultValue={plan.features} />
          </label>
          <label style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
            <input type="checkbox" name="highlighted" defaultChecked={plan.highlighted} style={{ width: "auto" }} />
            Highlight on the public page
          </label>
          <button className="btn btn-violet" type="submit">
            Save plan
          </button>
        </form>
      ))}
    </div>
  );
}

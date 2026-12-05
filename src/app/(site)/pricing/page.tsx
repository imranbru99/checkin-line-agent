import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";

export const metadata: Metadata = { title: "Pricing" };

export default async function PricingPage() {
  const plans = await prisma.pricingPlan.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <div className="wrap page-block">
      <PageIntro
        kicker="Pricing"
        title="Listed plans. No checkout on this desk."
        lede="Prices are published so a household can see the shape of the product. This install does not take cards, start a subscription, or send an invoice."
      />
      <div className="plan-grid">
        {plans.map((plan) => (
          <article key={plan.id} className={plan.highlighted ? "card marked" : "card"}>
            <p className="kicker">{plan.period}</p>
            <h2>{plan.name}</h2>
            <p className="figure">{plan.price}</p>
            <p>{plan.description}</p>
            <ul>
              {plan.features
                .split("\n")
                .map((line) => line.trim())
                .filter(Boolean)
                .map((line) => (
                  <li key={line}>{line}</li>
                ))}
            </ul>
          </article>
        ))}
      </div>
      <p style={{ marginTop: "1.2rem" }}>
        Ask the desk about a house or studio install from the <Link href="/contact">contact page</Link>.
      </p>
    </div>
  );
}

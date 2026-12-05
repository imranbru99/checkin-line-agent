import { Flash, PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { saveQuote } from "@/server/content-actions";
import { requirePermission } from "@/server/session";

export default async function TestimonialsPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  await requirePermission("content.write");
  const query = await searchParams;
  const quotes = await prisma.testimonial.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <div className="stack">
      <PageIntro kicker="Quotes" title="Lines from the front page" />
      <Flash saved={query.saved} error={query.error} savedMessage="Quote saved." />
      {quotes.map((quote) => (
        <form key={quote.id} action={saveQuote} className="panel fields">
          <input type="hidden" name="id" value={quote.id} />
          <div className="inline-fields">
            <label>
              Name
              <input name="name" defaultValue={quote.name} />
            </label>
            <label>
              Role
              <input name="role" defaultValue={quote.role} />
            </label>
          </div>
          <label>
            Quote
            <textarea name="quote" defaultValue={quote.quote} />
          </label>
          <label style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
            <input type="checkbox" name="published" defaultChecked={quote.published} style={{ width: "auto" }} />
            Published
          </label>
          <button className="btn btn-violet" type="submit">
            Save quote
          </button>
        </form>
      ))}
    </div>
  );
}

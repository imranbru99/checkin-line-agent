import Link from "next/link";
import { prisma } from "@/lib/db";
import { prettyDate } from "@/lib/dates";
import { publicBrand } from "@/lib/settings";

export default async function HomePage() {
  const [brand, posts, quotes, plans] = await Promise.all([
    publicBrand(),
    prisma.blogPost.findMany({ where: { published: true }, orderBy: { publishedAt: "desc" }, take: 3 }),
    prisma.testimonial.findMany({ where: { published: true }, orderBy: { sortOrder: "asc" } }),
    prisma.pricingPlan.findMany({ orderBy: { sortOrder: "asc" } }),
  ]);

  return (
    <div className="wrap">
      <section className="hero">
        <div>
          <p className="kicker">{brand.bookName}</p>
          <h1>Name the day with a single word.</h1>
          <p className="lede">
            {brand.companyName} keeps one mood word and one sentence for each day. You choose the word. The DAY_WORD job
            stores it when wordEnabled is on. A later export is only the date and the mood word.
          </p>
          <div className="row-actions">
            <Link className="btn btn-violet" href="/register">
              Open a book
            </Link>
            <Link className="btn btn-ghost" href="/practice">
              Read the practice
            </Link>
          </div>
        </div>
        <aside className="sample-card" aria-label="Sample day line">
          <p className="kicker">A quiet morning</p>
          <p className="word-tile">steady</p>
          <p>The morning was quiet.</p>
          <p className="muted">The sentence stays in the book. The file you download does not carry it.</p>
        </aside>
      </section>

      <section className="card-grid" style={{ marginTop: "1.5rem" }}>
        <article className="card">
          <h2>One word</h2>
          <p>A mood word is a label you pick, such as steady, bright, thin, or spare. It is not a score and not a diagnosis.</p>
        </article>
        <article className="card">
          <h2>One sentence</h2>
          <p>The sentence is the plain record of the day. Ordinary sentences stay in the note table, beside the date.</p>
        </article>
        <article className="card">
          <h2>A linen desk</h2>
          <p>The house desk runs DAY_WORD, keeps the journal, and can switch wordEnabled without sending email or taking payment.</p>
        </article>
      </section>

      <section className="split" style={{ marginTop: "1.6rem" }}>
        <div className="panel">
          <p className="kicker">How a line is kept</p>
          <h2>Write, then let the job store the word.</h2>
          <ol>
            <li>Pick the calendar day.</li>
            <li>Write one sentence in ordinary language.</li>
            <li>Choose one mood word that fits that sentence.</li>
            <li>Save. A DAY_WORD job stores the word when the flag is on.</li>
          </ol>
          <Link href="/features">See the desk features</Link>
        </div>
        <div className="stack">
          {plans.map((plan) => (
            <article key={plan.id} className={plan.highlighted ? "card marked" : "card"}>
              <h3>{plan.name}</h3>
              <p className="figure">
                {plan.price} <span style={{ fontSize: "1rem" }}>{plan.period}</span>
              </p>
              <p className="muted">{plan.description}</p>
            </article>
          ))}
          <Link href="/pricing">Compare plans</Link>
        </div>
      </section>

      <section style={{ marginTop: "1.8rem" }}>
        <p className="kicker">From the journal</p>
        <h2>Notes on keeping a one-word day log</h2>
        <div className="card-grid">
          {posts.map((post) => (
            <article key={post.id} className="card">
              <p className="muted">{prettyDate(post.publishedAt)}</p>
              <h3>
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h3>
              <p>{post.excerpt}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="card-grid" style={{ margin: "1.6rem 0 2rem" }}>
        {quotes.map((quote) => (
          <blockquote key={quote.id} className="card">
            <p className="quote">{quote.quote}</p>
            <p className="muted">
              {quote.name}, {quote.role}
            </p>
          </blockquote>
        ))}
      </section>
    </div>
  );
}

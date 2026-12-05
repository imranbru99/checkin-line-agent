import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/bits";
import { prettyDate } from "@/lib/dates";
import { prisma } from "@/lib/db";

export const metadata: Metadata = { title: "Journal" };

export default async function BlogPage() {
  const posts = await prisma.blogPost.findMany({
    where: { published: true },
    orderBy: { publishedAt: "desc" },
  });
  return (
    <div className="wrap page-block">
      <PageIntro
        kicker="Journal"
        title="Notes on keeping a one-word day log."
        lede="These essays are about the practice: how to choose a word, how to read a month, and why the sentence stays out of the CSV."
      />
      <div className="stack">
        {posts.map((post) => (
          <article key={post.id} className="panel">
            <p className="muted">
              {prettyDate(post.publishedAt)} · {post.authorName}
            </p>
            <h2>
              <Link href={`/blog/${post.slug}`}>{post.title}</Link>
            </h2>
            <p>{post.excerpt}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

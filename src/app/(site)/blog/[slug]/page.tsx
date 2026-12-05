import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prettyDate } from "@/lib/dates";
import { prisma } from "@/lib/db";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({ where: { slug } });
  if (!post || !post.published) return { title: "Journal" };
  return { title: post.title, description: post.excerpt };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({ where: { slug } });
  if (!post || !post.published) notFound();
  const paragraphs = post.content.split(/\n\n+/).map((paragraph) => paragraph.trim()).filter(Boolean);
  return (
    <article className="wrap page-block prose">
      <p className="kicker">Journal</p>
      <h1>{post.title}</h1>
      <p className="muted">
        {post.authorName} · {prettyDate(post.publishedAt)}
      </p>
      {paragraphs.map((paragraph) => (
        <p key={paragraph.slice(0, 48)}>{paragraph}</p>
      ))}
      <p>
        <Link href="/blog">Back to the journal</Link>
      </p>
    </article>
  );
}

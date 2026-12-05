import Link from "next/link";
import { Flash, PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { can } from "@/lib/permissions";
import { requireDesk } from "@/server/session";

export default async function AdminBlogPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  const actor = await requireDesk();
  const query = await searchParams;
  const posts = await prisma.blogPost.findMany({ orderBy: { updatedAt: "desc" } });
  return (
    <div className="stack">
      <PageIntro kicker="Journal" title="Posts about the one-word practice" />
      <Flash saved={query.saved} savedMessage="Journal saved." />
      {can(actor, "blog.write") ? (
        <Link className="btn btn-violet" href="/admin/blog/new">
          New post
        </Link>
      ) : null}
      <table className="ledger">
        <thead>
          <tr>
            <th>Title</th>
            <th>Status</th>
            <th>Author</th>
          </tr>
        </thead>
        <tbody>
          {posts.map((post) => (
            <tr key={post.id}>
              <td>
                <Link href={`/admin/blog/${post.id}`}>{post.title}</Link>
              </td>
              <td>{post.published ? "Published" : "Draft"}</td>
              <td>{post.authorName}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

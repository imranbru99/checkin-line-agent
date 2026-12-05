import { notFound } from "next/navigation";
import { PageIntro } from "@/components/bits";
import { PostForm } from "@/components/post-form";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export default async function EditPostPage({ params }: { params: Promise<{ id: string }> }) {
  await requirePermission("blog.write");
  const { id } = await params;
  const post = await prisma.blogPost.findUnique({ where: { id } });
  if (!post) notFound();
  return (
    <div className="stack">
      <PageIntro kicker="Journal" title={post.title} />
      <div className="panel">
        <PostForm post={post} />
      </div>
    </div>
  );
}

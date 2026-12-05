import { PageIntro } from "@/components/bits";
import { PostForm } from "@/components/post-form";
import { requirePermission } from "@/server/session";

export default async function NewPostPage() {
  const actor = await requirePermission("blog.write");
  return (
    <div className="stack">
      <PageIntro kicker="Journal" title="New post" />
      <div className="panel">
        <PostForm post={{ id: "", title: "", slug: "", excerpt: "", content: "", authorName: actor.name, published: false }} />
      </div>
    </div>
  );
}

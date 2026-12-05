"use client";

import { useActionState } from "react";
import { savePost } from "@/server/content-actions";
import type { FormState } from "@/lib/types";

const empty: FormState = { error: "" };

export function PostForm({
  post,
}: {
  post?: { id: string; title: string; slug: string; excerpt: string; content: string; authorName: string; published: boolean };
}) {
  const [state, action, pending] = useActionState(savePost, empty);
  return (
    <form action={action} className="fields">
      {post ? <input type="hidden" name="id" value={post.id} /> : null}
      {state.error ? <p className="note-bad">{state.error}</p> : null}
      <label>
        Title
        <input name="title" defaultValue={post?.title || ""} required />
      </label>
      <label>
        Slug
        <input name="slug" defaultValue={post?.slug || ""} />
      </label>
      <label>
        Excerpt
        <textarea name="excerpt" defaultValue={post?.excerpt || ""} required />
      </label>
      <label>
        Author
        <input name="authorName" defaultValue={post?.authorName || ""} />
      </label>
      <label>
        Post
        <textarea name="content" defaultValue={post?.content || ""} required style={{ minHeight: "16rem" }} />
      </label>
      <label style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
        <input type="checkbox" name="published" defaultChecked={post ? post.published : true} style={{ width: "auto" }} />
        Published
      </label>
      <button className="btn btn-violet" type="submit" disabled={pending}>
        {pending ? "Saving" : "Save post"}
      </button>
    </form>
  );
}

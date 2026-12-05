"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { writeAudit } from "@/lib/audit";
import { prisma } from "@/lib/db";
import type { FormState } from "@/lib/types";
import { cleanEmail, cleanText, slugify, validEmail } from "@/lib/validators";
import { requirePermission } from "@/server/session";

async function uniqueSlug(base: string, id?: string) {
  let slug = base || "note";
  let n = 2;
  while (await prisma.blogPost.findFirst({ where: { slug, NOT: id ? { id } : undefined } })) {
    slug = `${base}-${n}`;
    n += 1;
    if (n > 40) break;
  }
  return slug;
}

export async function savePost(_prev: FormState, formData: FormData): Promise<FormState> {
  const actor = await requirePermission("blog.write");
  const id = String(formData.get("id") || "");
  const title = cleanText(formData.get("title"), 140);
  const excerpt = cleanText(formData.get("excerpt"), 280);
  const content = String(formData.get("content") || "").trim().slice(0, 20000);
  const authorName = cleanText(formData.get("authorName"), 80) || actor.name;
  const published = formData.get("published") === "on";
  if (title.length < 4) return { error: "Add a title." };
  if (excerpt.length < 12) return { error: "Add a short excerpt." };
  if (content.length < 80) return { error: "Write the post before saving." };
  const slug = await uniqueSlug(slugify(String(formData.get("slug") || title)), id || undefined);

  if (id) {
    const existing = await prisma.blogPost.findUnique({ where: { id } });
    if (!existing) return { error: "That post is not in the journal." };
    await prisma.blogPost.update({
      where: { id },
      data: { title, excerpt, content, authorName, published, slug },
    });
    await writeAudit(actor.id, "blog.update", "BlogPost", id, `Updated ${slug}.`);
  } else {
    const created = await prisma.blogPost.create({
      data: { title, excerpt, content, authorName, published, slug },
    });
    await writeAudit(actor.id, "blog.create", "BlogPost", created.id, `Created ${slug}.`);
  }
  revalidatePath("/blog");
  revalidatePath("/admin/blog");
  redirect("/admin/blog?saved=1");
}

export async function savePlan(formData: FormData) {
  const actor = await requirePermission("content.write");
  const id = String(formData.get("id") || "");
  const name = cleanText(formData.get("name"), 60);
  const price = cleanText(formData.get("price"), 40);
  const period = cleanText(formData.get("period"), 40);
  const description = cleanText(formData.get("description"), 240);
  const features = String(formData.get("features") || "").trim().slice(0, 1000);
  if (!id || name.length < 2 || price.length < 1) redirect("/admin/pricing?error=plan");
  await prisma.pricingPlan.update({
    where: { id },
    data: {
      name,
      price,
      period: period || "listed",
      description,
      features,
      highlighted: formData.get("highlighted") === "on",
    },
  });
  await writeAudit(actor.id, "plan.update", "PricingPlan", id, `Updated ${name}.`);
  revalidatePath("/pricing");
  revalidatePath("/admin/pricing");
  redirect("/admin/pricing?saved=1");
}

export async function saveQuote(formData: FormData) {
  const actor = await requirePermission("content.write");
  const id = String(formData.get("id") || "");
  const name = cleanText(formData.get("name"), 80);
  const role = cleanText(formData.get("role"), 80);
  const quote = cleanText(formData.get("quote"), 400);
  if (!id || name.length < 2 || quote.length < 12) redirect("/admin/testimonials?error=quote");
  await prisma.testimonial.update({
    where: { id },
    data: { name, role, quote, published: formData.get("published") === "on" },
  });
  await writeAudit(actor.id, "quote.update", "Testimonial", id, `Updated quote by ${name}.`);
  revalidatePath("/");
  revalidatePath("/admin/testimonials");
  redirect("/admin/testimonials?saved=1");
}

export async function saveMedia(formData: FormData) {
  const actor = await requirePermission("content.write");
  const id = String(formData.get("id") || "");
  const name = cleanText(formData.get("name"), 80);
  const path = cleanText(formData.get("path"), 120);
  const mime = cleanText(formData.get("mime"), 80) || "text/plain";
  const note = cleanText(formData.get("note"), 240);
  if (name.length < 2 || !path.startsWith("/")) redirect("/admin/media?error=media");
  if (id) {
    await prisma.mediaAsset.update({ where: { id }, data: { name, path, mime, note } });
    await writeAudit(actor.id, "media.update", "MediaAsset", id, `Updated ${name}.`);
  } else {
    const created = await prisma.mediaAsset.create({ data: { name, path, mime, note } });
    await writeAudit(actor.id, "media.create", "MediaAsset", created.id, `Registered ${name}.`);
  }
  revalidatePath("/admin/media");
  redirect("/admin/media?saved=1");
}

export async function markMessage(formData: FormData) {
  const actor = await requirePermission("messages.read");
  const id = String(formData.get("id") || "");
  const handled = formData.get("handled") === "on";
  const message = await prisma.contactMessage.findUnique({ where: { id } });
  if (!message) redirect("/admin/contacts");
  if (!validEmail(message.email) && message.email.length > 200) redirect("/admin/contacts");
  await prisma.contactMessage.update({ where: { id }, data: { handled } });
  await writeAudit(actor.id, "message.update", "ContactMessage", id, `handled=${handled} for ${cleanEmail(message.email)}.`);
  revalidatePath("/admin/contacts");
  revalidatePath(`/admin/contacts/${id}`);
  redirect(`/admin/contacts/${id}?saved=1`);
}

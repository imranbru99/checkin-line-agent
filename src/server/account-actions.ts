"use server";

import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { writeAudit } from "@/lib/audit";
import { prisma } from "@/lib/db";
import type { FormState } from "@/lib/types";
import { cleanText } from "@/lib/validators";
import { requireUser } from "@/server/session";

export async function saveProfile(_prev: FormState, formData: FormData): Promise<FormState> {
  const actor = await requireUser();
  const name = cleanText(formData.get("name"), 80);
  const phone = cleanText(formData.get("phone"), 40);
  const address = cleanText(formData.get("address"), 180);
  if (name.length < 2) return { error: "Enter the name that should appear on the book." };
  await prisma.user.update({ where: { id: actor.id }, data: { name, phone, address } });
  await writeAudit(actor.id, "profile.update", "User", actor.id, `Updated profile for ${actor.email}.`);
  revalidatePath("/profile");
  revalidatePath("/dashboard");
  redirect("/profile?saved=1");
}

export async function savePreferences(_prev: FormState, formData: FormData): Promise<FormState> {
  const actor = await requireUser();
  const notifyOnWord = formData.get("notifyOnWord") === "on";
  const password = String(formData.get("password") || "");
  const nextPassword = String(formData.get("nextPassword") || "");

  if (nextPassword) {
    if (nextPassword.length < 8 || nextPassword.length > 72) {
      return { error: "A replacement password must be 8 to 72 characters." };
    }
    const user = await prisma.user.findUnique({ where: { id: actor.id } });
    if (!user) return { error: "That account is not available." };
    const match = await bcrypt.compare(password, user.passwordHash);
    if (!match) return { error: "The current password does not match." };
  }

  await prisma.user.update({
    where: { id: actor.id },
    data: {
      notifyOnWord,
      ...(nextPassword ? { passwordHash: await bcrypt.hash(nextPassword, 10) } : {}),
    },
  });
  await writeAudit(actor.id, "preferences.update", "User", actor.id, `notifyOnWord=${notifyOnWord}.`);
  revalidatePath("/settings");
  redirect("/settings?saved=1");
}

export async function markNoticeRead(formData: FormData) {
  const actor = await requireUser();
  const id = String(formData.get("id") || "");
  await prisma.notification.updateMany({ where: { id, userId: actor.id }, data: { read: true } });
  revalidatePath("/notifications");
  revalidatePath("/dashboard");
  redirect("/notifications?saved=1");
}

export async function markAllNoticesRead() {
  const actor = await requireUser();
  await prisma.notification.updateMany({ where: { userId: actor.id, read: false }, data: { read: true } });
  revalidatePath("/notifications");
  revalidatePath("/dashboard");
  redirect("/notifications?saved=1");
}

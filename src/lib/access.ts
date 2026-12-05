import { prisma } from "@/lib/db";
import { can } from "@/lib/permissions";
import type { SessionUser } from "@/lib/types";
import type { Prisma } from "@prisma/client";

export function seesAllDays(user: SessionUser) {
  return can(user, "days.read.all");
}

export function canWriteAll(user: SessionUser) {
  return can(user, "days.write.all");
}

export function canWriteDays(user: SessionUser) {
  return can(user, "days.write.own") || can(user, "days.write.all");
}

export function canReadDays(user: SessionUser) {
  return can(user, "days.read.own") || can(user, "days.read.all");
}

export function dayWhere(user: SessionUser): Prisma.DayWhereInput {
  return seesAllDays(user) ? {} : { userId: user.id };
}

export function canEditDay(user: SessionUser, ownerId: string) {
  if (canWriteAll(user)) return true;
  return can(user, "days.write.own") && user.id === ownerId;
}

export function canViewDay(user: SessionUser, ownerId: string) {
  if (seesAllDays(user)) return true;
  return can(user, "days.read.own") && user.id === ownerId;
}

export function canExportAll(user: SessionUser) {
  return can(user, "export.days") || seesAllDays(user);
}

export async function resolveOwnerId(actor: SessionUser, requested: string) {
  if (!canWriteAll(actor)) return actor.id;
  const id = requested || actor.id;
  const owner = await prisma.user.findFirst({ where: { id, active: true } });
  return owner?.id ?? null;
}

export async function activePeople() {
  return prisma.user.findMany({
    where: { active: true },
    orderBy: { name: "asc" },
    select: { id: true, name: true, email: true },
  });
}

export const PERMISSIONS = [
  {
    key: "days.read.own",
    name: "Read own days",
    description: "View the signed-in person's dates, stored mood words, and ordinary sentences.",
  },
  {
    key: "days.write.own",
    name: "Edit own days",
    description: "Add, update, and remove the signed-in person's day lines.",
  },
  {
    key: "days.read.all",
    name: "Read every day book",
    description: "View days and ordinary sentences for every person on this install.",
  },
  {
    key: "days.write.all",
    name: "Edit every day book",
    description: "Add, update, and remove days for any person.",
  },
  {
    key: "users.read",
    name: "Read accounts",
    description: "View the account directory.",
  },
  {
    key: "users.write",
    name: "Edit accounts",
    description: "Create accounts and update names, contact details, and roles.",
  },
  {
    key: "users.delete",
    name: "Delete accounts",
    description: "Remove an account and its day book. Admins only.",
  },
  {
    key: "roles.write",
    name: "Edit roles",
    description: "Change which permissions a role holds. Admins only.",
  },
  {
    key: "jobs.read",
    name: "Read jobs",
    description: "View the DAY_WORD queue.",
  },
  {
    key: "jobs.process",
    name: "Process jobs",
    description: "Run due DAY_WORD jobs and enqueue a day.",
  },
  {
    key: "settings.write",
    name: "Edit settings",
    description: "Change book settings, including the wordEnabled flag.",
  },
  {
    key: "blog.write",
    name: "Edit the journal",
    description: "Publish and edit journal posts about the one-word practice.",
  },
  {
    key: "content.write",
    name: "Edit site content",
    description: "Edit pricing tiers, quotes, and the media register.",
  },
  {
    key: "notifications.read",
    name: "Read all notices",
    description: "View in-app notices across accounts.",
  },
  {
    key: "audit.read",
    name: "Read the audit log",
    description: "View the audit trail.",
  },
  {
    key: "export.days",
    name: "Export every day book",
    description: "Download a CSV of dates and mood words for every person.",
  },
  {
    key: "messages.read",
    name: "Read contact messages",
    description: "View messages sent from the public contact form.",
  },
] as const;

export type PermissionKey = (typeof PERMISSIONS)[number]["key"];

export const STAFF_EXCLUDED: PermissionKey[] = ["users.delete", "roles.write"];

export const USER_PERMISSIONS: PermissionKey[] = ["days.read.own", "days.write.own"];

export function can(user: { role: string; permissions: string[] }, permission: string) {
  return user.role === "ADMIN" || user.permissions.includes(permission);
}

export function isDeskRole(role: string) {
  return role === "ADMIN" || role === "STAFF";
}

export function isAdmin(user: { role: string }) {
  return user.role === "ADMIN";
}

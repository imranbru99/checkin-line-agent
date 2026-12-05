const ERRORS: Record<string, string> = {
  staff: "Staff accounts cannot edit roles or delete people.",
  confirm: "Confirm the deletion before removing a person.",
  self: "You cannot delete the account you are signed in with.",
  "last-admin": "Keep at least one admin account.",
  description: "Write a short description for the role.",
  email: "Enter a valid support email.",
  day: "Choose a day that is still in the book.",
  password: "The current password does not match.",
  weak: "Use a password of 8 to 72 characters.",
};

export function errorText(code?: string) {
  if (!code) return "";
  return ERRORS[code] || "That change could not be saved.";
}

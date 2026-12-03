import type { SessionUser } from "@/features/auth/queries/get-session-user";

export function accountDisplayName(user: SessionUser): string {
  const name = user.fullName?.trim();
  if (name) return name;

  const emailName = user.email?.split("@")[0]?.trim();
  if (emailName) return emailName;

  return "Account";
}

export function accountInitial(user: SessionUser): string {
  return accountDisplayName(user).charAt(0).toUpperCase() || "A";
}

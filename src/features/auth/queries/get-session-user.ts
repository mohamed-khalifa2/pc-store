import "server-only";

import { redirect } from "next/navigation";

import { createClient } from "@/lib/supabase/server";
import { ROUTES } from "@/lib/constants";

export type SessionUser = {
  id: string;
  fullName: string | null;
  email: string | null;
};

function nameFromMetadata(metadata: Record<string, unknown>): string | null {
  for (const key of ["full_name", "name"] as const) {
    const value = metadata[key];
    if (typeof value === "string" && value.trim()) {
      return value.trim();
    }
  }

  return null;
}

export async function getSessionUser(): Promise<SessionUser | null> {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getUser();

  if (error || !data.user) {
    return null;
  }

  const { user } = data;
  const metadata = (user.user_metadata ?? {}) as Record<string, unknown>;
  let fullName = nameFromMetadata(metadata);

  if (!fullName) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("full_name")
      .eq("id", user.id)
      .maybeSingle();

    fullName = profile?.full_name?.trim() || null;
  }

  return {
    id: user.id,
    fullName,
    email: user.email ?? null,
  };
}

export async function requireSessionUser(): Promise<SessionUser> {
  const user = await getSessionUser();

  if (!user) {
    redirect(ROUTES.login);
  }

  return user;
}

"use server";

import { redirect } from "next/navigation";

import { ADMIN_ROLE, ROUTES } from "@/lib/constants";
import type { AuthState } from "@/features/auth/lib/auth-state";
import { formString } from "@/features/auth/lib/form-data";
import { validationState } from "@/features/auth/lib/form-errors";
import { AUTH_MESSAGES, toFriendlyAuthMessage } from "@/features/auth/lib/messages";
import { loginSchema } from "@/features/auth/lib/schemas";
import { createClient } from "@/lib/supabase/server";

export async function adminLoginAction(
  _previous: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const parsed = loginSchema.safeParse({
    email: formString(formData.get("email")),
    password: formString(formData.get("password")),
  });

  if (!parsed.success) {
    return validationState(parsed.error);
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword(parsed.data);

  if (error) {
    return { status: "error", message: toFriendlyAuthMessage(error), fieldErrors: {} };
  }

  const { data } = await supabase.auth.getClaims();
  const role = data?.claims.app_metadata?.role;

  if (typeof role !== "string" || role !== ADMIN_ROLE) {
    await supabase.auth.signOut();
    return { status: "error", message: AUTH_MESSAGES.notAdmin, fieldErrors: {} };
  }

  redirect(ROUTES.admin);
}

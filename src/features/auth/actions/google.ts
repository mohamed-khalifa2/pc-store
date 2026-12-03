"use server";

import { redirect } from "next/navigation";

import type { AuthState } from "@/features/auth/lib/auth-state";
import { formString } from "@/features/auth/lib/form-data";
import { AUTH_MESSAGES } from "@/features/auth/lib/messages";
import { safeNextPath } from "@/features/auth/lib/safe-next-path";
import { NEXT_PARAM, ROUTES } from "@/lib/constants";
import { getSiteUrl } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";

export async function googleLoginAction(
  _previous: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const next = safeNextPath(formString(formData.get(NEXT_PARAM)));
  const callbackUrl = new URL(ROUTES.authCallback, getSiteUrl());
  if (next) callbackUrl.searchParams.set(NEXT_PARAM, next);

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo: callbackUrl.toString() },
  });

  if (error || !data.url) {
    return { status: "error", message: AUTH_MESSAGES.oauthFailed, fieldErrors: {} };
  }

  redirect(data.url);
}

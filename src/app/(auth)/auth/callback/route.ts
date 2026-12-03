import { NextResponse } from "next/server";
import { z } from "zod";

import { safeNextPath } from "@/features/auth/lib/safe-next-path";
import { NEXT_PARAM, ROUTES } from "@/lib/constants";
import { createClient } from "@/lib/supabase/server";

const emailOtpTypeSchema = z.enum([
  "signup",
  "invite",
  "magiclink",
  "recovery",
  "email_change",
  "email",
]);

function loginFailure(origin: string): NextResponse {
  const url = new URL(ROUTES.login, origin);
  url.searchParams.set("error", "oauth");
  return NextResponse.redirect(url);
}

export async function GET(request: Request): Promise<NextResponse> {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const tokenHash = searchParams.get("token_hash");
  const otpType = emailOtpTypeSchema.safeParse(searchParams.get("type"));
  const next = safeNextPath(searchParams.get(NEXT_PARAM)) ?? ROUTES.orders;

  const supabase = await createClient();

  if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(new URL(next, origin));
  }

  if (tokenHash && otpType.success) {
    const { error } = await supabase.auth.verifyOtp({
      type: otpType.data,
      token_hash: tokenHash,
    });
    if (!error) return NextResponse.redirect(new URL(next, origin));
  }

  return loginFailure(origin);
}

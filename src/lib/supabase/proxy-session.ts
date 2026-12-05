import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

import { ADMIN_PATH_PREFIX } from "@/lib/constants";
import { getEnv } from "@/lib/env";
import type { Database } from "@/lib/supabase/types";

function isAdminRoute(pathname: string): boolean {
  return pathname === ADMIN_PATH_PREFIX || pathname.startsWith(`${ADMIN_PATH_PREFIX}/`);
}

function applyNoStoreHeaders(response: NextResponse): void {
  response.headers.set("cache-control", "private, no-store, max-age=0, must-revalidate");
  response.headers.set("pragma", "no-cache");
  response.headers.set("expires", "0");
}

export async function updateSession(request: NextRequest): Promise<NextResponse> {
  const env = getEnv();
  let supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient<Database>(
    env.NEXT_PUBLIC_SUPABASE_URL,
    env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet, headers) {
          for (const { name, value } of cookiesToSet) {
            request.cookies.set(name, value);
          }

          supabaseResponse = NextResponse.next({ request });

          for (const { name, value, options } of cookiesToSet) {
            supabaseResponse.cookies.set(name, value, options);
          }

          for (const [key, value] of Object.entries(headers)) {
            supabaseResponse.headers.set(key, value);
          }
        },
      },
    },
  );

  // Refreshes the staff session cookie. Authorization is enforced by the
  // admin layout guard, server actions, and RLS, not by a proxy redirect.
  await supabase.auth.getClaims();

  if (isAdminRoute(request.nextUrl.pathname)) {
    applyNoStoreHeaders(supabaseResponse);
  }

  return supabaseResponse;
}

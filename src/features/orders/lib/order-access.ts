import "server-only";

import { cookies } from "next/headers";

import { getVerifiedClaims } from "@/features/auth/lib/claims";
import { ADMIN_ROLE } from "@/lib/constants";

const ORDER_ACCESS_COOKIE = "phantom_order_access";
const ORDER_ACCESS_MAX_AGE_SECONDS = 60 * 60 * 24;

export async function grantOrderAccess(orderId: string): Promise<void> {
  const store = await cookies();
  store.set(ORDER_ACCESS_COOKIE, orderId, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: ORDER_ACCESS_MAX_AGE_SECONDS,
  });
}

export async function canAccessOrder(orderId: string): Promise<boolean> {
  const store = await cookies();

  if (store.get(ORDER_ACCESS_COOKIE)?.value === orderId) {
    return true;
  }

  const claims = await getVerifiedClaims();
  return claims?.appMetadataRole === ADMIN_ROLE;
}

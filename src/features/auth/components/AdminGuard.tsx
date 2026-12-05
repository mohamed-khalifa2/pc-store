import type { ReactNode } from "react";

import { AdminLogin } from "@/features/auth/components/AdminLogin";
import { getVerifiedClaims } from "@/features/auth/lib/claims";
import { ADMIN_ROLE } from "@/lib/constants";

export async function AdminGuard({ children }: { children: ReactNode }) {
  const claims = await getVerifiedClaims();

  if (!claims || claims.appMetadataRole !== ADMIN_ROLE) {
    return <AdminLogin />;
  }

  return <>{children}</>;
}

import { HeaderActions } from "@/components/layout/HeaderActions";
import { getSessionUser } from "@/features/auth/queries/get-session-user";

export async function HeaderAuthActions() {
  const user = await getSessionUser();

  return <HeaderActions user={user} />;
}

import { CartIndicator } from "@/components/layout/CartIndicator";
import { DesktopNav } from "@/components/layout/DesktopNav";
import { MobileNav } from "@/components/layout/MobileNav";
import { AccountButton } from "@/components/layout/header/AccountButton";
import { AccountPlaceholder } from "@/components/layout/header/AccountPlaceholder";
import type { SessionUser } from "@/features/auth/queries/get-session-user";

type HeaderActionsProps = {
  /** Omit while the server resolves the session; `null` means a verified guest. */
  user?: SessionUser | null;
};

export function HeaderActions({ user }: HeaderActionsProps) {
  return (
    <div className="ml-auto flex items-center gap-1.5 sm:gap-4">
      <DesktopNav />
      {user === undefined ? <AccountPlaceholder /> : <AccountButton user={user} />}
      <CartIndicator />
      <MobileNav signedIn={Boolean(user)} />
    </div>
  );
}

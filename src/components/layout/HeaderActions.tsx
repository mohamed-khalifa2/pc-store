import { CartIndicator } from "@/components/layout/CartIndicator";
import { DesktopNav } from "@/components/layout/DesktopNav";
import { MobileNav } from "@/components/layout/MobileNav";

export function HeaderActions() {
  return (
    <div className="ml-auto flex items-center gap-1.5 sm:gap-4">
      <DesktopNav />
      <CartIndicator />
      <MobileNav />
    </div>
  );
}

import { CartIndicator } from "@/components/layout/CartIndicator";
import { DesktopNav } from "@/components/layout/DesktopNav";
import { HeaderSearch } from "@/components/layout/HeaderSearch";
import { Logo } from "@/components/layout/Logo";
import { MobileNav } from "@/components/layout/MobileNav";
import { Container } from "@/components/ui/Container";

export function Header() {
  return (
    <header className="border-surface-800/80 bg-black-950/85 sticky top-0 z-50 border-b backdrop-blur-xl">
      <div className="from-accent via-highlight/70 pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r to-transparent" />
      <Container className="flex h-20 items-center gap-3 sm:gap-4">
        <Logo />
        <div className="hidden flex-1 justify-center px-4 lg:flex">
          <HeaderSearch className="w-full max-w-md" />
        </div>
        <div className="ml-auto flex items-center gap-2 sm:gap-4">
          <DesktopNav />
          <CartIndicator />
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}

import { Suspense } from "react";

import { HeaderActions } from "@/components/layout/HeaderActions";
import { HeaderSearch } from "@/components/layout/HeaderSearch";
import { Logo } from "@/components/layout/Logo";
import { Container } from "@/components/ui/Container";
import { HeaderAuthActions } from "@/features/auth/components/HeaderAuthActions";

export function Header() {
  return (
    <header className="border-surface-800/80 bg-black-950/85 sticky top-0 z-50 h-[var(--header-height)] border-b backdrop-blur-xl">
      <div className="from-accent via-highlight/70 pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r to-transparent" />
      <Container className="flex h-full items-center gap-2 sm:gap-4">
        <Logo />
        <div className="hidden flex-1 justify-center px-4 lg:flex">
          <HeaderSearch className="w-full max-w-md" />
        </div>
        <Suspense fallback={<HeaderActions />}>
          <HeaderAuthActions />
        </Suspense>
      </Container>
    </header>
  );
}

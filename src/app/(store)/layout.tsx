import type { ReactNode } from "react";

import { Footer } from "@/components/layout/Footer";
import { GridBackground } from "@/components/layout/GridBackground";
import { Header } from "@/components/layout/Header";
import { CartDrawer } from "@/features/cart/components/CartDrawer";

export default function StoreLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <div className="flex min-h-svh flex-col">
      <GridBackground />
      <Header />
      <main className="min-h-0 flex-1">{children}</main>
      <Footer />
      <CartDrawer />
    </div>
  );
}

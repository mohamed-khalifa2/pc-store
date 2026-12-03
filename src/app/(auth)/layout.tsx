import type { ReactNode } from "react";

import { GridBackground } from "@/components/layout/GridBackground";

export default function AuthLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <div className="min-h-screen">
      <GridBackground />
      {children}
    </div>
  );
}

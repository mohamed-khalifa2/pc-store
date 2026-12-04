import Link from "next/link";
import type { ReactNode } from "react";

import { ChevronLeftIcon } from "@/components/ui/icons/ChevronLeftIcon";
import { AUTH_COPY } from "@/features/auth/lib/copy";
import { ROUTES } from "@/lib/constants";

type AuthShellProps = {
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
  footer: ReactNode;
};

export function AuthShell({ eyebrow, title, description, children, footer }: AuthShellProps) {
  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
      <div className="relative mx-auto grid w-full max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:items-center">
        <div className="space-y-6">
          <Link
            href={ROUTES.home}
            className="text-surface-400 hover:text-accent inline-flex min-h-11 items-center gap-2 text-xs font-black tracking-[0.24em] uppercase transition-colors duration-[var(--duration-normal)] ease-[var(--ease-out-expo)]"
          >
            <ChevronLeftIcon className="size-4" aria-hidden="true" />
            {AUTH_COPY.backHome}
          </Link>
          <p className="text-accent text-xs font-black tracking-[0.35em] uppercase">{eyebrow}</p>
          <h1 className="text-5xl leading-[0.95] font-black tracking-tight text-white sm:text-7xl">
            {title}
          </h1>
          <p className="text-surface-400 max-w-md text-base leading-relaxed">{description}</p>
          <div className="border-accent-strong text-surface-400 max-w-md border-l-2 pl-4 text-sm">
            {footer}
          </div>
        </div>

        <div className="border-surface-800 bg-surface-900/60 w-full max-w-md justify-self-end rounded-[var(--radius-card)] border p-6 sm:p-8">
          {children}
        </div>
      </div>
    </section>
  );
}

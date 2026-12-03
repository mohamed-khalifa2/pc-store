import Link from "next/link";

import { ACCOUNT_COPY } from "@/features/account/config/copy";
import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils/cn";

type AccountPageHeaderProps = {
  active: "profile" | "orders";
  title: string;
  description: string;
};

const TABS = [
  { id: "profile", label: ACCOUNT_COPY.profileTab, href: ROUTES.accountProfile },
  { id: "orders", label: ACCOUNT_COPY.ordersTab, href: ROUTES.accountOrders },
] as const;

export function AccountPageHeader({ active, title, description }: AccountPageHeaderProps) {
  return (
    <header className="space-y-7">
      <div className="space-y-3">
        <p className="text-accent text-xs font-black tracking-[0.35em] uppercase">
          {ACCOUNT_COPY.eyebrow}
        </p>
        <h1 className="text-4xl font-black tracking-tight text-white sm:text-6xl">{title}</h1>
        <p className="text-surface-400 max-w-xl text-sm leading-relaxed">{description}</p>
      </div>

      <nav aria-label={ACCOUNT_COPY.navLabel} className="border-surface-800 flex gap-1 border-b">
        {TABS.map((tab) => {
          const isActive = tab.id === active;

          return (
            <Link
              key={tab.id}
              href={tab.href}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "focus-visible:ring-accent focus-visible:ring-offset-black-950 -mb-px border-b-2 px-4 py-3 text-xs font-black tracking-[0.18em] uppercase transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none",
                isActive
                  ? "border-accent text-white"
                  : "text-surface-400 hover:text-accent border-transparent",
              )}
            >
              {tab.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}

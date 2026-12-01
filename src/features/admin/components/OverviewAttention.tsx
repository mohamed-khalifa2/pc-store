import Link from "next/link";

import { AdminPanel } from "@/features/admin/components/AdminPanel";
import { ADMIN_ROUTES } from "@/features/admin/config/routes";
import {
  type AdminOverviewData,
  LOW_STOCK_THRESHOLD,
} from "@/features/admin/queries/get-admin-overview";

type AttentionRow = {
  label: string;
  description: string;
  href: string;
  action: string;
};

export function OverviewAttention({ data }: { data: AdminOverviewData }) {
  const rows: AttentionRow[] = [];

  if (data.products.lowStock > 0) {
    rows.push({
      label: `${data.products.lowStock} low on stock`,
      description: `Products at or below ${LOW_STOCK_THRESHOLD} units.`,
      href: ADMIN_ROUTES.products,
      action: "Review products",
    });
  }

  if (data.pendingOrders > 0) {
    rows.push({
      label: `${data.pendingOrders} pending orders`,
      description: "Orders waiting to be fulfilled.",
      href: `${ADMIN_ROUTES.orders}?status=pending`,
      action: "Review orders",
    });
  }

  if (rows.length === 0) return null;

  return (
    <AdminPanel
      title="Needs attention"
      description="Stock and fulfilment work that should not wait."
    >
      <ul className="divide-surface-800 divide-y">
        {rows.map((row) => (
          <li
            key={row.label}
            className="flex flex-wrap items-center justify-between gap-3 py-4 first:pt-0 last:pb-0"
          >
            <div>
              <p className="text-sm font-bold text-white">{row.label}</p>
              <p className="text-surface-400 text-xs">{row.description}</p>
            </div>
            <Link
              href={row.href}
              className="text-accent hover:text-accent ease-[var(--ease-out-expo)]-strong text-xs font-black tracking-[0.18em] uppercase transition-colors duration-[var(--duration-normal)] ease-[var(--ease-out-expo)]"
            >
              {row.action}
            </Link>
          </li>
        ))}
      </ul>
    </AdminPanel>
  );
}

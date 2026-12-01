import Link from "next/link";

import { AdminPanel } from "@/features/admin/components/AdminPanel";
import { ADMIN_ROUTES } from "@/features/admin/config/routes";
import type { AdminOverviewData } from "@/features/admin/queries/get-admin-overview";

type StorefrontRow = {
  label: string;
  value: string;
  href: string;
  action: string;
};

function artworkValue(heroImage: string | null): string {
  return heroImage ? "Uploaded to Supabase" : "Not uploaded";
}

export function StorefrontPanel({ data }: { data: AdminOverviewData }) {
  const rows: StorefrontRow[] = [
    {
      label: "Hero artwork",
      value: artworkValue(data.heroImage),
      href: ADMIN_ROUTES.banners,
      action: data.heroImage ? "Replace" : "Upload",
    },
    {
      label: "Banners",
      value: `${data.banners.active} of ${data.banners.total} active`,
      href: ADMIN_ROUTES.banners,
      action: "Manage",
    },
  ];

  return (
    <AdminPanel
      title="Storefront"
      description="What is currently powering the live site, and where to change it."
    >
      <ul className="divide-surface-800 divide-y">
        {rows.map((row) => (
          <li
            key={row.label}
            className="flex flex-wrap items-center justify-between gap-3 py-4 first:pt-0 last:pb-0"
          >
            <div>
              <p className="text-sm font-bold text-white">{row.label}</p>
              <p className="text-surface-400 text-xs">{row.value}</p>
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

import type { AdminOverviewData } from "@/features/admin/queries/get-admin-overview";

type OverviewStat = {
  label: string;
  value: string;
  hint: string;
};

function draftLabel(total: number, published: number): string {
  const drafts = Math.max(0, total - published);
  return drafts === 1 ? "1 draft" : `${drafts} drafts`;
}

export function OverviewStats({ data }: { data: AdminOverviewData }) {
  const stats: OverviewStat[] = [
    {
      label: "Products",
      value: String(data.products.published),
      hint: `${data.products.total} in catalog · ${draftLabel(data.products.total, data.products.published)}`,
    },
    {
      label: "Categories",
      value: String(data.categories),
      hint: "Live store taxonomy",
    },
    {
      label: "Bundles",
      value: String(data.bundles),
      hint: "Storefront bundle definitions",
    },
    {
      label: "Active banners",
      value: String(data.banners.active),
      hint: `${data.banners.total} total in rotation`,
    },
  ];

  return (
    <section aria-label="Store overview" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <article
          key={stat.label}
          className="border-surface-800 bg-surface-900/60 rounded-card border p-6"
        >
          <p className="text-surface-400 text-xs font-black tracking-[0.18em] uppercase">
            {stat.label}
          </p>
          <p className="mt-4 text-3xl font-black text-white sm:text-4xl">{stat.value}</p>
          <p className="text-surface-500 mt-3 text-xs">{stat.hint}</p>
        </article>
      ))}
    </section>
  );
}

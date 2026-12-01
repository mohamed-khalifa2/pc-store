import { LinkButton } from "@/components/ui/LinkButton";
import { AdminPageHeader } from "@/features/admin/components/AdminPageHeader";
import { AdminPanel } from "@/features/admin/components/AdminPanel";
import { OverviewAttention } from "@/features/admin/components/OverviewAttention";
import { OverviewStats } from "@/features/admin/components/OverviewStats";
import { RecentOrdersTable } from "@/features/admin/components/RecentOrdersTable";
import { StorefrontPanel } from "@/features/admin/components/StorefrontPanel";
import { getAdminOverview } from "@/features/admin/queries/get-admin-overview";
import { ROUTES } from "@/lib/constants";

export default async function AdminPage() {
  const data = await getAdminOverview();

  return (
    <div className="space-y-10">
      <AdminPageHeader
        title="Overview"
        description="Catalog size, storefront content, and anything that needs attention."
        action={
          <LinkButton
            href={ROUTES.home}
            target="_blank"
            rel="noreferrer"
            variant="secondary"
            size="sm"
          >
            View storefront
          </LinkButton>
        }
      />
      <div className="space-y-8">
        <OverviewStats data={data} />
        <StorefrontPanel data={data} />
        <OverviewAttention data={data} />
        {data.recentOrders.length > 0 ? (
          <AdminPanel title="Recent orders" description="The five most recently placed orders.">
            <RecentOrdersTable orders={data.recentOrders} />
          </AdminPanel>
        ) : null}
      </div>
    </div>
  );
}

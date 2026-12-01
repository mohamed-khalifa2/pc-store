import { EmptyState } from "@/components/ui/EmptyState";
import { LinkButton } from "@/components/ui/LinkButton";
import { AdminPageHeader } from "@/features/admin/components/AdminPageHeader";
import { AdminPanel } from "@/features/admin/components/AdminPanel";
import { ADMIN_ROUTES } from "@/features/admin/config/routes";
import { BannerTable } from "@/features/banners/components/admin/BannerTable";
import { getAdminBanners } from "@/features/banners/queries/get-admin-banners";
import { HeroArtworkForm } from "@/features/site-content/components/admin/HeroArtworkForm";
import { getAdminSiteContent } from "@/features/site-content/queries/get-admin-site-content";

export default async function AdminBannersPage() {
  const [banners, content] = await Promise.all([getAdminBanners(), getAdminSiteContent()]);
  const newBannerAction = (
    <LinkButton href={ADMIN_ROUTES.bannerNew} size="sm">
      New banner
    </LinkButton>
  );

  return (
    <div className="space-y-8">
      <AdminPageHeader
        title="Hero & banners"
        description="Manage the storefront hero artwork and campaign banners. The hero is always first on the home page."
        action={newBannerAction}
      />
      <AdminPanel
        title="Storefront hero artwork"
        description="The hero is always first on the home page. Upload or replace the image here; the hero cannot be hidden or deleted."
      >
        <HeroArtworkForm entries={content} />
      </AdminPanel>
      <AdminPanel title="All banners" description="Add, edit, or delete campaign banners.">
        {banners.length === 0 ? (
          <EmptyState
            title="No banners yet"
            description="Create your first campaign to start promoting builds."
            action={newBannerAction}
          />
        ) : (
          <BannerTable banners={banners} />
        )}
      </AdminPanel>
    </div>
  );
}

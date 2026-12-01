import type { Metadata } from "next";

import { AdminPageHeader } from "@/features/admin/components/AdminPageHeader";
import { BundleForm } from "@/features/bundles/components/admin/BundleForm";
import { getAdminProductOptions } from "@/features/products/queries/get-admin-product-options";

export const metadata: Metadata = {
  title: "New bundle · Admin",
  robots: { index: false, follow: false },
};

export default async function AdminNewBundlePage() {
  const productOptions = await getAdminProductOptions();

  return (
    <div className="space-y-8">
      <AdminPageHeader
        title="New bundle"
        description="Group two or more products and choose a discount percentage."
      />
      <BundleForm productOptions={productOptions} />
    </div>
  );
}

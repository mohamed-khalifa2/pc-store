import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { AdminPageHeader } from "@/features/admin/components/AdminPageHeader";
import { BundleForm } from "@/features/bundles/components/admin/BundleForm";
import { getAdminBundles } from "@/features/bundles/queries/get-admin-bundles";
import { getAdminProductOptions } from "@/features/products/queries/get-admin-product-options";

export const metadata: Metadata = {
  title: "Edit bundle · Admin",
  robots: { index: false, follow: false },
};

type AdminBundlePageProps = { params: Promise<{ id: string }> };

export default async function AdminBundlePage({ params }: AdminBundlePageProps) {
  const { id } = await params;
  const [bundles, productOptions] = await Promise.all([
    getAdminBundles(),
    getAdminProductOptions(),
  ]);
  const definition = bundles.find((bundle) => bundle.id === id);
  if (!definition) notFound();

  return (
    <div className="space-y-8">
      <AdminPageHeader
        title={definition.name}
        description="Update the bundle copy, products, and discount."
      />
      <BundleForm definition={definition} productOptions={productOptions} />
    </div>
  );
}

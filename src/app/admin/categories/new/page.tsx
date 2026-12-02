import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import { ADMIN_ROUTES } from "@/features/admin/config/routes";
import { AdminPageHeader } from "@/features/admin/components/AdminPageHeader";
import { AdminPanel } from "@/features/admin/components/AdminPanel";
import { Skeleton } from "@/components/ui/Skeleton";
import { NewCategoryForm } from "@/features/categories/components/admin/NewCategoryForm";

export const metadata: Metadata = {
  title: "New category · Admin",
  robots: { index: false, follow: false },
};

export default async function NewAdminCategoryPage() {
  return (
    <div className="space-y-8">
      <AdminPageHeader
        title="New category"
        description="Add a category, choose its place in the tree, and control when it goes live."
        action={
          <Link
            href={ADMIN_ROUTES.categories}
            className="text-surface-400 hover:text-accent text-xs font-black tracking-widest uppercase transition-colors duration-[var(--duration-normal)] ease-[var(--ease-out-expo)]"
          >
            Back to categories
          </Link>
        }
      />
      <Suspense
        fallback={
          <AdminPanel>
            <div aria-busy="true" className="space-y-6">
              <Skeleton className="h-11 w-full" />
              <Skeleton className="h-28 w-full" />
              <Skeleton className="h-11 w-full" />
              <Skeleton className="h-40 w-full" />
            </div>
          </AdminPanel>
        }
      >
        <NewCategoryForm />
      </Suspense>
    </div>
  );
}

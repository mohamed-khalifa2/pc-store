import "server-only";

import { AdminPanel } from "@/features/admin/components/AdminPanel";
import { CategoryForm } from "@/features/categories/components/admin/CategoryForm";
import { getAdminCategories } from "@/features/categories/queries/get-admin-categories";

export async function NewCategoryForm() {
  const categories = await getAdminCategories();

  return (
    <AdminPanel>
      <CategoryForm categories={categories} />
    </AdminPanel>
  );
}

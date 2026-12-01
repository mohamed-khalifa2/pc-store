"use client";

import { useRouter } from "next/navigation";
import { useActionState, useEffect } from "react";

import { Input } from "@/components/ui/Input";
import { ADMIN_COPY } from "@/features/admin/config/copy";
import { ADMIN_ROUTES } from "@/features/admin/config/routes";
import { FormField } from "@/features/admin/components/FormField";
import { ImageUploader } from "@/features/admin/components/ImageUploader";
import { AdminSubmitButton } from "@/features/admin/components/AdminSubmitButton";
import { AdminToast } from "@/features/admin/components/AdminToast";
import { initialAdminResult, type AdminActionResult } from "@/features/admin/lib/action-result";
import { upsertCategory } from "@/features/categories/actions/upsert-category";
import { CATEGORY_FALLBACK_IMAGE } from "@/features/categories/config/images";
import {
  CATEGORY_FORM_FIELDS as F,
  CATEGORY_IMAGE_PREFIX,
} from "@/features/categories/schemas/admin-category";
import type { AdminCategory } from "@/features/categories/types.admin";
import { STORAGE_BUCKETS } from "@/lib/constants";

const SELECT_CLASS =
  "bg-surface-900 border-surface-700 h-11 w-full rounded-md border px-4 text-sm text-white";
const TEXTAREA_CLASS =
  "bg-surface-900 border-surface-700 min-h-28 w-full rounded-md border px-4 py-3 text-sm text-white";
const CHECKBOX_CLASS =
  "border-surface-700 bg-surface-900 accent-accent h-5 w-5 rounded border";

type CategoryFormState = AdminActionResult & { saved: boolean };

const initialState: CategoryFormState = { ...initialAdminResult, saved: false };

async function submitCategory(
  _previous: CategoryFormState,
  formData: FormData,
): Promise<CategoryFormState> {
  const result: AdminActionResult = await upsertCategory(formData);
  return { ...result, saved: result.ok };
}

type CategoryFormProps = { categories: AdminCategory[]; category?: AdminCategory };

export function CategoryForm({ categories, category }: CategoryFormProps) {
  const router = useRouter();
  const [state, formAction] = useActionState(submitCategory, initialState);
  const err = (field: string) => state.fieldErrors[field]?.[0];

  useEffect(() => {
    if (state.saved) router.push(ADMIN_ROUTES.categories);
  }, [state.saved, router]);

  const parentOptions = categories.filter((item) => item.id !== category?.id);

  return (
    <form action={formAction} className="space-y-6">
      {category ? <input type="hidden" name={F.id} value={category.id} readOnly /> : null}
      {category ? <input type="hidden" name={F.slug} value={category.slug} readOnly /> : null}

      <FormField label="Name" htmlFor="category-name" error={err(F.name)}>
        <Input
          id="category-name"
          name={F.name}
          defaultValue={category?.name ?? ""}
          autoComplete="off"
          required
        />
      </FormField>

      <FormField label="Description" htmlFor="category-description" error={err(F.description)}>
        <textarea
          id="category-description"
          name={F.description}
          defaultValue={category?.description ?? ""}
          className={TEXTAREA_CLASS}
        />
      </FormField>

      <FormField label="Parent category" htmlFor="category-parent" error={err(F.parentId)}>
        <select
          id="category-parent"
          name={F.parentId}
          defaultValue={category?.parentId ?? ""}
          className={SELECT_CLASS}
        >
          <option value="">No parent</option>
          {parentOptions.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>
      </FormField>

      <ImageUploader
        name={F.imagePath}
        label="Category image"
        bucket={STORAGE_BUCKETS.siteAssets}
        prefix={CATEGORY_IMAGE_PREFIX}
        initialPaths={category?.imagePath ? [category.imagePath] : []}
        fallback={CATEGORY_FALLBACK_IMAGE}
        fit="contain"
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <FormField label="Visibility" error={err(F.isPublished)}>
          <label className="border-surface-700 flex h-12 cursor-pointer items-center gap-3 rounded-md border px-4 text-sm font-bold transition-colors duration-[var(--duration-normal)] ease-[var(--ease-out-expo)] hover:border-surface-500">
            <input
              type="checkbox"
              name={F.isPublished}
              defaultChecked={category?.isPublished ?? false}
              className={CHECKBOX_CLASS}
            />
            Visible on site
          </label>
        </FormField>
        <FormField label="Home page" error={err(F.showOnHome)}>
          <label className="border-surface-700 flex h-12 cursor-pointer items-center gap-3 rounded-md border px-4 text-sm font-bold transition-colors duration-[var(--duration-normal)] ease-[var(--ease-out-expo)] hover:border-surface-500">
            <input
              type="checkbox"
              name={F.showOnHome}
              defaultChecked={category?.showOnHome ?? true}
              className={CHECKBOX_CLASS}
            />
            Visible on home page
          </label>
        </FormField>
      </div>

      <AdminSubmitButton label={ADMIN_COPY.save} pendingLabel={ADMIN_COPY.saving} />
      <AdminToast result={state} />
    </form>
  );
}

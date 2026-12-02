"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useActionState } from "react";

import { EmptyState } from "@/components/ui/EmptyState";
import { LinkButton } from "@/components/ui/LinkButton";
import { AdminSubmitButton } from "@/features/admin/components/AdminSubmitButton";
import { AdminToast } from "@/features/admin/components/AdminToast";
import { ConfirmDialog } from "@/features/admin/components/ConfirmDialog";
import { ADMIN_COPY } from "@/features/admin/config/copy";
import { ADMIN_ROUTES } from "@/features/admin/config/routes";
import { initialAdminResult, type AdminActionResult } from "@/features/admin/lib/action-result";
import { deleteCategory } from "@/features/categories/actions/delete-category";
import { reorderCategories } from "@/features/categories/actions/reorder-categories";
import { CategoryHomeVisibilityButton } from "@/features/categories/components/admin/CategoryHomeVisibilityButton";
import { CategoryVisibilityButton } from "@/features/categories/components/admin/CategoryVisibilityButton";
import { CATEGORY_FORM_FIELDS } from "@/features/categories/schemas/admin-category";
import type { AdminCategory } from "@/features/categories/types.admin";
import { cn } from "@/lib/utils/cn";

function deletePayload(id: string): FormData {
  const formData = new FormData();
  formData.set(CATEGORY_FORM_FIELDS.id, id);
  return formData;
}

type CategoryTableProps = { rows: AdminCategory[] };

export function CategoryTable({ rows }: CategoryTableProps) {
  const [state, formAction] = useActionState<AdminActionResult, FormData>(
    (_p, fd) => reorderCategories(fd),
    initialAdminResult,
  );
  const [ordered, setOrdered] = useState<AdminCategory[]>([...rows]);
  const ids = useMemo(() => ordered.map((row) => row.id), [ordered]);

  function move(index: number, direction: -1 | 1) {
    const target = index + direction;
    if (target < 0 || target >= ordered.length) return;
    const next = [...ordered];
    [next[index], next[target]] = [next[target]!, next[index]!];
    setOrdered(next);
  }

  if (rows.length === 0) {
    return (
      <EmptyState
        title={ADMIN_COPY.noRows}
        description="Create a category to start organizing the catalog."
        action={
          <Link
            href={ADMIN_ROUTES.categoryNew}
            className="text-accent text-sm font-black uppercase"
          >
            New category
          </Link>
        }
      />
    );
  }

  return (
    <form action={formAction} className="space-y-4">
      <input type="hidden" name="categoryIds" value={JSON.stringify(ids)} />
      <div className="overflow-x-auto">
        <table className="w-full min-w-[48rem] text-left text-sm">
          <caption className="sr-only">Admin categories</caption>
          <thead className="text-surface-400 border-surface-800 border-b text-xs uppercase">
            <tr>
              <th className="px-4 py-3">Order</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Visible</th>
              <th className="px-4 py-3">Home page visible</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-surface-800 divide-y">
            {ordered.map((row, index) => (
              <tr key={row.id}>
                <td className="px-4 py-4">
                  <div className="flex items-center gap-2">
                    <span className="text-accent font-mono text-xs">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <SortBtn label="Move up" onClick={() => move(index, -1)} disabled={index === 0}>
                      ↑
                    </SortBtn>
                    <SortBtn
                      label="Move down"
                      onClick={() => move(index, 1)}
                      disabled={index === ordered.length - 1}
                    >
                      ↓
                    </SortBtn>
                  </div>
                </td>
                <td className="px-4 py-4">
                  <p className="font-bold text-white">{row.name}</p>
                  <p className="text-surface-500 font-mono text-xs">/{row.slug}</p>
                </td>
                <td className="px-4 py-4">
                  <CategoryVisibilityButton row={row} />
                </td>
                <td className="px-4 py-4">
                  <CategoryHomeVisibilityButton row={row} />
                </td>
                <td className="px-4 py-4">
                  <div className="flex items-center gap-1">
                    <LinkButton href={ADMIN_ROUTES.category(row.id)} variant="ghost" size="sm">
                      {ADMIN_COPY.edit}
                    </LinkButton>
                    <ConfirmDialog
                      action={() => deleteCategory(deletePayload(row.id))}
                      title="Delete category?"
                      description="Child categories will become top-level. This cannot be undone."
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex justify-end">
        <AdminSubmitButton
          label="Save order"
          pendingLabel="Saving…"
          size="sm"
          variant="secondary"
        />
      </div>
      <AdminToast result={state} />
    </form>
  );
}

function SortBtn(props: {
  label: string;
  onClick: () => void;
  disabled: boolean;
  children: string;
}) {
  return (
    <button
      type="button"
      aria-label={props.label}
      onClick={props.onClick}
      disabled={props.disabled}
      className={cn(
        "border-surface-700 text-surface-300 hover:border-accent hover:text-accent transition-colors duration-[var(--duration-normal)] ease-[var(--ease-out-expo)]",
        "disabled:text-surface-600 flex h-7 w-7 items-center justify-center rounded border text-xs",
      )}
    >
      {props.children}
    </button>
  );
}

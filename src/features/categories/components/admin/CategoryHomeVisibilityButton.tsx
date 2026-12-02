"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";

import { Badge } from "@/components/ui/Badge";
import { toggleCategoryHome } from "@/features/categories/actions/toggle-category-home";
import type { AdminCategory } from "@/features/categories/types.admin";

export function CategoryHomeVisibilityButton({ row }: { row: AdminCategory }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function handleClick() {
    const formData = new FormData();
    formData.set("id", row.id);
    formData.set("showOnHome", row.showOnHome ? "false" : "true");
    startTransition(async () => {
      const result = await toggleCategoryHome(formData);
      if (result.ok) router.refresh();
    });
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={pending}
      className="text-left disabled:opacity-60"
    >
      <Badge tone={row.showOnHome ? "accent" : "neutral"}>
        {pending ? "Saving…" : row.showOnHome ? "Visible" : "Hidden"}
      </Badge>
    </button>
  );
}

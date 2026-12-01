"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";

import { Badge } from "@/components/ui/Badge";
import { toggleCategory } from "@/features/categories/actions/toggle-category";
import type { AdminCategory } from "@/features/categories/types.admin";

export function CategoryVisibilityButton({ row }: { row: AdminCategory }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function handleClick() {
    const fd = new FormData();
    fd.set("id", row.id);
    fd.set("isPublished", row.isPublished ? "false" : "true");
    startTransition(async () => {
      const result = await toggleCategory(fd);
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
      <Badge tone={row.isPublished ? "accent" : "neutral"}>
        {pending ? "Saving…" : row.isPublished ? "Visible" : "Hidden"}
      </Badge>
    </button>
  );
}

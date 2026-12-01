import { CategoryDetailSkeleton } from "@/features/categories/components/CategoryDetailSkeleton";

export default function Loading() {
  return (
    <div aria-busy="true" aria-live="polite" className="min-h-[60vh]">
      <CategoryDetailSkeleton />
    </div>
  );
}

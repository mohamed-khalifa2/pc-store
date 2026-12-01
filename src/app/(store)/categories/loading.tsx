import { CategoriesSkeleton } from "@/features/categories/components/CategoriesSkeleton";

export default function Loading() {
  return (
    <div aria-busy="true" aria-live="polite" className="min-h-[60vh]">
      <CategoriesSkeleton />
    </div>
  );
}

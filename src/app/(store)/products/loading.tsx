import { ProductsSkeleton } from "@/features/products/components/ProductsSkeleton";

export default function Loading() {
  return (
    <div aria-busy="true" aria-live="polite" className="min-h-[60vh]">
      <ProductsSkeleton />
    </div>
  );
}

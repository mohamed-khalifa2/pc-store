import { BundlesSkeleton } from "@/features/bundles/components/BundlesSkeleton";

export default function Loading() {
  return (
    <div aria-busy="true" aria-live="polite" className="min-h-[60vh]">
      <BundlesSkeleton />
    </div>
  );
}

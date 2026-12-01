import { HomeSkeleton } from "@/features/home/components/HomeSkeleton";

export default function StoreHomeLoading() {
  return (
    <div aria-busy="true" aria-live="polite" className="min-h-[80vh]">
      <HomeSkeleton />
    </div>
  );
}

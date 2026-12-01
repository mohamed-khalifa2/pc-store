import { AdminRouteSkeleton } from "@/features/admin/components/AdminRouteSkeleton";

export default function Loading() {
  return (
    <div aria-busy="true" aria-live="polite" className="min-h-[60vh]">
      <AdminRouteSkeleton variant="overview" />
    </div>
  );
}

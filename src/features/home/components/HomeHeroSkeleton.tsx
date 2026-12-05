import { Skeleton } from "@/components/ui/Skeleton";

export function HomeHeroSkeleton() {
  return (
    <div
      className="relative isolate flex min-h-[calc(100svh-var(--header-height))] flex-col overflow-hidden"
      aria-busy="true"
      aria-live="polite"
    >
      <div
        aria-hidden="true"
        className="from-black-950 via-black-900 to-black-950 pointer-events-none absolute inset-0 bg-gradient-to-br opacity-80"
      />
      <Skeleton className="absolute inset-0 rounded-none opacity-40" />
      <p className="sr-only">Loading featured build</p>
    </div>
  );
}

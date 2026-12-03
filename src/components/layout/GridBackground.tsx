import { cn } from "@/lib/utils/cn";

const GRID_LINES =
  "bg-[linear-gradient(to_right,rgb(255_255_255_/_0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255_/_0.035)_1px,transparent_1px)] bg-[size:40px_40px]";

const GRID_MASK =
  "[mask-image:radial-gradient(ellipse_at_top,black_40%,transparent_85%)] [-webkit-mask-image:radial-gradient(ellipse_at_top,black_40%,transparent_85%)]";

/**
 * Fixed decorative backdrop for the public site. The page body stays transparent
 * so this layer (and not an opaque body background) owns the base colour.
 */
export function GridBackground() {
  return (
    <div
      aria-hidden="true"
      className="bg-black-950 pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className={cn("absolute inset-0", GRID_LINES, GRID_MASK)} />
      <div className="absolute -top-40 -left-40 size-[42rem] bg-[radial-gradient(circle_at_center,var(--color-accent),transparent_70%)] opacity-[0.12]" />
      <div className="absolute -right-32 -bottom-40 size-[34rem] bg-[radial-gradient(circle_at_center,var(--color-accent),transparent_70%)] opacity-[0.06]" />
    </div>
  );
}

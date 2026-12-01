import { Spinner } from "@/components/ui/Spinner";
import { cn } from "@/lib/utils/cn";

type FullPageLoaderProps = {
  label?: string;
  className?: string;
};

export function FullPageLoader({ label = "Loading", className }: FullPageLoaderProps) {
  return (
    <div
      className={cn(
        "bg-black-950/70 fixed inset-0 z-[100] flex items-center justify-center backdrop-blur-sm",
        className,
      )}
      aria-busy="true"
      aria-live="polite"
    >
      <div className="flex flex-col items-center gap-3">
        <Spinner className="text-accent size-8" label={label} />
        <p className="text-surface-300 text-sm font-bold tracking-[0.12em] uppercase">{label}</p>
      </div>
    </div>
  );
}

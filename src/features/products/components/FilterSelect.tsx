import { cn } from "@/lib/utils/cn";

const SELECT_CLASS = [
  "bg-black-900/60 border-surface-700 text-surface-200 h-12 w-full appearance-none rounded-xl border px-4 pr-10 text-sm",
  "transition-[border-color,box-shadow,background-color,color] duration-[var(--duration-normal)] ease-[var(--ease-out-expo)]",
  "hover:border-surface-500 hover:bg-surface-900/80",
  "focus-visible:outline-none focus-visible:border-accent",
  "focus-visible:ring-offset-2",
].join(" ");

type FilterOption = {
  value: string;
  label: string;
};

type FilterSelectProps = {
  name: string;
  label: string;
  defaultValue: string;
  options: readonly FilterOption[];
  className?: string;
};

export function FilterSelect({ name, label, defaultValue, options, className }: FilterSelectProps) {
  return (
    <label
      htmlFor={name}
      className={cn(
        "text-surface-400 space-y-2 text-xs font-black tracking-[0.12em] uppercase",
        className,
      )}
    >
      <span>{label}</span>
      <span className="relative block">
        <select id={name} name={name} defaultValue={defaultValue} className={SELECT_CLASS}>
          {options.map((option) => (
            <option key={option.value} value={option.value} className="bg-surface-900 text-white">
              {option.label}
            </option>
          ))}
        </select>
        <span
          aria-hidden="true"
          className="text-surface-400 pointer-events-none absolute top-1/2 right-4 -translate-y-1/2"
        >
          <svg viewBox="0 0 20 20" className="size-4 fill-none stroke-current stroke-[1.8]">
            <path d="M5 7.5 10 12.5 15 7.5" />
          </svg>
        </span>
      </span>
    </label>
  );
}

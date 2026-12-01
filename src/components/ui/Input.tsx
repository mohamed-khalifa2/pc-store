import type { ComponentPropsWithRef } from "react";

import { cn } from "@/lib/utils/cn";

const INPUT_CLASS_NAME = [
  "bg-black-900/60 border-surface-700 h-12 w-full rounded-xl border px-4 text-sm text-white",
  "placeholder:text-surface-500",
  "transition-[border-color,box-shadow,background-color,color] duration-[var(--duration-normal)] ease-[var(--ease-out-expo)]",
  "hover:border-surface-500 hover:bg-surface-900/80",
  "focus-visible:outline-none focus-visible:border-accent",
  "focus-visible:ring-offset-2",
  "aria-[invalid=true]:border-danger disabled:opacity-50",
].join(" ");

export function Input({ className, ...props }: ComponentPropsWithRef<"input">) {
  return <input className={cn(INPUT_CLASS_NAME, className)} {...props} />;
}

"use client";

import { useRouter } from "next/navigation";
import { useId, useState, type FormEvent } from "react";

import { SearchIcon } from "@/components/ui/icons/SearchIcon";
import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils/cn";

type HeaderSearchProps = {
  className?: string;
  onSubmit?: () => void;
};

export function HeaderSearch({ className, onSubmit }: HeaderSearchProps) {
  const id = useId();
  const router = useRouter();
  const [value, setValue] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const q = value.trim();
    router.push(q ? `${ROUTES.search}?q=${encodeURIComponent(q)}` : ROUTES.search);
    onSubmit?.();
  }

  return (
    <form
      role="search"
      action={ROUTES.search}
      onSubmit={handleSubmit}
      className={cn("relative", className)}
    >
      <label htmlFor={id} className="sr-only">
        Search products and bundles
      </label>
      <SearchIcon className="text-surface-400 pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2" />
      <input
        id={id}
        type="search"
        name="q"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Search products & bundles"
        className="bg-black-900/60 border-surface-700 placeholder:text-surface-500 hover:border-surface-500 hover:bg-surface-900/80 focus-visible:border-accent h-11 w-full rounded-full border pr-4 pl-11 text-sm text-white transition-[border-color,box-shadow,background-color,color] duration-[var(--duration-normal)] ease-[var(--ease-out-expo)] focus-visible:outline-none"
      />
    </form>
  );
}

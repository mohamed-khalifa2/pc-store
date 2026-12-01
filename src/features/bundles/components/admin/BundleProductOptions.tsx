"use client";

import { useMemo, useState } from "react";

import { Input } from "@/components/ui/Input";
import { BUNDLE_COPY } from "@/features/bundles/config/copy";
import type { AdminProductOption } from "@/features/products/types.admin";
import { formatEgp } from "@/lib/format/currency";
import { cn } from "@/lib/utils/cn";

type BundleProductOptionsProps = {
  options: AdminProductOption[];
  selected: ReadonlySet<string>;
  onToggle: (slug: string) => void;
};

export function BundleProductOptions({ options, selected, onToggle }: BundleProductOptionsProps) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return options;

    return options.filter((option) =>
      [option.name, option.sku, option.slug].some((value) => value.toLowerCase().includes(term)),
    );
  }, [options, query]);

  return (
    <div className="space-y-3">
      <Input
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder={BUNDLE_COPY.pickerSearchPlaceholder}
        aria-label={BUNDLE_COPY.pickerSearchLabel}
      />

      {options.length === 0 ? (
        <p className="text-surface-500 text-sm">{BUNDLE_COPY.pickerNoOptions}</p>
      ) : filtered.length === 0 ? (
        <p className="text-surface-500 text-sm">{BUNDLE_COPY.pickerNoMatches}</p>
      ) : (
        <ul className="border-surface-800 max-h-72 space-y-1 overflow-y-auto rounded-md border p-2">
          {filtered.map((option) => {
            const isSelected = selected.has(option.slug);

            return (
              <li key={option.id}>
                <button
                  type="button"
                  onClick={() => onToggle(option.slug)}
                  aria-pressed={isSelected}
                  className="hover:border-surface-700 hover:bg-surface-900 flex w-full items-center gap-3 rounded-md border border-transparent px-3 py-2 text-left transition-colors focus-visible:outline-none"
                >
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-bold text-white">
                      {option.name}
                    </span>
                    <span className="text-surface-500 block truncate text-xs">
                      {option.sku} · {formatEgp(option.priceEgp)} · {option.stock} in stock
                    </span>
                  </span>
                  <span
                    className={cn(
                      "shrink-0 rounded-full border px-3 py-1 text-[10px] font-black tracking-[0.16em] uppercase",
                      isSelected
                        ? "border-accent-strong bg-accent/10 text-accent"
                        : "border-surface-700 text-surface-400",
                    )}
                  >
                    {isSelected ? BUNDLE_COPY.pickerAdded : BUNDLE_COPY.pickerAdd}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

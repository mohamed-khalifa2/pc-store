"use client";

import { CloseIcon } from "@/components/ui/icons/CloseIcon";
import { BUNDLE_COPY } from "@/features/bundles/config/copy";

export type SelectedBundleProduct = {
  slug: string;
  name: string;
};

type BundleSelectedProductsProps = {
  items: SelectedBundleProduct[];
  onRemove: (slug: string) => void;
};

export function BundleSelectedProducts({ items, onRemove }: BundleSelectedProductsProps) {
  if (items.length === 0) {
    return <p className="text-surface-500 text-sm">{BUNDLE_COPY.pickerEmpty}</p>;
  }

  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item.slug}>
          <span className="border-surface-700 bg-surface-900 inline-flex items-center gap-2 rounded-full border py-1 pr-1 pl-3 text-sm text-white">
            <span className="max-w-56 truncate">{item.name}</span>
            <button
              type="button"
              onClick={() => onRemove(item.slug)}
              aria-label={`${BUNDLE_COPY.pickerRemove} ${item.name}`}
              className="text-surface-400 hover:bg-surface-800 hover:text-accent grid size-6 place-items-center rounded-full transition-colors duration-[var(--duration-normal)] ease-[var(--ease-out-expo)] focus-visible:outline-none"
            >
              <CloseIcon className="size-3.5" />
            </button>
          </span>
        </li>
      ))}
    </ul>
  );
}

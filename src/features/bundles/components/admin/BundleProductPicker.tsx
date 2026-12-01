"use client";

import { useMemo, useState } from "react";

import { FormField } from "@/features/admin/components/FormField";
import { BundleProductOptions } from "@/features/bundles/components/admin/BundleProductOptions";
import {
  BundleSelectedProducts,
  type SelectedBundleProduct,
} from "@/features/bundles/components/admin/BundleSelectedProducts";
import { QuickProductForm } from "@/features/bundles/components/admin/QuickProductForm";
import { BUNDLE_COPY } from "@/features/bundles/config/copy";
import type { AdminProductOption } from "@/features/products/types.admin";

type BundleProductPickerProps = {
  options: AdminProductOption[];
  defaultSelected: readonly string[];
  error?: string;
};

export function BundleProductPicker({ options, defaultSelected, error }: BundleProductPickerProps) {
  const [available, setAvailable] = useState(options);
  const [selected, setSelected] = useState<string[]>([...defaultSelected]);

  const selectedSet = useMemo(() => new Set(selected), [selected]);

  const selectedItems = useMemo<SelectedBundleProduct[]>(() => {
    const bySlug = new Map(available.map((option) => [option.slug, option.name]));
    return selected.map((slug) => ({ slug, name: bySlug.get(slug) ?? slug }));
  }, [available, selected]);

  const toggle = (slug: string) => {
    setSelected((current) =>
      current.includes(slug) ? current.filter((item) => item !== slug) : [...current, slug],
    );
  };

  const handleCreated = (option: AdminProductOption) => {
    setAvailable((current) =>
      current.some((item) => item.id === option.id) ? current : [...current, option],
    );
    setSelected((current) => (current.includes(option.slug) ? current : [...current, option.slug]));
  };

  return (
    <div className="space-y-4">
      <input type="hidden" name="productSlugs" value={selected.join(",")} />
      <FormField label={BUNDLE_COPY.pickerLabel} hint={BUNDLE_COPY.pickerHint} error={error}>
        <div className="space-y-4">
          <BundleSelectedProducts items={selectedItems} onRemove={toggle} />
          <BundleProductOptions options={available} selected={selectedSet} onToggle={toggle} />
        </div>
      </FormField>
      <QuickProductForm onCreated={handleCreated} />
    </div>
  );
}

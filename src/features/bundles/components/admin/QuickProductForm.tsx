"use client";

import { useState, useTransition, type ChangeEvent } from "react";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { FormField } from "@/features/admin/components/FormField";
import type { AdminFieldErrors } from "@/features/admin/lib/action-result";
import { BUNDLE_COPY } from "@/features/bundles/config/copy";
import { createQuickProduct } from "@/features/products/actions/create-quick-product";
import {
  QUICK_PRODUCT_FIELDS,
  type QuickProductField,
} from "@/features/products/schemas/quick-product";
import type { AdminProductOption } from "@/features/products/types.admin";

const EMPTY_VALUES: Record<QuickProductField, string> = {
  [QUICK_PRODUCT_FIELDS.name]: "",
  [QUICK_PRODUCT_FIELDS.priceEgp]: "",
  [QUICK_PRODUCT_FIELDS.stock]: "",
  [QUICK_PRODUCT_FIELDS.sku]: "",
};

type QuickProductFormProps = {
  onCreated: (option: AdminProductOption) => void;
};

export function QuickProductForm({ onCreated }: QuickProductFormProps) {
  const [open, setOpen] = useState(false);
  const [values, setValues] = useState(EMPTY_VALUES);
  const [fieldErrors, setFieldErrors] = useState<AdminFieldErrors>({});
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [pending, startTransition] = useTransition();

  const update = (field: QuickProductField) => (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setValues((current) => ({ ...current, [field]: value }));
  };

  const submit = () => {
    const formData = new FormData();
    for (const field of Object.values(QUICK_PRODUCT_FIELDS)) {
      formData.set(field, values[field]);
    }

    startTransition(async () => {
      const result = await createQuickProduct(formData);
      if (!result.ok || !result.data) {
        setFieldErrors(result.fieldErrors);
        setError(result.error ?? BUNDLE_COPY.quickError);
        setSaved(false);
        return;
      }

      setValues(EMPTY_VALUES);
      setFieldErrors({});
      setError(null);
      setSaved(true);
      onCreated(result.data);
    });
  };

  if (!open) {
    return (
      <Button type="button" variant="secondary" size="sm" onClick={() => setOpen(true)}>
        {BUNDLE_COPY.pickerCreate}
      </Button>
    );
  }

  return (
    <div className="border-surface-800 space-y-4 rounded-md border p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-black text-white">{BUNDLE_COPY.pickerCreate}</p>
        <Button type="button" variant="ghost" size="sm" onClick={() => setOpen(false)}>
          Close
        </Button>
      </div>
      <p className="text-surface-500 text-xs">{BUNDLE_COPY.pickerCreateHint}</p>
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField
          label={BUNDLE_COPY.quickName}
          htmlFor="quick-product-name"
          error={fieldErrors[QUICK_PRODUCT_FIELDS.name]?.[0]}
        >
          <Input
            id="quick-product-name"
            value={values[QUICK_PRODUCT_FIELDS.name]}
            onChange={update(QUICK_PRODUCT_FIELDS.name)}
          />
        </FormField>
        <FormField
          label={BUNDLE_COPY.quickPrice}
          htmlFor="quick-product-price"
          error={fieldErrors[QUICK_PRODUCT_FIELDS.priceEgp]?.[0]}
        >
          <Input
            id="quick-product-price"
            type="number"
            min={0}
            step="0.01"
            value={values[QUICK_PRODUCT_FIELDS.priceEgp]}
            onChange={update(QUICK_PRODUCT_FIELDS.priceEgp)}
          />
        </FormField>
        <FormField
          label={BUNDLE_COPY.quickStock}
          htmlFor="quick-product-stock"
          error={fieldErrors[QUICK_PRODUCT_FIELDS.stock]?.[0]}
        >
          <Input
            id="quick-product-stock"
            type="number"
            min={0}
            step={1}
            value={values[QUICK_PRODUCT_FIELDS.stock]}
            onChange={update(QUICK_PRODUCT_FIELDS.stock)}
          />
        </FormField>
        <FormField
          label={BUNDLE_COPY.quickSku}
          htmlFor="quick-product-sku"
          error={fieldErrors[QUICK_PRODUCT_FIELDS.sku]?.[0]}
        >
          <Input
            id="quick-product-sku"
            value={values[QUICK_PRODUCT_FIELDS.sku]}
            onChange={update(QUICK_PRODUCT_FIELDS.sku)}
          />
        </FormField>
      </div>
      {error && Object.keys(fieldErrors).length === 0 ? (
        <p className="text-danger text-xs font-semibold" role="alert">
          {error}
        </p>
      ) : null}
      {saved ? (
        <p className="text-accent text-xs font-semibold" role="status">
          {BUNDLE_COPY.quickSuccess}
        </p>
      ) : null}
      <Button type="button" size="sm" onClick={submit} disabled={pending}>
        {pending ? BUNDLE_COPY.quickSubmitting : BUNDLE_COPY.quickSubmit}
      </Button>
    </div>
  );
}

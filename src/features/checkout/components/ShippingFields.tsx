"use client";

import { CHECKOUT_COPY } from "@/features/checkout/config/copy";
import { EGYPT_GOVERNORATES } from "@/features/checkout/config/governorates";
import { CheckoutField } from "@/features/checkout/components/CheckoutField";
import type { CheckoutFieldErrors } from "@/features/checkout/lib/field-errors";
import type { CheckoutValues } from "@/features/checkout/lib/checkout-state";
import { CHECKOUT_FIELDS } from "@/lib/constants";

type ShippingFieldsProps = {
  fieldErrors: CheckoutFieldErrors;
  values?: CheckoutValues;
};

export function ShippingFields({ fieldErrors, values }: ShippingFieldsProps) {
  return (
    <fieldset className="border-surface-800 bg-surface-900/40 rounded-card border p-6 sm:p-8">
      <legend className="text-accent px-2 text-xs font-black tracking-[0.35em] uppercase">
        {CHECKOUT_COPY.fieldsLegend}
      </legend>
      <div className="grid gap-5 sm:grid-cols-2">
        <CheckoutField
          id={CHECKOUT_FIELDS.fullName}
          name={CHECKOUT_FIELDS.fullName}
          label={CHECKOUT_COPY.fullNameLabel}
          autoComplete="name"
          defaultValue={values?.[CHECKOUT_FIELDS.fullName]}
          errors={fieldErrors[CHECKOUT_FIELDS.fullName]}
        />
        <CheckoutField
          id={CHECKOUT_FIELDS.phone}
          name={CHECKOUT_FIELDS.phone}
          label={CHECKOUT_COPY.phoneLabel}
          type="tel"
          autoComplete="tel"
          placeholder={CHECKOUT_COPY.phonePlaceholder}
          defaultValue={values?.[CHECKOUT_FIELDS.phone]}
          errors={fieldErrors[CHECKOUT_FIELDS.phone]}
        />
        <div className="sm:col-span-2">
          <CheckoutField
            id={CHECKOUT_FIELDS.email}
            name={CHECKOUT_FIELDS.email}
            label={CHECKOUT_COPY.emailLabel}
            type="email"
            autoComplete="email"
            defaultValue={values?.[CHECKOUT_FIELDS.email]}
            errors={fieldErrors[CHECKOUT_FIELDS.email]}
          />
        </div>
        <CheckoutField
          id={CHECKOUT_FIELDS.governorate}
          name={CHECKOUT_FIELDS.governorate}
          label={CHECKOUT_COPY.governorateLabel}
          options={EGYPT_GOVERNORATES}
          placeholder={CHECKOUT_COPY.governoratePlaceholder}
          defaultValue={values?.[CHECKOUT_FIELDS.governorate]}
          errors={fieldErrors[CHECKOUT_FIELDS.governorate]}
        />
        <CheckoutField
          id={CHECKOUT_FIELDS.city}
          name={CHECKOUT_FIELDS.city}
          label={CHECKOUT_COPY.cityLabel}
          autoComplete="address-level2"
          defaultValue={values?.[CHECKOUT_FIELDS.city]}
          errors={fieldErrors[CHECKOUT_FIELDS.city]}
        />
        <div className="sm:col-span-2">
          <CheckoutField
            id={CHECKOUT_FIELDS.address}
            name={CHECKOUT_FIELDS.address}
            label={CHECKOUT_COPY.addressLabel}
            autoComplete="street-address"
            defaultValue={values?.[CHECKOUT_FIELDS.address]}
            errors={fieldErrors[CHECKOUT_FIELDS.address]}
          />
        </div>
        <div className="sm:col-span-2">
          <CheckoutField
            id={CHECKOUT_FIELDS.notes}
            name={CHECKOUT_FIELDS.notes}
            label={CHECKOUT_COPY.notesLabel}
            required={false}
            defaultValue={values?.[CHECKOUT_FIELDS.notes]}
            errors={fieldErrors[CHECKOUT_FIELDS.notes]}
          />
        </div>
      </div>
    </fieldset>
  );
}

"use client";

import { CHECKOUT_COPY } from "@/features/checkout/config/copy";
import { PAYMENT_OPTIONS } from "@/features/checkout/config/payment-options";
import { CHECKOUT_FIELDS, PAYMENT_PROVIDERS } from "@/lib/constants";

type PaymentOptionsProps = {
  error?: string;
  selected?: string;
  paymobAvailable: boolean;
};

export function PaymentOptions({ error, selected, paymobAvailable }: PaymentOptionsProps) {
  return (
    <fieldset className="border-surface-800 bg-surface-900/40 rounded-card border p-6 sm:p-8">
      <legend className="text-accent px-2 text-xs font-black tracking-[0.35em] uppercase">
        {CHECKOUT_COPY.paymentLegend}
      </legend>
      <div className="space-y-4">
        {PAYMENT_OPTIONS.map((option, index) => {
          const available =
            option.id === PAYMENT_PROVIDERS.paymob ? paymobAvailable : option.available;

          return (
            <label
              key={option.id}
              htmlFor={option.id}
              className={`border-surface-700 bg-surface-900 flex items-start gap-4 rounded-md border p-4 ${
                available
                  ? "hover:border-accent cursor-pointer transition-colors duration-[var(--duration-normal)] ease-[var(--ease-out-expo)]"
                  : "cursor-not-allowed opacity-50"
              }`}
            >
              <input
                id={option.id}
                type="radio"
                name={CHECKOUT_FIELDS.paymentProvider}
                value={option.id}
                defaultChecked={selected ? option.id === selected : index === 0}
                disabled={!available}
                className="accent-accent mt-1"
              />
              <span className="space-y-1">
                <span className="block text-sm font-bold text-white">{option.label}</span>
                <span className="text-surface-400 block text-xs">{option.description}</span>
              </span>
            </label>
          );
        })}
        {error ? (
          <p className="text-danger text-xs font-semibold" role="alert">
            {error}
          </p>
        ) : null}
      </div>
    </fieldset>
  );
}

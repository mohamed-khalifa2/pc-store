"use client";

import { useActionState } from "react";

import { Input } from "@/components/ui/Input";
import { SubmitButton } from "@/features/auth/components/SubmitButton";
import { lookupOrder, type OrderLookupState } from "@/features/orders/actions/lookup-order";
import { ORDER_COPY } from "@/features/orders/config/copy";
import { ORDER_LOOKUP_FIELDS } from "@/features/orders/schemas/order-lookup";

const initialState: OrderLookupState = { status: "idle", message: null, fieldErrors: {} };

type LookupFieldProps = {
  id: string;
  name: string;
  label: string;
  type?: "text" | "email";
  autoComplete?: string;
  placeholder?: string;
  errors?: string[];
};

function LookupField({
  id,
  name,
  label,
  type = "text",
  autoComplete,
  placeholder,
  errors,
}: LookupFieldProps) {
  const error = errors?.[0];

  return (
    <div className="space-y-2">
      <label
        htmlFor={id}
        className="text-surface-200 block text-xs font-bold tracking-widest uppercase"
      >
        {label}
      </label>
      <Input
        id={id}
        name={name}
        type={type}
        autoComplete={autoComplete}
        placeholder={placeholder}
        required
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
      />
      {error ? (
        <p id={`${id}-error`} className="text-danger text-xs font-semibold">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function OrderLookupForm() {
  const [state, formAction] = useActionState(lookupOrder, initialState);

  return (
    <form
      action={formAction}
      className="border-surface-800 bg-surface-900/40 rounded-card space-y-5 border p-6 sm:p-8"
    >
      {state.message ? (
        <p
          className="border-danger bg-danger/10 text-danger rounded-md border p-3 text-sm font-semibold"
          role="alert"
        >
          {state.message}
        </p>
      ) : null}
      <LookupField
        id={ORDER_LOOKUP_FIELDS.orderNumber}
        name={ORDER_LOOKUP_FIELDS.orderNumber}
        label={ORDER_COPY.orderNumberLabel}
        placeholder={ORDER_COPY.orderNumberPlaceholder}
        errors={state.fieldErrors[ORDER_LOOKUP_FIELDS.orderNumber]}
      />
      <LookupField
        id={ORDER_LOOKUP_FIELDS.email}
        name={ORDER_LOOKUP_FIELDS.email}
        label={ORDER_COPY.emailLabel}
        type="email"
        autoComplete="email"
        errors={state.fieldErrors[ORDER_LOOKUP_FIELDS.email]}
      />
      <SubmitButton label={ORDER_COPY.lookupSubmit} pendingLabel={ORDER_COPY.lookupPending} />
    </form>
  );
}

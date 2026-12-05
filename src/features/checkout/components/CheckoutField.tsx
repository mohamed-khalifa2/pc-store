"use client";

import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";

type CheckoutFieldProps = {
  id: string;
  name: string;
  label: string;
  type?: "text" | "tel" | "email";
  autoComplete?: string;
  options?: readonly string[];
  placeholder?: string;
  required?: boolean;
  defaultValue?: string;
  errors?: string[];
};

export function CheckoutField({
  id,
  name,
  label,
  type = "text",
  autoComplete,
  options,
  placeholder,
  required = true,
  defaultValue,
  errors,
}: CheckoutFieldProps) {
  const error = errors?.[0];

  return (
    <div className="space-y-2">
      <label
        htmlFor={id}
        className="text-surface-200 block text-xs font-bold tracking-widest uppercase"
      >
        {label}
      </label>
      {options ? (
        <Select
          id={id}
          name={name}
          required={required}
          defaultValue={defaultValue ?? ""}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </Select>
      ) : (
        <Input
          id={id}
          name={name}
          type={type}
          autoComplete={autoComplete}
          placeholder={placeholder}
          required={required}
          defaultValue={defaultValue}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
        />
      )}
      {error ? (
        <p id={`${id}-error`} className="text-danger text-xs font-semibold">
          {error}
        </p>
      ) : null}
    </div>
  );
}

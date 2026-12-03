import type { ReactNode } from "react";

type AuthCheckboxProps = {
  id: string;
  name: string;
  children: ReactNode;
  errors?: string[];
};

export function AuthCheckbox({ id, name, children, errors }: AuthCheckboxProps) {
  const error = errors?.[0];

  return (
    <div className="space-y-2">
      <div className="flex items-start gap-3">
        <input
          id={id}
          name={name}
          type="checkbox"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className="accent-accent border-surface-700 bg-black-900 focus-visible:ring-accent focus-visible:ring-offset-black-950 mt-0.5 size-4 shrink-0 rounded border focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
          required
        />
        <label htmlFor={id} className="text-surface-300 text-sm leading-relaxed">
          {children}
        </label>
      </div>
      {error ? (
        <p id={`${id}-error`} className="text-danger text-xs font-semibold">
          {error}
        </p>
      ) : null}
    </div>
  );
}

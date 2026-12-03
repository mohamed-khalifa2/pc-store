"use client";

import { useState } from "react";

import { Input } from "@/components/ui/Input";
import { EyeIcon } from "@/components/ui/icons/EyeIcon";
import { EyeOffIcon } from "@/components/ui/icons/EyeOffIcon";
import { AUTH_COPY } from "@/features/auth/lib/copy";
import { cn } from "@/lib/utils/cn";

type AuthFieldProps = {
  id: string;
  name: string;
  label: string;
  type: "text" | "email" | "password";
  autoComplete: string;
  errors?: string[];
  minLength?: number;
  defaultValue?: string;
};

export function AuthField({
  id,
  name,
  label,
  type,
  autoComplete,
  errors,
  minLength,
  defaultValue,
}: AuthFieldProps) {
  const error = errors?.[0];
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === "password";
  const resolvedType = isPassword && showPassword ? "text" : type;

  return (
    <div className="space-y-2">
      <label
        htmlFor={id}
        className="text-surface-200 block text-xs font-bold tracking-widest uppercase"
      >
        {label}
      </label>
      <div className="relative">
        <Input
          id={id}
          name={name}
          type={resolvedType}
          autoComplete={autoComplete}
          minLength={minLength}
          defaultValue={defaultValue}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className={cn(isPassword && "pr-12")}
          required
        />
        {isPassword ? (
          <button
            type="button"
            onClick={() => setShowPassword((current) => !current)}
            aria-label={showPassword ? AUTH_COPY.hidePassword : AUTH_COPY.showPassword}
            aria-pressed={showPassword}
            className="text-surface-400 hover:text-accent focus-visible:ring-accent focus-visible:ring-offset-black-950 absolute inset-y-0 right-0 grid w-12 place-items-center rounded-r-xl transition-colors duration-[var(--duration-normal)] ease-[var(--ease-out-expo)] focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
          >
            {showPassword ? (
              <EyeOffIcon className="size-[1.15rem]" />
            ) : (
              <EyeIcon className="size-[1.15rem]" />
            )}
          </button>
        ) : null}
      </div>
      {error ? (
        <p id={`${id}-error`} className="text-danger text-xs font-semibold">
          {error}
        </p>
      ) : null}
    </div>
  );
}

import type { ComponentPropsWithRef, ReactNode } from "react";

import { Spinner } from "@/components/ui/Spinner";
import {
  buttonClassName,
  type ButtonSize,
  type ButtonVariant,
} from "@/components/ui/button-styles";
import { cn } from "@/lib/utils/cn";

type LoadingButtonProps = ComponentPropsWithRef<"button"> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  loadingText?: ReactNode;
};

export function LoadingButton({
  className,
  variant = "primary",
  size = "md",
  type = "button",
  loading = false,
  loadingText,
  disabled,
  children,
  ...props
}: LoadingButtonProps) {
  const isDisabled = disabled || loading;

  return (
    <button
      type={type}
      className={cn(buttonClassName(variant, size, className), "relative")}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      {...props}
    >
      <span className={cn("inline-flex items-center justify-center gap-2", loading && "invisible")}>
        {children}
      </span>
      {loading ? (
        <span className="absolute inset-0 inline-flex items-center justify-center gap-2">
          <Spinner className="size-[1em]" />
          {loadingText ? <span>{loadingText}</span> : null}
        </span>
      ) : null}
    </button>
  );
}

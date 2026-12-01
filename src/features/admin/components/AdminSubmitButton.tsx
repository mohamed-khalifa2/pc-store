"use client";

import { useFormStatus } from "react-dom";

import { LoadingButton } from "@/components/ui/LoadingButton";
import type { ButtonSize, ButtonVariant } from "@/components/ui/button-styles";

type AdminSubmitButtonProps = {
  label: string;
  pendingLabel: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
};

export function AdminSubmitButton({
  label,
  pendingLabel,
  variant = "primary",
  size = "md",
  className,
}: AdminSubmitButtonProps) {
  const { pending } = useFormStatus();

  return (
    <LoadingButton
      type="submit"
      variant={variant}
      size={size}
      className={className}
      loading={pending}
      loadingText={pendingLabel}
    >
      {label}
    </LoadingButton>
  );
}

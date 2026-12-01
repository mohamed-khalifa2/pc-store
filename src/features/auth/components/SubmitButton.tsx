"use client";

import { useFormStatus } from "react-dom";

import { LoadingButton } from "@/components/ui/LoadingButton";

type SubmitButtonProps = {
  label: string;
  pendingLabel: string;
};

export function SubmitButton({ label, pendingLabel }: SubmitButtonProps) {
  const { pending } = useFormStatus();

  return (
    <LoadingButton
      type="submit"
      size="lg"
      className="w-full"
      loading={pending}
      loadingText={pendingLabel}
    >
      {label}
    </LoadingButton>
  );
}

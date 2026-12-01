"use client";

import { useFormStatus } from "react-dom";

import { LoadingButton } from "@/components/ui/LoadingButton";
import { logoutAction } from "@/features/auth/actions/logout";
import { AUTH_COPY } from "@/features/auth/lib/copy";

function LogoutSubmit() {
  const { pending } = useFormStatus();
  return (
    <LoadingButton
      type="submit"
      variant="ghost"
      size="sm"
      loading={pending}
      loadingText={AUTH_COPY.logoutLabel}
    >
      {AUTH_COPY.logoutLabel}
    </LoadingButton>
  );
}

export function LogoutButton() {
  return (
    <form action={logoutAction}>
      <LogoutSubmit />
    </form>
  );
}

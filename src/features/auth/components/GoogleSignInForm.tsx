"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";

import { LoadingButton } from "@/components/ui/LoadingButton";
import { GoogleIcon } from "@/components/ui/icons/GoogleIcon";
import { googleLoginAction } from "@/features/auth/actions/google";
import { AuthFormMessage } from "@/features/auth/components/AuthFormMessage";
import { initialAuthState } from "@/features/auth/lib/auth-state";
import { AUTH_COPY } from "@/features/auth/lib/copy";
import { NEXT_PARAM } from "@/lib/constants";

function GoogleSubmitButton() {
  const { pending } = useFormStatus();

  return (
    <LoadingButton
      type="submit"
      variant="secondary"
      size="lg"
      className="w-full"
      loading={pending}
      loadingText={AUTH_COPY.googlePending}
    >
      <GoogleIcon />
      {AUTH_COPY.googleLogin}
    </LoadingButton>
  );
}

export function GoogleSignInForm({ next }: { next?: string | null }) {
  const [state, formAction] = useActionState(googleLoginAction, initialAuthState);

  return (
    <form action={formAction} className="space-y-4">
      {next ? <input type="hidden" name={NEXT_PARAM} value={next} /> : null}
      <GoogleSubmitButton />
      <AuthFormMessage state={state} />
    </form>
  );
}

"use client";

import { useActionState } from "react";

import { adminLoginAction } from "@/features/auth/actions/admin-login";
import { AuthField } from "@/features/auth/components/AuthField";
import { AuthFormMessage } from "@/features/auth/components/AuthFormMessage";
import { SubmitButton } from "@/features/auth/components/SubmitButton";
import { initialAuthState } from "@/features/auth/lib/auth-state";
import { AUTH_COPY } from "@/features/auth/lib/copy";

export function AdminLoginForm() {
  const [state, formAction] = useActionState(adminLoginAction, initialAuthState);

  return (
    <form action={formAction} className="space-y-5">
      <AuthFormMessage state={state} />
      <AuthField
        id="admin-email"
        name="email"
        label={AUTH_COPY.emailLabel}
        type="email"
        autoComplete="username"
        errors={state.fieldErrors.email}
      />
      <AuthField
        id="admin-password"
        name="password"
        label={AUTH_COPY.passwordLabel}
        type="password"
        autoComplete="current-password"
        errors={state.fieldErrors.password}
      />
      <SubmitButton label={AUTH_COPY.loginSubmit} pendingLabel={AUTH_COPY.loginPending} />
    </form>
  );
}

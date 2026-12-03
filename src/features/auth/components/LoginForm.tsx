"use client";

import Link from "next/link";
import { useActionState } from "react";

import { loginAction } from "@/features/auth/actions/login";
import { AuthDivider } from "@/features/auth/components/AuthDivider";
import { AuthField } from "@/features/auth/components/AuthField";
import { AuthFormMessage } from "@/features/auth/components/AuthFormMessage";
import { GoogleSignInForm } from "@/features/auth/components/GoogleSignInForm";
import { SubmitButton } from "@/features/auth/components/SubmitButton";
import { initialAuthState } from "@/features/auth/lib/auth-state";
import { AUTH_COPY } from "@/features/auth/lib/copy";
import { AUTH_MESSAGES } from "@/features/auth/lib/messages";
import { NEXT_PARAM, ROUTES } from "@/lib/constants";

type LoginFormProps = {
  next: string | null;
  oauthFailed?: boolean;
};

export function LoginForm({ next, oauthFailed = false }: LoginFormProps) {
  const [state, formAction] = useActionState(loginAction, initialAuthState);

  return (
    <div className="space-y-6">
      {oauthFailed ? (
        <AuthFormMessage
          state={{ status: "error", message: AUTH_MESSAGES.oauthFailed, fieldErrors: {} }}
        />
      ) : null}

      <GoogleSignInForm next={next} />
      <AuthDivider />

      <form action={formAction} className="space-y-5">
        {next ? <input type="hidden" name={NEXT_PARAM} value={next} /> : null}
        <AuthFormMessage state={state} />
        <AuthField
          id="login-email"
          name="email"
          label={AUTH_COPY.emailLabel}
          type="email"
          autoComplete="email"
          errors={state.fieldErrors.email}
        />
        <AuthField
          id="login-password"
          name="password"
          label={AUTH_COPY.passwordLabel}
          type="password"
          autoComplete="current-password"
          errors={state.fieldErrors.password}
        />
        <SubmitButton label={AUTH_COPY.loginSubmit} pendingLabel={AUTH_COPY.loginPending} />
      </form>

      <p className="text-surface-400 text-center text-sm">
        {AUTH_COPY.noAccount}{" "}
        <Link href={ROUTES.signup} className="text-accent font-bold hover:underline">
          {AUTH_COPY.noAccountLink}
        </Link>
      </p>
    </div>
  );
}

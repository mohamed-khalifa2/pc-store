"use client";

import { useActionState, useEffect, useRef } from "react";

import { ACCOUNT_COPY } from "@/features/account/config/copy";
import { updatePasswordAction } from "@/features/account/actions/update-password";
import { AccountCard } from "@/features/account/components/AccountCard";
import { AccountFormMessage } from "@/features/account/components/AccountFormMessage";
import { initialAccountState } from "@/features/account/lib/state";
import { AuthField } from "@/features/auth/components/AuthField";
import { SubmitButton } from "@/features/auth/components/SubmitButton";

export function PasswordForm() {
  const [state, formAction] = useActionState(updatePasswordAction, initialAccountState);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.status === "success") {
      formRef.current?.reset();
    }
  }, [state.status]);

  return (
    <AccountCard title={ACCOUNT_COPY.passwordTitle} description={ACCOUNT_COPY.passwordDescription}>
      <form ref={formRef} action={formAction} className="space-y-5">
        <AccountFormMessage state={state} />
        <AuthField
          id="account-new-password"
          name="password"
          label={ACCOUNT_COPY.newPasswordLabel}
          type="password"
          autoComplete="new-password"
          errors={state.fieldErrors.password}
        />
        <AuthField
          id="account-confirm-password"
          name="confirmPassword"
          label={ACCOUNT_COPY.confirmPasswordLabel}
          type="password"
          autoComplete="new-password"
          errors={state.fieldErrors.confirmPassword}
        />
        <SubmitButton
          label={ACCOUNT_COPY.updatePassword}
          pendingLabel={ACCOUNT_COPY.updatingPassword}
        />
      </form>
    </AccountCard>
  );
}

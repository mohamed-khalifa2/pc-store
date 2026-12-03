"use client";

import { useActionState } from "react";

import { Input } from "@/components/ui/Input";
import { ACCOUNT_COPY } from "@/features/account/config/copy";
import { updateNameAction } from "@/features/account/actions/update-name";
import { AccountCard } from "@/features/account/components/AccountCard";
import { AccountFormMessage } from "@/features/account/components/AccountFormMessage";
import { initialAccountState } from "@/features/account/lib/state";
import { AuthField } from "@/features/auth/components/AuthField";
import { SubmitButton } from "@/features/auth/components/SubmitButton";

type NameFormProps = {
  fullName: string;
  email: string;
};

export function NameForm({ fullName, email }: NameFormProps) {
  const [state, formAction] = useActionState(updateNameAction, initialAccountState);

  return (
    <AccountCard title={ACCOUNT_COPY.nameTitle} description={ACCOUNT_COPY.nameDescription}>
      <form action={formAction} className="space-y-5">
        <AccountFormMessage state={state} />
        <AuthField
          id="account-full-name"
          name="fullName"
          label={ACCOUNT_COPY.nameLabel}
          type="text"
          autoComplete="name"
          errors={state.fieldErrors.fullName}
          defaultValue={fullName}
        />
        <div className="space-y-2">
          <label
            htmlFor="account-email"
            className="text-surface-200 block text-xs font-bold tracking-widest uppercase"
          >
            {ACCOUNT_COPY.emailLabel}
          </label>
          <Input
            id="account-email"
            type="email"
            value={email}
            readOnly
            aria-describedby="account-email-hint"
            className="read-only:opacity-70"
          />
          <p id="account-email-hint" className="text-surface-500 text-xs">
            {ACCOUNT_COPY.emailHint}
          </p>
        </div>
        <SubmitButton label={ACCOUNT_COPY.saveName} pendingLabel={ACCOUNT_COPY.savingName} />
      </form>
    </AccountCard>
  );
}

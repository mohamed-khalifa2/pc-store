"use client";

import { useFormStatus } from "react-dom";

import { LoadingButton } from "@/components/ui/LoadingButton";
import { LogOutIcon } from "@/components/ui/icons/LogOutIcon";
import { logoutAction } from "@/features/auth/actions/logout";
import { AUTH_COPY } from "@/features/auth/lib/copy";

type LogoutButtonProps = {
  iconOnly?: boolean;
  className?: string;
};

function LogoutSubmit({ iconOnly, className }: LogoutButtonProps) {
  const { pending } = useFormStatus();

  if (iconOnly) {
    return (
      <LoadingButton
        type="submit"
        variant="ghost"
        size="sm"
        loading={pending}
        aria-label={AUTH_COPY.logoutLabel}
        title={AUTH_COPY.logoutLabel}
        className="text-surface-200 hover:bg-surface-900/80 hover:text-accent size-10 min-h-11 min-w-11 rounded-full px-0 transition-colors duration-[var(--duration-normal)] ease-[var(--ease-out-expo)]"
      >
        <LogOutIcon className="size-[1.35rem]" />
      </LoadingButton>
    );
  }

  return (
    <LoadingButton
      type="submit"
      variant="ghost"
      size="md"
      loading={pending}
      loadingText={AUTH_COPY.logoutLabel}
      className={className}
    >
      {AUTH_COPY.logoutLabel}
    </LoadingButton>
  );
}

export function LogoutButton({ iconOnly = false, className }: LogoutButtonProps) {
  return (
    <form action={logoutAction} className={className}>
      <LogoutSubmit iconOnly={iconOnly} className={className} />
    </form>
  );
}

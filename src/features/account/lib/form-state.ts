import type { z } from "zod";

import { ACCOUNT_COPY } from "@/features/account/config/copy";
import type { AccountFieldErrors, AccountState } from "@/features/account/lib/state";

const FIELD_NAMES = ["fullName", "password", "confirmPassword"] as const;

type AccountFieldName = (typeof FIELD_NAMES)[number];

function isAccountFieldName(value: unknown): value is AccountFieldName {
  return typeof value === "string" && FIELD_NAMES.includes(value as AccountFieldName);
}

export function accountValidationState(error: z.ZodError): AccountState {
  const fieldErrors: AccountFieldErrors = {};

  for (const issue of error.issues) {
    const field = issue.path[0];
    if (!isAccountFieldName(field)) continue;

    const messages = fieldErrors[field] ?? [];
    messages.push(issue.message);
    fieldErrors[field] = messages;
  }

  return {
    status: "error",
    message: ACCOUNT_COPY.checkFields,
    fieldErrors,
  };
}

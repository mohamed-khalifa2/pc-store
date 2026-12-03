"use server";

import { ACCOUNT_COPY } from "@/features/account/config/copy";
import { accountValidationState } from "@/features/account/lib/form-state";
import { accountError, accountSuccess, type AccountState } from "@/features/account/lib/state";
import { updatePasswordSchema } from "@/features/account/schemas/profile";
import { formString } from "@/features/auth/lib/form-data";
import { toFriendlyAuthMessage } from "@/features/auth/lib/messages";
import { getSessionUser } from "@/features/auth/queries/get-session-user";
import { createClient } from "@/lib/supabase/server";

export async function updatePasswordAction(
  _previous: AccountState,
  formData: FormData,
): Promise<AccountState> {
  const parsed = updatePasswordSchema.safeParse({
    password: formString(formData.get("password")),
    confirmPassword: formString(formData.get("confirmPassword")),
  });

  if (!parsed.success) {
    return accountValidationState(parsed.error);
  }

  const sessionUser = await getSessionUser();
  if (!sessionUser) {
    return accountError(ACCOUNT_COPY.sessionExpired);
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.updateUser({ password: parsed.data.password });

  if (error) {
    return accountError(toFriendlyAuthMessage(error));
  }

  return accountSuccess(ACCOUNT_COPY.passwordUpdated);
}

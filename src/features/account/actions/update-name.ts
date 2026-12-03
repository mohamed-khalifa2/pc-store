"use server";

import { revalidatePath } from "next/cache";

import { ACCOUNT_COPY } from "@/features/account/config/copy";
import { accountValidationState } from "@/features/account/lib/form-state";
import { accountError, accountSuccess, type AccountState } from "@/features/account/lib/state";
import { updateNameSchema } from "@/features/account/schemas/profile";
import { getSessionUser } from "@/features/auth/queries/get-session-user";
import { formString } from "@/features/auth/lib/form-data";
import { toFriendlyAuthMessage } from "@/features/auth/lib/messages";
import { ROUTES } from "@/lib/constants";
import { createClient } from "@/lib/supabase/server";

export async function updateNameAction(
  _previous: AccountState,
  formData: FormData,
): Promise<AccountState> {
  const parsed = updateNameSchema.safeParse({ fullName: formString(formData.get("fullName")) });

  if (!parsed.success) {
    return accountValidationState(parsed.error);
  }

  const sessionUser = await getSessionUser();
  if (!sessionUser) {
    return accountError(ACCOUNT_COPY.sessionExpired);
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.updateUser({
    data: { full_name: parsed.data.fullName },
  });

  if (error) {
    return accountError(toFriendlyAuthMessage(error));
  }

  revalidatePath(ROUTES.accountProfile);
  revalidatePath("/", "layout");

  return accountSuccess(ACCOUNT_COPY.nameUpdated);
}

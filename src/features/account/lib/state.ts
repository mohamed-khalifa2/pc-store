export type AccountFieldErrors = {
  fullName?: string[];
  password?: string[];
  confirmPassword?: string[];
};

export type AccountState = {
  status: "idle" | "error" | "success";
  message: string | null;
  fieldErrors: AccountFieldErrors;
};

export const initialAccountState: AccountState = {
  status: "idle",
  message: null,
  fieldErrors: {},
};

export function accountSuccess(message: string): AccountState {
  return { status: "success", message, fieldErrors: {} };
}

export function accountError(message: string): AccountState {
  return { status: "error", message, fieldErrors: {} };
}

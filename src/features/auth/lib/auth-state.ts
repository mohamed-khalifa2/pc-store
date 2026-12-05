export type AuthFieldErrors = {
  email?: string[];
  password?: string[];
};

export type AuthState = {
  status: "idle" | "error";
  message: string | null;
  fieldErrors: AuthFieldErrors;
};

export const initialAuthState: AuthState = {
  status: "idle",
  message: null,
  fieldErrors: {},
};

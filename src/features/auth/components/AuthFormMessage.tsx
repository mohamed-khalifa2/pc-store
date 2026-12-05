import type { AuthState } from "@/features/auth/lib/auth-state";

export function AuthFormMessage({ state }: { state: AuthState }) {
  if (!state.message) {
    return null;
  }

  return (
    <p
      role="alert"
      className="border-danger bg-danger/10 text-danger rounded-md border p-3 text-sm font-semibold"
    >
      {state.message}
    </p>
  );
}

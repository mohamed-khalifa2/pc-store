import { AUTH_COPY } from "@/features/auth/lib/copy";

export function AuthDivider() {
  return (
    <div className="flex items-center gap-3">
      <span className="bg-surface-800 h-px flex-1" />
      <span className="text-surface-500 text-[0.65rem] font-bold tracking-[0.2em] uppercase">
        {AUTH_COPY.emailDivider}
      </span>
      <span className="bg-surface-800 h-px flex-1" />
    </div>
  );
}

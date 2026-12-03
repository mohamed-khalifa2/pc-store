/** Reserves the account slot while the server resolves the session, avoiding a wrong-state flash. */
export function AccountPlaceholder() {
  return (
    <span
      aria-hidden="true"
      className="border-surface-800 bg-surface-900/60 block size-10 shrink-0 rounded-full border"
    />
  );
}

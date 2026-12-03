import { NameForm } from "@/features/account/components/NameForm";
import { PasswordForm } from "@/features/account/components/PasswordForm";
import { requireSessionUser } from "@/features/auth/queries/get-session-user";

export async function ProfileContent() {
  const user = await requireSessionUser();

  return (
    <div className="grid items-start gap-6 lg:grid-cols-2">
      <NameForm fullName={user.fullName ?? ""} email={user.email ?? ""} />
      <PasswordForm />
    </div>
  );
}

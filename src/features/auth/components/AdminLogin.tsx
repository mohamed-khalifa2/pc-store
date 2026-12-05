import { AdminLoginForm } from "@/features/auth/components/AdminLoginForm";
import { AuthShell } from "@/features/auth/components/AuthShell";
import { AUTH_COPY } from "@/features/auth/lib/copy";

export function AdminLogin() {
  return (
    <AuthShell
      eyebrow={AUTH_COPY.loginEyebrow}
      title={AUTH_COPY.loginTitle}
      description={AUTH_COPY.loginDescription}
      footer={AUTH_COPY.adminNotice}
    >
      <AdminLoginForm />
    </AuthShell>
  );
}

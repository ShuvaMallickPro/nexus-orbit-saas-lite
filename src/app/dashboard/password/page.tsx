import { getCurrentUser } from "@/lib/auth";

import { ChangePasswordForm } from "@/components/forms/change-password";

export default async function PasswordSettingsPage() {
  await getCurrentUser();

  return <ChangePasswordForm />;
}

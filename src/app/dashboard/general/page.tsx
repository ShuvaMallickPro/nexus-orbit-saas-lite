import { GeneralSettingForm } from "@/components/forms/general-setting";
import { getCurrentUser } from "@/lib/auth";
import { MOCK_USER } from "@/lib/auth/auth";

export default async function GeneralSettingsPage() {
  const currentUser = (await getCurrentUser()) ?? MOCK_USER;
  return <GeneralSettingForm user={currentUser} />;
}

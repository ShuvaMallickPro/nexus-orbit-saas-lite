import { BillingDetails } from "@/components/billing/billing-details";
import { getCurrentUser } from "@/lib/auth";
import { MOCK_USER } from "@/lib/auth/auth";

export default async function BillingSettingsPage() {
  const currentUser = (await getCurrentUser()) ?? MOCK_USER;

  return <BillingDetails user={currentUser} />;
}

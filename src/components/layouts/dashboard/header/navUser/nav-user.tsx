import { getCurrentUser } from "@/lib/auth";
import { UserMenu } from "./user-menu";

export async function NavUser() {
  const currentUser = await getCurrentUser();

  return <UserMenu currentUser={currentUser ?? { name: "Demo User", email: "demo@example.com" }} />;
}

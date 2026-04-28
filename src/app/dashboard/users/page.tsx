import { getUsers } from "@/actions/user-actions";
import { getCurrentUser } from "@/lib/auth";
import Stack from "@mui/material/Stack";
import { DashboardTitle } from "@/components/dashboard-title";
// import { UserActionTable } from "@/components/users";

export default async function UsersPage() {
  await getCurrentUser();

  // Only allow admin users to access this page
  //   if (!currentUser.isAdmin) {
  //     redirect("/dashboard");
  //   }

  const users = await getUsers();

  return (
    <Stack spacing={3}>
      <DashboardTitle
        heading="User Management"
        text="View and manage all users in your application"
      />

      {/* <UserActionTable users={users} /> */}
    </Stack>
  );
}

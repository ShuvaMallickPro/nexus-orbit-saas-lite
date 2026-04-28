import { getUsers } from "@/actions/user-actions";
import { DashboardTitle } from "@/components/dashboard-title";
import { MainGrid } from "./styles";

import Stats from "@/components/dashboard/stats";
import RecentUsersTable from "@/components/dashboard/recent-users";
import QuickActions from "@/components/dashboard/quick-actions";
import { DashboardAnalytics } from "@/components/dashboard/analytics";

export default async function DashboardPage() {
  const users = await getUsers();

  return (
    <>
      <DashboardTitle
        heading="Dashboard"
        text="Welcome back! Here's what's happening with your SaaS."
      />

      <Stats />

      <MainGrid>
        <RecentUsersTable />
        <QuickActions />
      </MainGrid>

      <DashboardAnalytics users={users} />
    </>
  );
}

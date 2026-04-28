import { DollarSign, TrendingUp, UserCheck, Users } from "lucide-react";
import { getUsers } from "@/actions/user-actions";
import { StatsGrid, DashboardCard, StatValue, TrendBadge } from "./styles";
import CardHeader from "@mui/material/CardHeader";
import CardContent from "@mui/material/CardContent";
import { Box, Chip } from "@mui/material";

export default async function Stats() {
  const users = await getUsers();
  const totalUsers = users.length;
  const activeSubscriptions = users.filter((user) => user.hasAccess && user.subscribedAt).length;
  const totalRevenue = activeSubscriptions * 29;

  const stats = [
    {
      icon: Users,
      title: "Total Users",
      value: totalUsers.toString(),
      percentage: "+12%",
      description: "from last month"
    },
    {
      icon: UserCheck,
      title: "Active Subscriptions",
      value: activeSubscriptions.toString(),
      percentage: "+8%",
      description: "from last month"
    },
    {
      icon: DollarSign,
      title: "Monthly Revenue",
      value: `$${totalRevenue.toLocaleString()}`,
      percentage: "+15%",
      description: "from last month"
    },
    {
      icon: TrendingUp,
      title: "Growth Rate",
      value: "23%",
      percentage: "+5%",
      description: "from last month"
    }
  ];

  return (
    <StatsGrid>
      {stats.map((stat) => (
        <DashboardCard key={stat.title}>
          <CardHeader
            title={stat.title}
            slotProps={{
              title: {
                variant: "subtitle1",
                fontWeight: 500
              },
              action: {
                sx: {
                  color: "primary.main",
                  margin: "auto 0",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center"
                }
              }
            }}
            action={<stat.icon size={20} />}
          />

          <CardContent sx={{ pt: 1 }}>
            <StatValue>{stat.value}</StatValue>
            <TrendBadge>
              <Chip
                size="small"
                label={stat.percentage}
                icon={<TrendingUp size={14} className="icon" />}
              />
              {stat.description}
            </TrendBadge>
          </CardContent>
        </DashboardCard>
      ))}
    </StatsGrid>
  );
}

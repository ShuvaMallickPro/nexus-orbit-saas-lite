"use client";

import { useTheme } from "@mui/material/styles";
import CardHeader from "@mui/material/CardHeader";
import CardContent from "@mui/material/CardContent";
import { DashboardCard, PlanItem, PlanAccent, PlanLabel, MetricCountStyled } from "./styles";
import { User } from "@/types/user";
import { Stack } from "@mui/material";

export function MonthlyGrowthMetrics({ users }: { users: User[] }) {
  const theme = useTheme();
  const oneMonthAgo = new Date();
  oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);
  const newRegistrations = users.filter((u) => new Date(u.createdAt) > oneMonthAgo).length;
  const churnedUsers = users.filter((u) => new Date(u.createdAt) < oneMonthAgo).length;

  const rows = [
    {
      label: "New Registrations",
      value: `+${newRegistrations}`,
      accentColor: theme.palette.success.main,
      countColor: theme.palette.success.main
    },
    {
      label: "Churned Users",
      value: `-${churnedUsers}`,
      accentColor: theme.palette.error.main,
      countColor: theme.palette.error.main
    },
    {
      label: "Net Growth",
      value: `+${newRegistrations}`,
      accentColor: theme.palette.success.main,
      countColor: theme.palette.success.main
    }
  ];

  return (
    <DashboardCard>
      <CardHeader title="This Month" sx={{ pb: 0 }} />
      <CardContent sx={{ pt: 2, px: 0, "&:last-child": { paddingBottom: 1 } }}>
        <Stack spacing={0}>
          {rows.map((row) => (
            <PlanItem key={row.label}>
              <PlanAccent color={row.accentColor} />
              <PlanLabel>{row.label}</PlanLabel>
              <MetricCountStyled color={row.countColor}>{row.value}</MetricCountStyled>
            </PlanItem>
          ))}
        </Stack>
      </CardContent>
    </DashboardCard>
  );
}

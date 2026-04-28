"use client";

import { useTheme } from "@mui/material/styles";
import CardHeader from "@mui/material/CardHeader";
import CardContent from "@mui/material/CardContent";
import { DashboardCard, PlanItem, PlanAccent, PlanLabel, MetricCountStyled } from "./styles";
import { User } from "@/types/user";
import { Stack } from "@mui/material";

export function UserStatusOverview({ users }: { users: User[] }) {
  const theme = useTheme();
  const verifiedCount = users.filter((u) => u.emailVerified).length;
  const pendingCount = users.filter((u) => !u.emailVerified).length;
  const adminCount = users.filter((u) => u.isAdmin).length;

  const rows = [
    {
      label: "Verified",
      value: verifiedCount,
      accentColor: theme.palette.success.main,
      countColor: theme.palette.success.main
    },
    {
      label: "Pending",
      value: pendingCount,
      accentColor: theme.palette.warning.main,
      countColor: theme.palette.text.secondary
    },
    {
      label: "Admins",
      value: adminCount,
      accentColor: theme.palette.primary.main,
      countColor: theme.palette.primary.main
    }
  ];

  return (
    <DashboardCard>
      <CardHeader title="User Status" sx={{ pb: 0 }} />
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

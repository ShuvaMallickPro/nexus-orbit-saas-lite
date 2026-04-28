"use client";

import { BarChart3, Calendar, Settings, Users } from "lucide-react";
import Typography from "@mui/material/Typography";
import { DashboardCard, ActionTile, ActionIconWrap } from "./styles";
import CardHeader from "@mui/material/CardHeader";
import CardContent from "@mui/material/CardContent";
import { Stack } from "@mui/material";

const quickActions = [
  { label: "Users", icon: Users },
  { label: "Analytics", icon: BarChart3 },
  { label: "Schedule", icon: Calendar },
  { label: "Settings", icon: Settings }
];

export default function QuickActions() {
  return (
    <DashboardCard>
      <CardHeader title="Quick Actions" sx={{ pb: 0 }} />

      <CardContent>
        <Stack spacing={2}>
          {quickActions.map((action) => (
            <ActionTile key={action.label} type="button">
              <ActionIconWrap>
                <action.icon size={20} strokeWidth={2} />
              </ActionIconWrap>
              <Typography variant="body2" fontWeight={500}>
                {action.label}
              </Typography>
            </ActionTile>
          ))}
        </Stack>
      </CardContent>
    </DashboardCard>
  );
}

"use client";

import { BottomGrid } from "./styles";
import { UserStatusOverview } from "./user-status-overview";
import { MonthlyGrowthMetrics } from "./monthly-growth-metrics";
import { User } from "@/types/user";
import CardHeader from "@mui/material/CardHeader";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import { DashboardCard } from "./styles";
import { LockKeyhole } from "lucide-react";
import { appConfig } from "@/config";

export function DashboardAnalytics({ users }: { users: User[] }) {
  return (
    <BottomGrid>
      <DashboardCard>
        <CardHeader title="Subscription Plans" sx={{ pb: 0 }} />
        <CardContent sx={{ pt: 2 }}>
          <Stack spacing={1.5}>
            <Typography variant="body2" color="text.secondary">
              Subscription analytics are available in the Full Boilerplate.
            </Typography>
            <Button
              variant="contained"
              color="primary"
              startIcon={<LockKeyhole size={18} />}
              onClick={() => window.open(appConfig.salesLink, "_blank", "noopener,noreferrer")}
              sx={{ alignSelf: "flex-start" }}
            >
              Upgrade to Pro
            </Button>
          </Stack>
        </CardContent>
      </DashboardCard>
      <UserStatusOverview users={users} />
      <MonthlyGrowthMetrics users={users} />
    </BottomGrid>
  );
}

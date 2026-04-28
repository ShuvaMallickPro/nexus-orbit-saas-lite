"use client";

import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Alert from "@mui/material/Alert";
import AlertTitle from "@mui/material/AlertTitle";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import { DashboardTitle } from "@/components/dashboard-title";
import { appConfig } from "@/config";
import type { User } from "@/types/user";
import { LockKeyhole } from "lucide-react";

interface BillingDetailsProps {
  user: User;
}

export function BillingDetails({ user }: BillingDetailsProps) {
  return (
    <>
      <DashboardTitle heading="Billing" text="Subscription management is available in Pro." />

      <Stack spacing={2} maxWidth={896} width="100%">
        <Alert severity="warning" icon={<LockKeyhole size={18} />}>
          <AlertTitle sx={{ fontWeight: 700 }}>Pro Only</AlertTitle>
          Billing, Stripe checkout, and customer portal are disabled in this Lite/Public Preview.
        </Alert>

        <Card variant="outlined" sx={{ borderRadius: 2 }}>
          <CardContent>
            <Typography variant="subtitle1" fontWeight={700}>
              Premium Feature Locked
            </Typography>
            <Typography variant="body2" color="text.secondary" mt={0.5}>
              This module is available in the Full Boilerplate.
            </Typography>

            <Box mt={2}>
              <Button
                variant="contained"
                color="primary"
                onClick={() => window.open(appConfig.salesLink, "_blank", "noopener,noreferrer")}
              >
                Upgrade to Pro
              </Button>
            </Box>
          </CardContent>
        </Card>
      </Stack>
    </>
  );
}

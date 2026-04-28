import type { PropsWithChildren } from "react";
import Stack from "@mui/material/Stack";
import { DashboardTitle } from "@/components/dashboard-title";

export default function SettingsLayout({ children }: PropsWithChildren) {
  return (
    <Stack spacing={3}>
      <DashboardTitle
        heading="Account Settings"
        text="Manage your account settings and preferences"
      />

      {children}
    </Stack>
  );
}

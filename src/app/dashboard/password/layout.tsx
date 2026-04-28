import type { PropsWithChildren } from "react";
import Stack from "@mui/material/Stack";
import { DashboardTitle } from "@/components/dashboard-title";

export default function PasswordSettingsLayout({ children }: PropsWithChildren) {
  return (
    <Stack spacing={3}>
      <DashboardTitle
        heading="Password Settings"
        text="Update your password to keep your account secure"
      />
      {children}
    </Stack>
  );
}

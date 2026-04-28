import type { PropsWithChildren } from "react";
import Stack from "@mui/material/Stack";
import { DashboardTitle } from "@/components/dashboard-title";

export default function DeleteAccountLayout({ children }: PropsWithChildren) {
  return (
    <Stack spacing={3}>
      <DashboardTitle
        heading="Delete Account"
        text="Delete your account and all associated data."
      />

      {children}
    </Stack>
  );
}

import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Container from "@mui/material/Container";
import { validateResetToken } from "@/actions/password-reset-actions";
import { AuthFooter } from "@/components/auth/auth-footer";
import { ResetPasswordForm } from "./reset-password-form";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Reset Password",
  canonicalUrlRelative: "/reset-password"
});

interface ResetPasswordPageProps {
  searchParams: Promise<{ token?: string }>;
}

export default async function ResetPasswordPage({ searchParams }: ResetPasswordPageProps) {
  const { token } = await searchParams;

  if (!token) {
    redirect("/forgot-password");
  }

  // Validate the token
  const tokenValidation = await validateResetToken(token);

  if (!tokenValidation.valid) {
    redirect("/forgot-password?error=invalid-token");
  }

  return (
    <Box
      display="flex"
      minHeight="100vh"
      width="100%"
      alignItems="center"
      justifyContent="center"
      py={3}
    >
      <Stack spacing={4} alignItems="center" width="100%">
        <Container maxWidth="sm" disableGutters sx={{ display: "flex", justifyContent: "center" }}>
          <Box
            width="100%"
            bgcolor="background.paper"
            borderRadius={4}
            border={1}
            borderColor="divider"
            p={{ xs: 3, lg: 4 }}
            boxShadow={0}
          >
            <Suspense>
              <ResetPasswordForm token={token} />
            </Suspense>
          </Box>
        </Container>

        <AuthFooter />
      </Stack>
    </Box>
  );
}

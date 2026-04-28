import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";

import { verifyEmailToken } from "@/actions/email-verification-action";
import { VerifySuccess } from "./verify-success";
import { VerifyError } from "./verify-error";

interface Props {
  searchParams: Promise<{ token?: string }>;
}

export default async function VerifyEmailPage({ searchParams }: Props) {
  const { token } = await searchParams;

  const result = token
    ? await verifyEmailToken(token)
    : { success: false, error: "Invalid verification link" };

  return (
    <Box display="flex" minHeight="100vh" alignItems="center" justifyContent="center" py={3}>
      <Container maxWidth="sm" disableGutters>
        <Box
          bgcolor="background.paper"
          borderRadius={4}
          border={1}
          borderColor="divider"
          p={{ xs: 3, lg: 4 }}
          textAlign="center"
        >
          <Typography variant="h5" fontWeight={700} gutterBottom>
            Email Verification
          </Typography>

          <Typography variant="body2" color="text.secondary" mb={4}>
            {result.success ? "Email verified successfully!" : "Verification failed"}
          </Typography>

          {result.success ? <VerifySuccess /> : <VerifyError message={result.error!} />}
        </Box>
      </Container>
    </Box>
  );
}

"use client";

import { CheckCircle, Loader2 } from "lucide-react";
import { useCallback, useState } from "react";
import { toast } from "sonner";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import { keyframes } from "@mui/material/styles";

import { sendVerificationEmail } from "@/actions/email-verification-action";

const spin = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

export function VerifyEmailTopbar({ email }: { email: string }) {
  const [isLoading, setIsLoading] = useState(false);

  const handleSendVerificationEmail = useCallback(async () => {
    setIsLoading(true);
    try {
      const result = await sendVerificationEmail(email);

      if (result.error) {
        toast.error("Failed to resend email", { description: result.error });
        return;
      }

      toast.success("Verification email sent!", {
        description: "Please check your email for the verification link."
      });
    } catch (error) {
      toast.error("Something went wrong", { description: "Failed to resend verification email" });
    } finally {
      setIsLoading(false);
    }
  }, [email]);

  return (
    <Box
      component="div"
      display="flex"
      alignItems="center"
      justifyContent="center"
      width="100%"
      py={1.5}
      px={2}
      bgcolor="background.paper"
      borderBottom={1}
      borderColor="divider"
      sx={{ zIndex: (theme) => theme.zIndex.appBar }}
    >
      <Stack direction="row" spacing={1} alignItems="center">
        <CheckCircle size={16} style={{ color: "var(--mui-palette-text-secondary)" }} />

        <Typography variant="body2" fontWeight={500} color="text.secondary">
          Verify your email address to continue.
        </Typography>

        <Button
          variant="text"
          size="small"
          disabled={isLoading}
          onClick={handleSendVerificationEmail}
          sx={{
            textTransform: "none",
            fontWeight: 600,
            ml: 1,
            "&:hover": { textDecoration: "underline", bgcolor: "transparent" }
          }}
          startIcon={
            isLoading ? (
              <Box
                component={Loader2}
                sx={{
                  animation: `${spin} 1s linear infinite`,
                  width: 16,
                  height: 16
                }}
              />
            ) : null
          }
        >
          {isLoading ? "Sending..." : "Send email"}
        </Button>
      </Stack>
    </Box>
  );
}

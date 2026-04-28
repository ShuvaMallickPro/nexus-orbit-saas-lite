import Link from "next/link";
import { CircleX } from "lucide-react";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

interface VerifyErrorProps {
  message: string;
}

export function VerifyError({ message }: VerifyErrorProps) {
  return (
    <Stack spacing={3} alignItems="center">
      <Box color="error.main" py={2}>
        <CircleX size={48} />
      </Box>

      <Typography color="error.main">{message}</Typography>

      <Stack spacing={1.5} width="100%">
        <Button
          component={Link}
          href="/register"
          variant="outlined"
          color="inherit"
          size="large"
          fullWidth
        >
          Back to Registration
        </Button>

        <Button
          component={Link}
          href="/login"
          variant="contained"
          color="inherit"
          size="large"
          fullWidth
        >
          Go to Login
        </Button>
      </Stack>
    </Stack>
  );
}

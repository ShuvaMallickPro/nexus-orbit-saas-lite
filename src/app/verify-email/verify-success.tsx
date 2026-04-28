"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { CircleCheck } from "lucide-react";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

export function VerifySuccess() {
  const router = useRouter();

  useEffect(() => {
    const timeout = setTimeout(() => router.push("/"), 3000);
    return () => clearTimeout(timeout);
  }, [router]);

  return (
    <Stack spacing={2} alignItems="center">
      <Box color="success.main">
        <CircleCheck size={48} />
      </Box>

      <Typography color="success.main">Your email has been verified successfully!</Typography>

      <Typography variant="caption" color="text.secondary">
        Redirecting to homepage in 3 seconds...
      </Typography>

      <Button component={Link} href="/" variant="contained" color="inherit" size="large">
        Continue to Homepage
      </Button>
    </Stack>
  );
}

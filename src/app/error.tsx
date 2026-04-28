"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, RotateCcw } from "lucide-react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import Container from "@mui/material/Container";
import { alpha } from "@mui/material/styles";

interface ErrorProps {
  error: Error;
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    // Optionally log error to an error reporting service
    // console.error(error);
  }, [error]);

  return (
    <Box
      component="main"
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      minHeight="100vh"
      bgcolor="background.default"
      px={2}
    >
      <Container maxWidth="sm">
        <Box
          position="relative"
          width="100%"
          overflow="hidden"
          borderRadius={4}
          py={{ xs: 6, sm: 10 }}
        >
          <Box
            position="absolute"
            top={0}
            left="25%"
            width="33%"
            height="33%"
            bgcolor="primary.main"
            zIndex={0}
            sx={{
              opacity: 0.2,
              filter: "blur(120px)",
              transform: "scale(1.25)"
            }}
          />

          <Box
            position="absolute"
            bottom={0}
            right="25%"
            width="33%"
            height="33%"
            bgcolor="secondary.main"
            zIndex={0}
            sx={{
              opacity: 0.2,
              filter: "blur(120px)",
              transform: "scale(1.25)"
            }}
          />

          <Stack spacing={3} alignItems="center" position="relative" zIndex={10}>
            <Box color="error.main" mb={1}>
              <svg
                width="64"
                height="64"
                viewBox="0 0 64 64"
                fill="none"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="32" cy="32" r="30" />
                <path d="M32 18v18" />
                <circle cx="32" cy="44" r="2.5" fill="currentColor" stroke="none" />
              </svg>
            </Box>

            <Box textAlign="center">
              <Typography variant="h4" fontWeight={700} gutterBottom>
                Something went wrong
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Sorry, an unexpected error has occurred.
                <br />
                Please try again or return to the homepage.
              </Typography>
            </Box>

            <Stack direction="row" spacing={2}>
              <Button variant="contained" onClick={reset} startIcon={<RotateCcw size={16} />}>
                Try Again
              </Button>

              <Button
                component={Link}
                href="/"
                variant="outlined"
                startIcon={<ArrowLeft size={16} />}
              >
                Back to Home
              </Button>
            </Stack>

            <Box
              component="details"
              mt={4}
              width="100%"
              maxWidth={400}
              p={1.5}
              borderRadius={1}
              color="text.secondary"
              border={1}
              borderColor="divider"
              fontSize="0.75rem"
              sx={(theme) => ({
                bgcolor: alpha(theme.palette.action.active, 0.05)
              })}
            >
              <Box component="summary" fontWeight={500} sx={{ cursor: "pointer" }}>
                Error Details
              </Box>

              <Box
                component="pre"
                mt={1}
                fontFamily="monospace"
                sx={{
                  whiteSpace: "pre-wrap",
                  wordBreak: "break-word"
                }}
              >
                {error?.message}
              </Box>
            </Box>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}

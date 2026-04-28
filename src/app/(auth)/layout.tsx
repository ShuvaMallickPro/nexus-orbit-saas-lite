import type { PropsWithChildren } from "react";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Stack from "@mui/material/Stack";

export default function AuthLayout({ children }: PropsWithChildren) {
  return (
    <Box padding={2} display="flex" minHeight="100vh" alignItems="center" justifyContent="center">
      <Stack
        component={Card}
        width={1}
        spacing={4}
        padding={4}
        maxWidth={500}
        borderRadius={2}
        marginInline="auto"
        bgcolor="background.default"
        textAlign={{ xs: "center", md: "left" }}
      >
        {children}
      </Stack>
    </Box>
  );
}

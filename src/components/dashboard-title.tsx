// MUI Components
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";

interface DashboardTitleProps {
  heading: string;
  text?: string;
}

export function DashboardTitle({ heading, text }: DashboardTitleProps) {
  return (
    <Box mb={3}>
      <Stack spacing={0.5}>
        <Typography component="h1" variant="h4" fontWeight={800}>
          {heading}
        </Typography>

        {text && (
          <Typography variant="body1" color="text.secondary">
            {text}
          </Typography>
        )}
      </Stack>
    </Box>
  );
}

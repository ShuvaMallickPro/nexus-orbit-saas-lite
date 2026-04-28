import Link from "next/link";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";

export default function NotFoundPage() {
  return (
    <Container component="main">
      <Stack
        py={12}
        m="auto"
        maxWidth={400}
        maxHeight="100vh"
        textAlign="center"
        justifyContent="center"
      >
        <Card elevation={2} sx={{ p: 4 }}>
          <Typography variant="h3">OPPS! Page Not Found</Typography>

          <Typography variant="body1" color="text.secondary">
            Sorry, we couldn’t find the page you’re looking for. Perhaps you’ve mistyped the URL? Be
            sure to check your spelling.
          </Typography>

          <Box
            width="16rem"
            height="16rem"
            marginInline="auto"
            color="primary.main"
            my={{ xs: 5, sm: 8 }}
          >
            <svg viewBox="0 0 120 120" fill="none" aria-hidden="true">
              <circle cx="60" cy="60" r="56" stroke="currentColor" strokeWidth="8" fill="none" />
              <ellipse cx="44" cy="54" rx="6" ry="8" fill="currentColor" opacity="0.7" />
              <ellipse cx="76" cy="54" rx="6" ry="8" fill="currentColor" opacity="0.7" />
              <path
                d="M44 80c4-4 12-4 16 0"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
                fill="none"
              />
              <text
                x="60"
                y="105"
                textAnchor="middle"
                fontSize="32"
                fill="currentColor"
                className="font-bold"
              >
                404
              </text>
            </svg>
          </Box>

          <Link href="/">
            <Button size="large" color="primary" variant="contained">
              Go to Home
            </Button>
          </Link>
        </Card>
      </Stack>
    </Container>
  );
}

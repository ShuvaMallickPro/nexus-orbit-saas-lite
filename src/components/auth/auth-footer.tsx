import Link from "next/link";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";

export function AuthFooter() {
  return (
    <Container component="footer" maxWidth="lg">
      <Typography component="div" variant="caption" color="text.secondary" align="center" py={3}>
        <Link href="/" style={{ color: "inherit", textDecoration: "none" }}>
          Built with NexusOrbit
        </Link>

        <Box component="span" mx={0.5} sx={{ opacity: 0.5 }}>
          |
        </Box>

        <Link href="/privacy-policy" style={{ color: "inherit", textDecoration: "none" }}>
          Privacy policy
        </Link>

        <Box component="span" mx={0.5} sx={{ opacity: 0.5 }}>
          |
        </Box>

        <Link href="/terms" style={{ color: "inherit", textDecoration: "none" }}>
          Terms and conditions
        </Link>
      </Typography>
    </Container>
  );
}

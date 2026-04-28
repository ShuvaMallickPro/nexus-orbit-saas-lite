import Link from "next/link";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Logo from "@/components/logo";

const footerLinks = {
  product: [
    { name: "Overview", href: "/" },
    { name: "Pricing", href: "#pricing" },
    { name: "Features", href: "#features" },
    { name: "FAQ", href: "#faq" }
  ],
  company: [
    { name: "About", href: "#" },
    { name: "Team", href: "#" },
    { name: "Blogs", href: "#" },
    { name: "Contact", href: "#" }
  ],
  resources: [
    { name: "Help Center", href: "#" },
    { name: "Privacy Policy", href: "/privacy-policy" },
    { name: "Terms & Conditions", href: "/terms" },
    { name: "License Agreement", href: "#" }
  ]
};

export default function Footer() {
  return (
    <Box
      pb={3}
      borderTop={1}
      component="footer"
      pt={{ xs: 6, md: 7 }}
      borderColor="divider"
      bgcolor="background.paper"
    >
      <Container maxWidth="xl">
        <Grid container spacing={6} justifyContent="space-between">
          <Grid size={{ xs: 12, md: 5, lg: 4 }}>
            <Stack spacing={2}>
              <Logo />

              <Typography variant="body2" color="text.secondary" sx={{ maxWidth: "80%" }}>
                This SaaS starter kit provides a modern foundation for building scalable web
                applications, featuring best practices, intuitive UI, and essential integrations.
              </Typography>
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, md: 7, lg: 6 }}>
            <Grid container spacing={4}>
              <LinksGroup title="Product" links={footerLinks.product} />
              <LinksGroup title="Company" links={footerLinks.company} />
              <LinksGroup title="Resources" links={footerLinks.resources} />
            </Grid>
          </Grid>
        </Grid>

        <Divider sx={{ mt: 6, mb: 3 }} />

        <Typography variant="body2" color="text.secondary" align="center">
          Copyright © {new Date().getFullYear()} - All rights reserved by NexusOrbit
        </Typography>
      </Container>
    </Box>
  );
}

interface LinksGroupProps {
  title: string;
  links: Array<{ name: string; href: string }>;
}

function LinksGroup({ title, links }: LinksGroupProps) {
  return (
    <Grid size={{ xs: 6, sm: 4 }}>
      <Stack spacing={2}>
        <Typography variant="subtitle1" fontWeight={700}>
          {title}
        </Typography>

        <Stack spacing={0}>
          {links.map((link) => (
            <Link key={link.name} href={link.href}>
              <Button
                disableRipple
                sx={{
                  p: 0,
                  m: 0,
                  fontWeight: 500,
                  fontSize: "0.875rem",
                  justifyContent: "start",
                  color: "text.secondary",
                  transition: "color 0.2s",
                  "&:hover, &:active, &:focus": {
                    color: "text.primary",
                    background: "transparent"
                  }
                }}
              >
                {link.name}
              </Button>
            </Link>
          ))}
        </Stack>
      </Stack>
    </Grid>
  );
}

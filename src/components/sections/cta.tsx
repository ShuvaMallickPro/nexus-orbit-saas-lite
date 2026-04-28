import { Zap } from "lucide-react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import { SectionHeader } from "@/components/section-headers";
import Link from "next/link";

export function CTA() {
  return (
    <SectionHeader>
      <SectionHeader.HeaderContent>
        <SectionHeader.Heading
          sx={{
            mb: 3,
            lineHeight: 1,
            fontWeight: 900,
            letterSpacing: -2,
            fontFamily: "var(--font-geist-mono)",
            fontSize: { xs: "2.5rem", md: "3.75rem" }
          }}
        >
          Build, Launch & Scale Your Business Today
        </SectionHeader.Heading>

        <SectionHeader.Text sx={{ maxWidth: "800px", mx: "auto" }}>
          NexusOrbit takes care of the complex technical aspects like authentication, payment
          processing, search engine optimization, user interface design, and third-party
          integrations, allowing you to concentrate on developing your core product and generating
          revenue.
        </SectionHeader.Text>

        <Box mt={{ xs: 2, md: 4 }} display="flex" justifyContent="center" width="100%">
          <Button href="#pricing" variant="contained" size="large" startIcon={<Zap size={18} />}>
            Get NexusOrbit
          </Button>
        </Box>
      </SectionHeader.HeaderContent>
    </SectionHeader>
  );
}

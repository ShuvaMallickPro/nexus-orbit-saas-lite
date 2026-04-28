import Link from "next/link";
import Image from "next/image";
import { BookOpen, LockKeyhole, Sparkles, Zap } from "lucide-react";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

import TypingEffect from "@/components/typing-effect";
import { SectionHeader } from "@/components/section-headers";
import { AnnouncementContainer, ButtonContainer, ImageContainer } from "./styles";
import { YOUR_PAYMENT_URL } from "@/config";

import dashboardImage from "@/public/dashboard.png";

export function Hero() {
  return (
    <SectionHeader sx={{ pt: { xs: 8, md: 12 } }}>
      <AnnouncementContainer>
        <Chip label="Lite / Public Preview" size="small" color="warning" sx={{ fontWeight: 800 }} />

        <Typography variant="caption" fontWeight={500}>
          Some modules are locked. Upgrade to unlock everything.
        </Typography>
      </AnnouncementContainer>

      <Typography
        variant="h1"
        marginBottom={3}
        lineHeight={1.2}
        fontWeight={800}
        textAlign="center"
        fontSize={{ xs: "2.5rem", md: "3.75rem" }}
      >
        Launch Faster with a Next.js
        <Box
          component="span"
          paddingX={1}
          borderRadius={1}
          display="inline-block"
          bgcolor="action.hover"
          fontFamily="var(--font-geist-mono)"
        >
          <TypingEffect text="SaaS Boilerplate" />
        </Box>
        &nbsp;- Build the Core. Skip the Chores.
      </Typography>

      <Typography
        variant="body1"
        align="center"
        lineHeight={1.6}
        fontSize="1.125rem"
        color="text.secondary"
        sx={{ mb: 4, mx: "auto", maxWidth: "800px" }}
      >
        Stop wasting months on boilerplate. Get a battle-tested Next.js 15 + MUI v7 stack with Auth,
        DB, and Stripe pre-integrated—so you can ship your idea tonight.
      </Typography>

      <ButtonContainer>
        <Link href={YOUR_PAYMENT_URL} target="_blank" rel="noopener noreferrer">
          <Button size="large" color="primary" variant="contained" startIcon={<Zap size={18} />}>
            Get the Full Boilerplate
          </Button>
        </Link>

        <Link href={YOUR_PAYMENT_URL} target="_blank" rel="noopener noreferrer">
          <Button
            size="large"
            color="primary"
            variant="outlined"
            startIcon={<LockKeyhole size={18} />}
          >
            Upgrade to Pro
          </Button>
        </Link>

        <Link href="https://ship-stack-docs.vercel.app" target="_blank">
          <Button
            size="large"
            color="primary"
            variant="outlined"
            startIcon={<BookOpen size={18} />}
          >
            Documentation
          </Button>
        </Link>
      </ButtonContainer>

      <ImageContainer>
        <Image
          src={dashboardImage}
          alt="Nexus Orbit Dashboard"
          priority
          sizes="(max-width: 600px) 100vw, (max-width: 1200px) 90vw, 1024px"
          placeholder="blur"
        />
      </ImageContainer>
    </SectionHeader>
  );
}

import Image from "next/image";
import { Marquee } from "@/components/marquee";
import { SectionHeader } from "@/components/section-headers";
import { MarqueeContainer, LogoWrapper, GradientOverlay } from "./style";

const sponsors = [
  "/clients/client-logo-1.svg",
  "/clients/client-logo-2.svg",
  "/clients/client-logo-3.svg",
  "/clients/client-logo-4.svg",
  "/clients/client-logo-5.svg",
  "/clients/client-logo-6.svg"
];

export function TrustedBy() {
  return (
    <SectionHeader>
      <SectionHeader.HeaderContent>
        <SectionHeader.Heading>Trusted by</SectionHeader.Heading>
        <SectionHeader.Text>We are trusted by the world's best companies</SectionHeader.Text>
      </SectionHeader.HeaderContent>

      <SectionHeader.Content>
        <MarqueeContainer>
          <Marquee duration="40s" sx={{ gap: 4, justifyContent: "space-around" }}>
            {sponsors.map((sponsor, index) => (
              <LogoWrapper key={index}>
                <Image
                  src={sponsor}
                  alt="client logo"
                  width={160}
                  height={64}
                  style={{
                    width: "160px",
                    height: "auto",
                    objectFit: "contain"
                  }}
                />
              </LogoWrapper>
            ))}
          </Marquee>

          <GradientOverlay side="left" />
          <GradientOverlay side="right" />
        </MarqueeContainer>
      </SectionHeader.Content>
    </SectionHeader>
  );
}

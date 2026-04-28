import {
  Body,
  Container,
  Head,
  Hr,
  Html,
  Link,
  Preview,
  Section,
  Text,
  Heading
} from "@react-email/components";
import type { PropsWithChildren } from "react";
import { appConfig } from "@/config";
import { PRIMARY, GREY, WHITE } from "@/theme/palette";

interface EmailLayoutProps extends PropsWithChildren {
  previewText: string;
}

export function EmailLayout({ previewText, children }: EmailLayoutProps) {
  const fontFamily = 'Geist, "Inter", "HelveticaNeue-Light", sans-serif';

  return (
    <Html>
      <Head />
      <Preview>{previewText}</Preview>
      <Body style={{ backgroundColor: GREY[100], padding: "40px 0", fontFamily }}>
        <Container
          style={{
            margin: "0 auto",
            backgroundColor: WHITE,
            borderRadius: "12px",
            border: `1px solid ${GREY[300]}`,
            padding: "40px",
            maxWidth: "600px"
          }}
        >
          <Section style={{ textAlign: "center", marginBottom: "32px" }}>
            <Heading
              style={{
                fontSize: "24px",
                fontWeight: "800",
                color: PRIMARY.main,
                margin: "0"
              }}
            >
              {appConfig.appName}
            </Heading>
          </Section>

          <Section>{children}</Section>

          <Hr style={{ margin: "32px 0", borderTop: `1px solid ${GREY[300]}` }} />

          <Section style={{ textAlign: "center" }}>
            <Text
              style={{
                fontSize: "12px",
                lineHeight: "18px",
                color: GREY[600],
                margin: "0 0 10px"
              }}
            >
              &copy; {new Date().getFullYear()} {appConfig.appName}. All rights reserved.
            </Text>
            <Text
              style={{
                fontSize: "12px",
                color: GREY[600],
                margin: "0"
              }}
            >
              Need help? Contact{" "}
              <Link
                href={`mailto:${appConfig.resend.supportEmail}`}
                style={{ color: PRIMARY.main, textDecoration: "none", fontWeight: "600" }}
              >
                Support Team
              </Link>
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

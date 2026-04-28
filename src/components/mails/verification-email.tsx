import { Button, Section, Text } from "@react-email/components";

import { appConfig } from "@/config";
import { EmailLayout } from "./email-layout";
import { getPalette } from "@/theme/palette";

interface VerificationEmailProps {
  name?: string;
  verificationUrl: string;
}

export function VerificationEmail({ name = "there", verificationUrl }: VerificationEmailProps) {
  const themeColors = getPalette("light");

  const primaryColor = themeColors.primary.main;
  const primaryText = themeColors.text.primary;
  const secondaryText = themeColors.text.secondary;
  const buttonTextColor = themeColors.primary.contrastText;

  return (
    <EmailLayout previewText="Verify your email address">
      <Section style={{ padding: "20px 0" }}>
        <Text
          style={{
            fontSize: "18px",
            fontWeight: "600",
            color: primaryText,
            margin: "0 0 16px"
          }}
        >
          Hi {name},
        </Text>

        <Text
          style={{
            color: primaryText,
            margin: "0 0 16px",
            fontSize: "16px",
            lineHeight: "24px"
          }}
        >
          Welcome to {appConfig.appName}! Please verify your email address to complete your
          registration and access your account.
        </Text>

        <Text
          style={{
            color: primaryText,
            margin: "0 0 16px",
            fontSize: "16px",
            lineHeight: "24px"
          }}
        >
          Click the button below to verify your email address:
        </Text>

        <Section style={{ textAlign: "center", padding: "20px 0" }}>
          <Button
            href={verificationUrl}
            style={{
              backgroundColor: primaryColor,
              color: buttonTextColor,
              padding: "12px 24px",
              borderRadius: "8px",
              textDecoration: "none",
              fontWeight: "600",
              display: "inline-block"
            }}
          >
            Verify Email Address
          </Button>
        </Section>

        <Text
          style={{
            fontSize: "14px",
            color: secondaryText,
            margin: "0 0 8px"
          }}
        >
          If the button doesn't work, you can copy and paste this link into your browser:
        </Text>

        <Text
          style={{
            fontSize: "14px",
            color: primaryColor,
            wordBreak: "break-all",
            margin: "0 0 24px"
          }}
        >
          {verificationUrl}
        </Text>

        <Text
          style={{
            fontSize: "14px",
            color: secondaryText,
            lineHeight: "20px",
            margin: "0"
          }}
        >
          This verification link will expire in 24 hours. If you didn't create an account with{" "}
          {appConfig.appName}, you can safely ignore this email.
        </Text>
      </Section>
    </EmailLayout>
  );
}

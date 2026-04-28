import { Button, Section, Text } from "@react-email/components";

import { appConfig } from "@/config";
import { EmailLayout } from "./email-layout";

import { getPalette } from "@/theme/palette";

interface PasswordResetEmailProps {
  name?: string;
  resetUrl: string;
}

export function PasswordResetEmail({ name = "there", resetUrl }: PasswordResetEmailProps) {
  const themeColors = getPalette("light");

  const primaryColor = themeColors.primary.main;
  const primaryText = themeColors.text.primary;
  const secondaryText = themeColors.text.secondary;
  const buttonTextColor = themeColors.primary.contrastText;

  return (
    <EmailLayout previewText="Reset your password">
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
          We received a request to reset your password for your {appConfig.appName} account.
        </Text>

        <Text
          style={{
            color: primaryText,
            margin: "0 0 16px",
            fontSize: "16px",
            lineHeight: "24px"
          }}
        >
          Click the button below to reset your password:
        </Text>

        <Section style={{ textAlign: "center", padding: "20px 0" }}>
          <Button
            href={resetUrl}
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
            Reset Password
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
          {resetUrl}
        </Text>

        <Text
          style={{
            fontSize: "14px",
            color: secondaryText,
            lineHeight: "20px",
            margin: "0 0 8px"
          }}
        >
          This password reset link will expire in 1 hour. If you didn't request a password reset,
          you can safely ignore this email. Your password will remain unchanged.
        </Text>

        <Text
          style={{
            fontSize: "14px",
            color: secondaryText,
            margin: "0"
          }}
        >
          For security reasons, this link can only be used once.
        </Text>
      </Section>
    </EmailLayout>
  );
}

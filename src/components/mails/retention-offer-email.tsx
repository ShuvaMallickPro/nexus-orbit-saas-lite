import { Button, Section, Text } from "@react-email/components";

import { EmailLayout } from "@/components/mails/email-layout";
import { appConfig } from "@/config";
import { getPalette } from "@/theme/palette";

interface RetentionOfferEmailProps {
  name?: string;
  discountCode: string;
  discountOffer: string; // e.g., "20% off for 3 months"
  resubscribeUrl?: string; // Direct link to upgrade/resubscribe page
}

export function RetentionOfferEmail({
  name = "there",
  discountCode,
  discountOffer,
  resubscribeUrl = `${appConfig.domainUrl}/#pricing` // Default to pricing section
}: RetentionOfferEmailProps) {
  const themeColors = getPalette("light");

  const primaryColor = themeColors.primary.main;
  const primaryText = themeColors.text.primary;
  const secondaryText = themeColors.text.secondary;
  const buttonTextColor = themeColors.primary.contrastText;

  return (
    <EmailLayout previewText={`Regarding your ${appConfig.appName} subscription`}>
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
          We noticed you recently canceled your {appConfig.appName} subscription. We hope your
          experience was smooth, and we&apos;d love to learn how we can improve.
        </Text>

        <Text
          style={{
            color: primaryText,
            margin: "0 0 16px",
            fontSize: "16px",
            lineHeight: "24px"
          }}
        >
          If you have a moment, just reply to this email with what didn&apos;t work for you (or what
          you wish we had). We read every response.
        </Text>

        <Text
          style={{
            color: primaryText,
            margin: "0 0 16px",
            fontSize: "16px",
            lineHeight: "24px"
          }}
        >
          If you decide to come back, here&apos;s a thank-you discount code:
        </Text>

        <Section
          style={{
            border: `1px solid ${themeColors.divider}`,
            borderRadius: "12px",
            padding: "14px 16px",
            margin: "0 0 24px"
          }}
        >
          <Text style={{ fontSize: "14px", color: secondaryText, margin: "0 0 6px" }}>
            <strong style={{ color: primaryText }}>Code:</strong>{" "}
            <span style={{ color: primaryColor, fontWeight: 700 }}>{discountCode}</span>
          </Text>
          <Text style={{ fontSize: "14px", color: secondaryText, margin: "0" }}>
            <strong style={{ color: primaryText }}>Offer:</strong> {discountOffer}
          </Text>
        </Section>

        <Section style={{ textAlign: "center", padding: "8px 0 20px" }}>
          <Button
            href={resubscribeUrl}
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
            View Plans
          </Button>
        </Section>

        <Text
          style={{
            fontSize: "14px",
            color: secondaryText,
            margin: "0 0 8px"
          }}
        >
          If the button doesn&apos;t work, copy and paste this link into your browser:
        </Text>

        <Text
          style={{
            fontSize: "14px",
            color: primaryColor,
            wordBreak: "break-all",
            margin: "0 0 24px"
          }}
        >
          {resubscribeUrl}
        </Text>

        <Text style={{ fontSize: "14px", color: secondaryText, margin: "0 0 16px" }}>
          You received this email because you recently canceled your subscription.
        </Text>

        <Text style={{ fontSize: "14px", color: secondaryText, margin: "0" }}>
          Thanks,
          <br />
          The {appConfig.appName} Team
        </Text>
      </Section>
    </EmailLayout>
  );
}

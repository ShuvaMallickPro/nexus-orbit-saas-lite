import { Button, Section, Text } from "@react-email/components";

import { EmailLayout } from "@/components/mails/email-layout";
import { appConfig } from "@/config";
import { getPalette } from "@/theme/palette";

interface OrderConfirmationEmailProps {
  name?: string;
  planName: string;
  planPrice: number;
  orderId: string;
  paymentDate: string;
  isSubscription: boolean;
  dashboardUrl?: string;
}

export function OrderConfirmationEmail({
  name = "there",
  planName,
  planPrice,
  orderId,
  paymentDate,
  isSubscription,
  dashboardUrl = `${appConfig.domainUrl}/dashboard`
}: OrderConfirmationEmailProps) {
  const themeColors = getPalette("light");

  const primaryColor = themeColors.primary.main;
  const primaryText = themeColors.text.primary;
  const secondaryText = themeColors.text.secondary;
  const buttonTextColor = themeColors.primary.contrastText;
  const dividerColor = themeColors.divider;

  const formattedAmount = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD"
  }).format(planPrice);

  return (
    <EmailLayout previewText={`Your ${appConfig.appName} order confirmation`}>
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
          Thanks for your {isSubscription ? "subscription" : "purchase"}—your payment was processed
          successfully and your account has been upgraded.
        </Text>

        <Section
          style={{
            border: `1px solid ${dividerColor}`,
            borderRadius: "12px",
            padding: "16px",
            margin: "16px 0 24px"
          }}
        >
          <Text
            style={{
              fontSize: "14px",
              fontWeight: "600",
              color: primaryText,
              margin: "0 0 12px"
            }}
          >
            Order details
          </Text>

          <Text style={{ fontSize: "14px", color: secondaryText, margin: "0 0 6px" }}>
            <strong style={{ color: primaryText }}>Plan:</strong> {planName}
          </Text>
          <Text style={{ fontSize: "14px", color: secondaryText, margin: "0 0 6px" }}>
            <strong style={{ color: primaryText }}>Amount:</strong> {formattedAmount}
          </Text>
          <Text style={{ fontSize: "14px", color: secondaryText, margin: "0 0 6px" }}>
            <strong style={{ color: primaryText }}>Order ID:</strong> {orderId}
          </Text>
          <Text style={{ fontSize: "14px", color: secondaryText, margin: "0 0 6px" }}>
            <strong style={{ color: primaryText }}>Date:</strong> {paymentDate}
          </Text>
          <Text style={{ fontSize: "14px", color: secondaryText, margin: "0" }}>
            <strong style={{ color: primaryText }}>Type:</strong>{" "}
            {isSubscription ? "Subscription" : "One-time payment"}
          </Text>
        </Section>

        <Text
          style={{
            color: primaryText,
            margin: "0 0 16px",
            fontSize: "16px",
            lineHeight: "24px"
          }}
        >
          You can access your updated account right away from your dashboard.
        </Text>

        <Section style={{ textAlign: "center", padding: "8px 0 20px" }}>
          <Button
            href={dashboardUrl}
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
            Open Dashboard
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
          {dashboardUrl}
        </Text>

        <Text
          style={{
            fontSize: "14px",
            color: secondaryText,
            lineHeight: "20px",
            margin: "0 0 16px"
          }}
        >
          Need help? Reply to this email or contact us at{" "}
          <span style={{ color: primaryText }}>{appConfig.resend.supportEmail}</span>.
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

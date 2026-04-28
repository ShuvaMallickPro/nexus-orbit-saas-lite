import type { Metadata } from "next";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import { createMetadata } from "@/lib/metadata";
import { HeroWrapper, BlurBlob, ParagraphText, LastUpdatedDate } from "../terms/style";

export const metadata: Metadata = createMetadata({
  title: "Privacy Policy | Next.js SaaS Starter Kit Boilerplate",
  canonicalUrlRelative: "/privacy-policy"
});

export default function PrivacyPolicy() {
  const currentDate = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });

  return (
    <main>
      <HeroWrapper>
        <BlurBlob variantColor="primary" position="left" />
        <BlurBlob variantColor="secondary" position="right" />

        <Container maxWidth="md" sx={{ position: "relative", zIndex: 20 }}>
          <Typography
            variant="h2"
            align="center"
            fontWeight={800}
            sx={{
              fontSize: { xs: "2.25rem", sm: "3rem" }
            }}
          >
            Privacy Policy
          </Typography>
        </Container>
      </HeroWrapper>

      <Container maxWidth="md" sx={{ py: 6 }}>
        <LastUpdatedDate>Last Updated: {currentDate}</LastUpdatedDate>

        <ParagraphText>
          {`This Privacy Policy explains how NexusOrbit ("we," "us," or "our") collects, uses, and protects your personal and non-personal information when you use our website located at https://NexusOrbit.com (the “Website”).

By accessing or using the Website, you consent to the practices described in this Privacy Policy.

1. Information We Collect

1.1 Personal Information
When you use our Website or purchase our products, we may collect:

Name – Used to personalize communication and manage your account.
Email Address – Used for sending updates, order details, and customer support.
Payment Information – Collected through secure third-party payment processors. We do not store payment information on our servers.

1.2 Non-Personal Information
We collect non-personal data via cookies and similar technologies, including:

Browser type
Device information
IP address
Usage patterns

This helps us analyze trends, improve our services, and enhance user experience.

2. How We Use Your Information
We use the collected data for the following purposes:

Processing and fulfilling your orders
Sending confirmation emails and updates
Providing customer support
Improving website performance and service quality
Communicating important product or policy changes

3. Data Sharing and Third Parties
We do not sell, rent, or trade your personal information.

We may share your information only with trusted service providers necessary to:

Process payments
Deliver product updates
Improve user experience

All third-party partners are required to protect your information and comply with relevant data protection laws.

4. Data Security
We implement appropriate technical and organizational measures to protect your data. Sensitive information is transmitted over secure connections and stored with strong access controls.

5. Your Rights
If you are a resident of the EU or a region with similar data laws, you may:

Request access to your personal data
Request correction or deletion of your data
Object to or restrict our processing of your data
Withdraw consent at any time

To exercise these rights, contact us at support@nexusorbit.com.

6. Cookies
Cookies help us personalize your experience and collect anonymous usage data. You can control or disable cookies through your browser settings.

7. Children's Privacy
The Website is not directed at children under 13. We do not knowingly collect data from children. If you believe your child has provided personal data, contact us to have it removed.

8. Changes to This Policy
We may update this Privacy Policy to reflect changes in our practices or legal requirements. Updates will be posted here, and users may be notified via email for significant changes.

9. Contact
If you have questions or requests related to this Privacy Policy, reach out at:

Email: support@nexusorbit.com

By using NexusOrbit, you agree to the terms outlined in this Privacy Policy.`}
        </ParagraphText>
      </Container>
    </main>
  );
}

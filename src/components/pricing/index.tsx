import { appConfig, YOUR_PAYMENT_URL } from "@/config";
import { SectionHeader } from "@/components/section-headers";
import { PlansContainer } from "./style";
import { Plan } from "./type";
import { PlanCard } from "./PlanCard";

const plans: Plan[] = [
  {
    recommended: false,
    description: "Perfect for small projects",
    priceTagline: "lifetime deal",
    ...appConfig.stripe.plans[0],
    features: [
      { title: "NextJS boilerplate" },
      { title: "Resend email service" },
      { title: "Stripe payment service" },
      { title: "Social Login / Magic Link" },
      { title: "Open AI integration" },
      { title: "Cloudinary image service" },
      { title: "Other Ui tailwind library", isIncluded: false },
      { title: "No updates", isIncluded: false },
      { title: "Early access to features", isIncluded: false },
      { title: "Migration assistance", isIncluded: false }
    ]
  },
  {
    recommended: true,
    description: "Perfect for teams",
    priceTagline: "per month",
    ...appConfig.stripe.plans[1],
    features: [
      { title: "NextJS boilerplate" },
      { title: "Resend email service" },
      { title: "Stripe payment service" },
      { title: "Social Login / Magic Link" },
      { title: "Open AI integration" },
      { title: "Cloudinary image service" },
      { title: "Other Ui tailwind library", isIncluded: true },
      { title: "1 year free updates", isIncluded: true },
      { title: "Early access to features", isIncluded: false },
      { title: "Migration assistance", isIncluded: false }
    ]
  },
  {
    recommended: false,
    description: "Buy once, use forever",
    priceTagline: "once",
    ...appConfig.stripe.plans[2],
    features: [
      { title: "NextJS boilerplate" },
      { title: "Resend email service" },
      { title: "Stripe payment service" },
      { title: "Social Login / Magic Link" },
      { title: "Open AI integration" },
      { title: "Cloudinary image service" },
      { title: "Other Ui tailwind library" },
      { title: "Lifetime updates" },
      { title: "Early access to features" },
      { title: "Migration assistance" }
    ]
  }
];

export function Pricing() {
  return (
    <SectionHeader id="pricing">
      <SectionHeader.HeaderContent>
        <SectionHeader.Heading>Simple, transparent pricing</SectionHeader.Heading>
        <SectionHeader.Text>
          Start building your SaaS today with our flexible pricing options designed to scale with
          your business.
        </SectionHeader.Text>
      </SectionHeader.HeaderContent>

      <SectionHeader.Content>
        <DashboardPlans purchaseHref={YOUR_PAYMENT_URL} />
      </SectionHeader.Content>
    </SectionHeader>
  );
}

export function DashboardPlans({
  isLoggedIn = false,
  purchaseHref
}: {
  isLoggedIn?: boolean;
  purchaseHref?: string;
}) {
  return (
    <PlansContainer>
      {plans.map((plan, index) => (
        <PlanCard
          key={index}
          plan={plan}
          isLoggedIn={isLoggedIn}
          purchaseHref={purchaseHref}
        />
      ))}
    </PlansContainer>
  );
}

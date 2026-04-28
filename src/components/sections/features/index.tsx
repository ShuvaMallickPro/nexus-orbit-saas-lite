import { CheckCircle, Sparkles, type LucideIcon } from "lucide-react";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { SectionHeader } from "@/components/section-headers";
import { CheckBox, ContentSide, FeatureRow, ImageFrame, ImageSide, StyledImage } from "./style";

interface Step {
  id: number;
  title: string;
  description: string;
  Icon: LucideIcon;
  tag: string;
  image: string;
  features: string[];
}

const steps: Step[] = [
  {
    id: 1,
    title: "Discover What Inspires Engagement",
    description:
      "Don’t waste time guessing what content will work. Use real data and AI-curated insights.",
    Icon: Sparkles,
    tag: "Inspiration",
    image: "/dashboard.png",
    features: [
      "Instant Trend Discovery",
      "Access Millions of Proven Examples",
      "Engagement Pattern Analysis"
    ]
  },
  {
    id: 2,
    title: "Automate Repetitive Workflows",
    description:
      "Eliminate the busywork. Automate tasks like scheduling, publishing, and reporting.",
    Icon: Sparkles,
    tag: "Automation",
    image: "/dashboard.png",
    features: ["Build once, automate forever", "Save hours every week", "Smart notifications"]
  },
  {
    id: 3,
    title: "Plan Smarter, Ship Faster",
    description:
      "Organize your content or product roadmap with clarity. Plan, prioritize, and track everything.",
    Icon: Sparkles,
    tag: "Planning",
    image: "/dashboard.png",
    features: [
      "Visual drag-and-drop calendar",
      "Real-time team collaboration",
      "Move from plan to publish faster"
    ]
  }
];

export function Features() {
  return (
    <SectionHeader>
      <SectionHeader.HeaderContent>
        <SectionHeader.Heading>Built for teams that scale</SectionHeader.Heading>
        <SectionHeader.Text>
          A growing team doesn't need to mean growing pains. <br /> We provide privacy-first
          solutions and the right tools for every step of your journey.
        </SectionHeader.Text>
      </SectionHeader.HeaderContent>

      <SectionHeader.Content>
        <Stack spacing={10}>
          {steps.map((step, index) => {
            const isReverse = index % 2 !== 0;
            const Icon = step.Icon;

            return (
              <FeatureRow key={step.id} isReverse={isReverse}>
                <ContentSide>
                  <Stack direction="row" alignItems="center" gap={1.5} sx={{ mb: 2 }}>
                    <Icon size={20} className="icon" />

                    <Typography
                      fontWeight={700}
                      letterSpacing={1}
                      variant="subtitle2"
                      color="text.secondary"
                    >
                      {step.tag}
                    </Typography>
                  </Stack>

                  <Typography
                    variant="h3"
                    fontWeight="bold"
                    lineHeight={1.1}
                    fontSize={{ xs: "1.75rem", md: "2.5rem" }}
                    sx={{ mb: 3 }}
                  >
                    {step.title}
                  </Typography>

                  <Typography
                    variant="body1"
                    color="text.secondary"
                    fontSize="1.1rem"
                    sx={{ mb: 4 }}
                  >
                    {step.description}
                  </Typography>

                  <Stack spacing={2}>
                    {step.features.map((feature, idx) => (
                      <Stack key={idx} direction="row" alignItems="center" gap={2}>
                        <CheckBox>
                          <CheckCircle size={18} />
                        </CheckBox>

                        <Typography variant="body1" color="text.secondary">
                          {feature}
                        </Typography>
                      </Stack>
                    ))}
                  </Stack>
                </ContentSide>

                <ImageSide>
                  <ImageFrame>
                    <StyledImage src={step.image} alt={step.title} />
                  </ImageFrame>
                </ImageSide>
              </FeatureRow>
            );
          })}
        </Stack>
      </SectionHeader.Content>
    </SectionHeader>
  );
}

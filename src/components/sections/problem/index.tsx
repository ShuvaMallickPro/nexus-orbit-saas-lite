import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { Accessibility, Lightbulb, Zap, ZoomIn } from "lucide-react";
import { SectionHeader } from "@/components/section-headers";
import { ProblemsGrid, ProblemItem, IconWrapper, ActiveIndicator } from "./style";

const problems = [
  {
    icon: <Zap size={24} />,
    title: "Blazing Performance",
    description:
      "We help you deliver lightning-fast load times, optimized APIs, and edge-first deployments."
  },
  {
    icon: <Lightbulb size={24} />,
    title: "Built-In Innovation",
    description: "Stay ahead with AI scaffolding, rapid prototyping that evolve with your SaaS."
  },
  {
    icon: <ZoomIn size={24} />,
    title: "Quality First",
    description: "Scale code quality with automated tests, type safety, and monitoring"
  },
  {
    icon: <Accessibility size={24} />,
    title: "Accessible",
    description:
      "Accessible UI components with WCAG compliance and semantic best practices built-in."
  }
];

export function Problem() {
  return (
    <SectionHeader>
      <SectionHeader.HeaderContent>
        <SectionHeader.Heading>Challenges we address</SectionHeader.Heading>
        <SectionHeader.Text>
          We help you build your SaaS product faster and easier.
        </SectionHeader.Text>
      </SectionHeader.HeaderContent>

      <SectionHeader.Content>
        <ProblemsGrid>
          {problems.map((feature, index) => (
            <ProblemItem key={index}>
              <IconWrapper>{feature.icon}</IconWrapper>

              <div>
                <Box position="relative" display="inline-block">
                  <Typography variant="h5" fontWeight={600}>
                    {feature.title}
                  </Typography>

                  <ActiveIndicator />
                </Box>

                <Typography variant="body1" color="text.secondary" sx={{ mt: 1 }}>
                  {feature.description}
                </Typography>
              </div>
            </ProblemItem>
          ))}
        </ProblemsGrid>
      </SectionHeader.Content>
    </SectionHeader>
  );
}

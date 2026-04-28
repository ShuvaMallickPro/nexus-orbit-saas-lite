import { Award, Globe, TrendingUp, Users } from "lucide-react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { SectionHeader } from "@/components/section-headers";
import { StatusGrid, StatusCard, TopGradientLine, ValueText } from "./style";

const stats = [
  {
    id: 1,
    name: "Active Users",
    value: "50K+",
    icon: Users,
    description: "Monthly active users",
    trend: "+12%"
  },
  {
    id: 2,
    name: "Global Reach",
    value: "180+",
    icon: Globe,
    description: "Countries served",
    trend: "+25%"
  },
  {
    id: 3,
    name: "Success Rate",
    value: "99.9%",
    icon: TrendingUp,
    description: "Uptime guarantee",
    trend: "+0.1%"
  },
  {
    id: 4,
    name: "Awards Won",
    value: "15+",
    icon: Award,
    description: "Industry recognition",
    trend: "+5"
  }
];

export function Stats() {
  return (
    <SectionHeader>
      <SectionHeader.HeaderContent>
        <SectionHeader.Heading>Trusted by thousands of businesses worldwide</SectionHeader.Heading>
        <SectionHeader.Text>
          Where creativity and technology converge, our platform nurtures groundbreaking ideas.
        </SectionHeader.Text>
      </SectionHeader.HeaderContent>

      <SectionHeader.Content>
        <StatusGrid>
          {stats.map((stat) => {
            const IconComponent = stat.icon;

            return (
              <StatusCard key={stat.id}>
                <TopGradientLine />

                <Box mb={3}>
                  <ValueText>{stat.value}</ValueText>
                  <Typography variant="body2" color="text.secondary" mt={0.5}>
                    {stat.description}
                  </Typography>
                </Box>

                <Stack direction="row" alignItems="center" justifyContent="space-between">
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <IconComponent size={20} className="icon" />
                    <Typography variant="body2" fontWeight={500} color="text.secondary">
                      {stat.name}
                    </Typography>
                  </Stack>

                  <Stack direction="row" alignItems="center" spacing={0.5} color="success.main">
                    <TrendingUp size={12} />
                    <Typography variant="caption" fontWeight="bold">
                      {stat.trend}
                    </Typography>
                  </Stack>
                </Stack>
              </StatusCard>
            );
          })}
        </StatusGrid>
      </SectionHeader.Content>
    </SectionHeader>
  );
}

import { Star } from "lucide-react";
import { ChipWrapper, PlainCardContainer } from "./style";
import { Box, Button, CardContent, Chip, Stack, Typography } from "@mui/material";
import { Plan } from "./type";
import { FeatureItem } from "./FeatureItem";
import { PurchaseButton } from "../billing";

export function PlanCard({
  plan,
  isLoggedIn,
  purchaseHref
}: {
  plan: Plan;
  isLoggedIn: boolean;
  /** When set, skips Stripe checkout (lite landing) / বাহ্যিক চেকআউট */
  purchaseHref?: string;
}) {
  return (
    <PlainCardContainer recommended={plan.recommended}>
      {plan.recommended && (
        <ChipWrapper>
          <Chip
            size="small"
            color="primary"
            label="Recommended"
            icon={<Star size={14} fill="currentColor" style={{ marginLeft: 0 }} />}
            sx={{
              px: 2,
              fontWeight: "bold",
              height: 32,
              backgroundColor: "primary.main",
              color: "white"
            }}
          />
        </ChipWrapper>
      )}

      <CardContent sx={{ p: 3, flexGrow: 1 }}>
        <Typography
          variant="h4"
          lineHeight={1.2}
          fontWeight={700}
          color={plan.recommended ? "primary.main" : "text.primary"}
        >
          {plan.title}
        </Typography>

        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5, mb: 2 }}>
          {plan.description}
        </Typography>

        <Box display="flex" alignItems="baseline" gap={0.5} mb={2}>
          <Typography variant="h3" fontWeight={900} letterSpacing={-1}>
            ${plan.price}
          </Typography>

          <Typography
            variant="body2"
            fontWeight={500}
            color="text.secondary"
            textTransform="capitalize"
          >
            / {plan.priceTagline}
          </Typography>
        </Box>

        <Stack spacing={1} pt={1}>
          {plan.features.map((feature, index) => (
            <FeatureItem key={index} {...feature} />
          ))}
        </Stack>
      </CardContent>

      <Box p={3} pt={0}>
        {purchaseHref ? (
          <Button
            component="a"
            href={purchaseHref}
            target="_blank"
            rel="noopener noreferrer"
            fullWidth
            variant="contained"
            size="large"
            sx={{
              borderRadius: 2,
              py: 1.5,
              textTransform: "none",
              fontWeight: 700,
              fontSize: "1rem"
            }}
          >
            Get Started
          </Button>
        ) : (
          <PurchaseButton priceId={plan.priceId} isLoggedIn={isLoggedIn} />
        )}
      </Box>
    </PlainCardContainer>
  );
}

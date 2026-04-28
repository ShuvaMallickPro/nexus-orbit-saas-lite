"use client";

import { ArrowRight, Loader } from "lucide-react";
import { useCallback, useTransition } from "react";
import { toast } from "sonner";
import Button from "@mui/material/Button";
import { createCheckoutSessionAction } from "@/actions/payment-actions";
import { appConfig } from "@/config";
// import { browserConsoleError } from "@/lib/utils";

interface PurchaseButtonProps {
  priceId: string;
  isLoggedIn: boolean;
}

export function PurchaseButton({ priceId, isLoggedIn }: PurchaseButtonProps) {
  const [isPending, startTransition] = useTransition();

  const handlePurchaseClick = useCallback(() => {
    if (!isLoggedIn) {
      window.location.href = appConfig.auth.login;
      return;
    }

    startTransition(async () => {
      const result = await createCheckoutSessionAction(priceId);

      if (result.status === "success" && result.url) {
        window.location.href = result.url;
      } else {
        const message = result.message || "Failed to create checkout session";
        toast.error(message);
      }
    });
  }, [priceId, isLoggedIn]);

  return (
    <Button
      fullWidth
      variant="contained"
      size="large"
      disabled={isPending}
      onClick={handlePurchaseClick}
      startIcon={isPending ? <Loader size={16} className="animate-spin" /> : undefined}
      endIcon={!isPending ? <ArrowRight size={18} style={{ opacity: 0.8 }} /> : undefined}
      sx={{
        borderRadius: 2,
        py: 1.5,
        textTransform: "none",
        fontWeight: 700,
        fontSize: "1rem"
      }}
    >
      {isPending ? "Loading..." : "Get Started"}
    </Button>
  );
}

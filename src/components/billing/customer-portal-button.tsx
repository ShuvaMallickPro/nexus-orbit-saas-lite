"use client";

import { Loader } from "lucide-react";
import { useCallback, useTransition } from "react";
import Button from "@mui/material/Button";
import { createCustomerPortalAction } from "@/actions/payment-actions";

export function CustomerPortalButton() {
  const [isPending, startTransition] = useTransition();

  const handlePortalClick = useCallback(() => {
    startTransition(async () => {
      const result = await createCustomerPortalAction();
      if (result.status === "success" && result.url) {
        window.location.href = result.url;
      } else {
        // Intentionally silent; UI can add toast if needed.
      }
    });
  }, []);

  return (
    <Button
      variant="outlined"
      color="inherit"
      disabled={isPending}
      onClick={handlePortalClick}
      startIcon={isPending ? <Loader size={16} className="animate-spin" /> : undefined}
      sx={{ textTransform: "none", fontWeight: 500 }}
    >
      {isPending ? "Loading..." : "Manage Subscription"}
    </Button>
  );
}

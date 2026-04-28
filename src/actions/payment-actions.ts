"use server";

import { appConfig } from "@/config";
import { getCurrentUser } from "@/lib/auth";

/**
 * Creates a checkout session with Stripe and returns the checkout URL
 */
export async function createCheckoutSessionAction(priceId: string) {
  try {
    // Get the current user
    const currentUser = await getCurrentUser();
    if (!currentUser) {
      throw new Error("Unauthorized Access!");
    }

    // Find the plan with the given price ID
    const plan = appConfig.stripe.plans.find((p) => p.priceId === priceId);
    if (!plan) {
      throw new Error("Plan not found");
    }

    // Define the redirect base URL
    const redirectBaseUrl = `${appConfig.domainUrl}/dashboard`;

    await new Promise((r) => setTimeout(r, 1000));

    const checkoutUrl = appConfig.salesLink;

    // Return the checkout URL so the client can redirect to the checkout page
    return { status: "success", url: checkoutUrl };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error("Error creating Stripe checkout session:", error);
    return { status: "error", message };
  }
}

/**
 * Creates a Stripe customer portal session for the user to manage their subscription
 */
export async function createCustomerPortalAction() {
  try {
    // Get the current user
    const currentUser = await getCurrentUser();
    if (!currentUser) {
      throw new Error("Unauthorized Access!");
    }
    await new Promise((r) => setTimeout(r, 1000));

    // Return the portal URL so the client can redirect to the customer portal
    return { status: "success", url: appConfig.salesLink };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error("Error creating Stripe customer portal session:", message);
    return { status: "error", message };
  }
}

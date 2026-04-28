export type User = {
  id: string;
  name: string | null;
  email: string | null;
  image: string | null;

  emailVerified: Date | null;
  createdAt: Date;

  /** Admin-only (premium) */
  isAdmin?: boolean;

  /** Stripe-related (premium) */
  customerId?: string | null;
  priceId?: string | null;
  hasAccess?: boolean;
  subscribedAt?: Date | null;
  cancelAtPeriodEnd?: Date | null;
};

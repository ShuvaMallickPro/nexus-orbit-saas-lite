interface Feature {
  title: string;
  isIncluded?: boolean;
}

interface Plan {
  title: string;
  price: number;
  priceId: string;
  description: string;
  priceTagline: string;
  recommended: boolean;
  features: Feature[];
}

export type { Feature, Plan };

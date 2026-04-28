export type MockUser = {
  id: string;
  name: string;
  email: string;
  image: string;
  emailVerified: Date;
  createdAt: Date;

  customerId?: string | null;
  priceId?: string | null;
  hasAccess: boolean;
  subscribedAt?: Date | null;
  cancelAtPeriodEnd?: Date | null;
};

export const MOCK_USER: MockUser = {
  id: "demo-user",
  name: "Demo User",
  email: "demo@example.com",
  image: "/avatar.png",
  emailVerified: new Date(),
  createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2),
  hasAccess: false,
  customerId: null,
  priceId: null,
  subscribedAt: null,
  cancelAtPeriodEnd: null
};

export type MockSession = { user: Pick<MockUser, "id" | "name" | "email" | "image"> };

export async function auth(): Promise<MockSession> {
  return {
    user: {
      id: MOCK_USER.id,
      name: MOCK_USER.name,
      email: MOCK_USER.email,
      image: MOCK_USER.image
    }
  };
}

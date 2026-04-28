"use client";

import * as React from "react";
import { MOCK_USER } from "@/lib/auth/auth";

export type AuthUser = {
  name: string;
  email: string;
  image: string;
};

type AuthContextValue = {
  user: AuthUser;
  isAuthenticated: boolean;
};

const AuthContext = React.createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated] = React.useState(true);

  const value = React.useMemo<AuthContextValue>(
    () => ({
      isAuthenticated,
      user: {
        name: MOCK_USER.name,
        email: MOCK_USER.email,
        image: MOCK_USER.image
      }
    }),
    [isAuthenticated]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = React.useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
}


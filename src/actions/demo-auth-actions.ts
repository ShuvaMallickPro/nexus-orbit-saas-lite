"use server";

import { cookies } from "next/headers";

const COOKIE_NAME = "demo_auth";

export async function loginDemoAction(_: { email: string; password: string }) {
  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, "1", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7 // 7 days
  });

  return { status: "success" as const };
}

export async function logoutDemoAction() {
  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0
  });

  return { status: "success" as const };
}

export async function isDemoAuthenticated() {
  const cookieStore = await cookies();
  return cookieStore.get(COOKIE_NAME)?.value === "1";
}


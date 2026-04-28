import { redirect } from "next/navigation";
import type { PropsWithChildren } from "react";

import { DashboardLayout } from "@/components/layouts/dashboard";
import { appConfig } from "@/config";
import { getCurrentUser } from "@/lib/auth";

/** Skip DB access during `next build` (e.g. Vercel); render only at request time. */
export const dynamic = "force-dynamic";

export default async function Layout({ children }: PropsWithChildren) {
  const currentUser = await getCurrentUser();
  if (!currentUser) {
    redirect(appConfig.auth.login);
  }
  return (
    <>
      <DashboardLayout>{children}</DashboardLayout>
    </>
  );
}

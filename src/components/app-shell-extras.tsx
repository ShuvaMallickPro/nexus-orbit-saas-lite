"use client";

import dynamic from "next/dynamic";

const NextTopLoader = dynamic(() => import("nextjs-toploader"), {
  ssr: false
});

const Toaster = dynamic(() => import("sonner").then((mod) => mod.Toaster), { ssr: false });

export function AppShellExtras() {
  return (
    <>
      <NextTopLoader height={2} shadow={false} showSpinner={false} color="#FA541C" />
      <Toaster richColors position="bottom-right" />
    </>
  );
}

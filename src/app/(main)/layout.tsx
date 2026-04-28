import type { PropsWithChildren } from "react";
import MainLayout from "@/components/layouts/main";

export default function HomeLayout({ children }: PropsWithChildren) {
  return <MainLayout>{children}</MainLayout>;
}

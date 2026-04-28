import MainLayout from "@/components/layouts/main";
import { HomeLanding } from "@/components/HomeLanding";

export default async function Home() {
  return (
    <MainLayout>
      <HomeLanding />
    </MainLayout>
  );
}

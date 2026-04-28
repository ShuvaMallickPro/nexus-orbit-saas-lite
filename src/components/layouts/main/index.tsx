import { Fragment, type PropsWithChildren } from "react";
import Header from "./header";
import Footer from "./footer";
import { getCurrentUser } from "@/lib/auth";

export default async function MainLayout({ children }: PropsWithChildren) {
  const currentUser = await getCurrentUser();

  return (
    <Fragment>
      <Header currentUser={currentUser} />
      {children}
      <Footer />
    </Fragment>
  );
}

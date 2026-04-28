import type { PropsWithChildren } from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import { Sidebar, SidebarInset, SidebarProvider } from "./sidebar";
import { Header } from "./header";
import { NavUser } from "./header/navUser/nav-user";

export function DashboardLayout({ children }: PropsWithChildren) {
  return (
    <SidebarProvider>
      <Sidebar />

      <SidebarInset>
        <Header navUserSlot={<NavUser />} />

        <Container maxWidth="lg">
          <Box py={5}>{children}</Box>
        </Container>
      </SidebarInset>
    </SidebarProvider>
  );
}

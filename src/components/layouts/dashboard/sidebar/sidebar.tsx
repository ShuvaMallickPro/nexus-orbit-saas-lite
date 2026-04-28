import Link from "next/link";
import Image from "next/image";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { SidebarFooter } from "./sidebar-footer";
import { SidebarContent } from "./sidebar-content";
import { SidebarNav } from "./sidebar-nav";

import NexusLogo from "@/public/nexus-logo.svg";

export function Sidebar() {
  return (
    <SidebarContent>
      <SidebarLogo />

      <Box
        gap={1}
        flex={1}
        overflow="auto"
        minHeight={0}
        display="flex"
        flexDirection="column"
        p={{ xs: 0.5, mb: 1 }}
      >
        <SidebarNav />
      </Box>

      <SidebarFooter />
    </SidebarContent>
  );
}

function SidebarLogo() {
  return (
    <Link href="/">
      <Box display="flex" alignItems="center" gap={1} px={2.1} py={3}>
        <Box
          display="flex"
          alignItems="center"
          justifyContent="center"
          width={25}
          height={25}
          overflow="hidden"
        >
          <Image src={NexusLogo} alt="NexusOrbit" style={{ width: "100%", height: "auto" }} />
        </Box>

        <Typography variant="h5" fontWeight={800} noWrap lineHeight={1}>
          Nexus
        </Typography>
      </Box>
    </Link>
  );
}

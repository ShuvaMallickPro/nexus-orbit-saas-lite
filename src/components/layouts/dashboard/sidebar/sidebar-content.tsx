"use client";

import { type PropsWithChildren } from "react";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import { styled } from "@mui/material/styles";
import { useSidebar } from "./sidebar-provider";
import { SIDEBAR_WIDTH } from "./constants";

const StyledAside = styled("aside", {
  shouldForwardProp: (prop) => prop !== "collapsed"
})<{ collapsed: boolean }>(({ theme, collapsed }) => ({
  top: 0,
  left: 0,
  height: "100vh",
  position: "fixed",
  zIndex: theme.zIndex.drawer,
  backgroundColor: theme.palette.background.paper,
  borderRight: `1px solid ${theme.palette.divider}`,
  width: SIDEBAR_WIDTH,
  ...(collapsed && { left: -SIDEBAR_WIDTH }),
  transition: theme.transitions.create("left", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.enteringScreen
  }),
  display: "flex",
  flexDirection: "column",
  overflowX: "hidden"
}));

export function SidebarContent({ children }: PropsWithChildren) {
  const { isMobile, collapsed } = useSidebar();

  if (isMobile) {
    return <SidebarDrawer>{children}</SidebarDrawer>;
  }

  return <StyledAside collapsed={collapsed}>{children}</StyledAside>;
}

function SidebarDrawer({ children }: PropsWithChildren) {
  const { openDrawer, handleCloseDrawer } = useSidebar();

  return (
    <Drawer
      anchor="left"
      open={openDrawer}
      onClose={handleCloseDrawer}
      slotProps={{
        paper: {
          sx: {
            width: SIDEBAR_WIDTH,
            borderRight: 1,
            borderColor: "divider"
          }
        }
      }}
    >
      <Box height="100%" display="flex" flexDirection="column">
        {children}
      </Box>
    </Drawer>
  );
}

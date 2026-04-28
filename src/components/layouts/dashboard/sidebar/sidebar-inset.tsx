"use client";

import { type PropsWithChildren } from "react";
import { styled } from "@mui/material/styles";
import { useSidebar } from "./sidebar-provider";
import { SIDEBAR_WIDTH } from "./constants";

const MainContent = styled("main", {
  shouldForwardProp: (prop) => prop !== "collapsed"
})<{ collapsed: boolean }>(({ collapsed, theme }) => ({
  transition: "padding-left 0.3s ease",
  backgroundColor: theme.palette.background.default,
  paddingLeft: collapsed ? 0 : SIDEBAR_WIDTH,
  [theme.breakpoints.down("md")]: {
    paddingLeft: 0
  }
}));

export function SidebarInset({ children }: PropsWithChildren) {
  const { collapsed } = useSidebar();

  return <MainContent collapsed={collapsed}>{children}</MainContent>;
}

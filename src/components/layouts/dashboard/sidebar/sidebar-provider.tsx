"use client";

import {
  createContext,
  useState,
  useCallback,
  useEffect,
  useMemo,
  useContext,
  PropsWithChildren
} from "react";
import { Theme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";

export interface SidebarContextProps {
  isMobile: boolean;
  collapsed: boolean;
  openDrawer: boolean;
  toggleSidebar: () => void;
  handleCloseDrawer: () => void;
}

export const SidebarContext = createContext<SidebarContextProps | null>(null);

export function SidebarProvider({ children }: PropsWithChildren) {
  const isMobile = useMediaQuery((theme: Theme) => theme.breakpoints.down("md"));
  const [collapsed, setCollapsed] = useState(false);
  const [openDrawer, setOpenDrawer] = useState(false);

  const toggleSidebar = useCallback(() => {
    if (isMobile) {
      setOpenDrawer((prev) => !prev);
    } else {
      setCollapsed((prev) => !prev);
    }
  }, [isMobile]);

  const handleCloseDrawer = useCallback(() => {
    setOpenDrawer(false);
  }, []);

  useEffect(() => {
    if (!isMobile) {
      queueMicrotask(() => setOpenDrawer(false));
    }
  }, [isMobile]);

  const contextValue = useMemo<SidebarContextProps>(
    () => ({
      collapsed,
      isMobile,
      openDrawer,
      toggleSidebar,
      handleCloseDrawer
    }),
    [collapsed, isMobile, openDrawer, toggleSidebar, handleCloseDrawer]
  );

  return <SidebarContext value={contextValue}>{children}</SidebarContext>;
}

export function useSidebar() {
  const context = useContext(SidebarContext);
  if (!context) {
    throw new Error("useSidebar must be used within a SidebarProvider.");
  }

  return context;
}

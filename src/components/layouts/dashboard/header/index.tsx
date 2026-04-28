"use client";

import type { ReactNode } from "react";
import { PanelLeft, PanelRight } from "lucide-react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import IconButton from "@mui/material/IconButton";
import { alpha } from "@mui/material/styles";
import { CommandMenu } from "@/components/command-menu";
import { ModeToggle } from "@/components/mode-toggle";
import { useSidebar } from "@/components/layouts/dashboard/sidebar";

interface HeaderProps {
  navUserSlot?: ReactNode;
}

export function Header({ navUserSlot }: HeaderProps) {
  const { collapsed, toggleSidebar } = useSidebar();

  return (
    <Box
      component="header"
      position="sticky"
      top={0}
      zIndex={50}
      sx={(theme) => ({
        bgcolor: alpha(theme.palette.background.default, 0.4),
        backdropFilter: "blur(4px)",
        borderBottom: `1px solid ${theme.palette.divider}`
      })}
    >
      <Container
        maxWidth="lg"
        disableGutters={false}
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          py: 2
        }}
      >
        <Box display="flex" flexGrow={1} alignItems="center" gap={2}>
          <Box
            display="flex"
            alignItems="center"
            justifyContent="center"
            width={32}
            height={32}
            color="text.secondary"
            sx={{
              "& svg": {
                width: 20,
                height: 20
              }
            }}
          >
            <IconButton size="small" onClick={() => toggleSidebar()}>
              {collapsed ? <PanelLeft /> : <PanelRight />}
            </IconButton>
          </Box>

          <CommandMenu />
        </Box>

        <Box display="flex" alignItems="center" gap={2}>
          <ModeToggle />
          {navUserSlot}
        </Box>
      </Container>
    </Box>
  );
}

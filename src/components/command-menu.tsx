"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  CircleAlert,
  CreditCard,
  Laptop,
  LayoutDashboard,
  Moon,
  Search,
  Settings,
  Sun,
  type LucideIcon
} from "lucide-react";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import InputBase from "@mui/material/InputBase";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import ListSubheader from "@mui/material/ListSubheader";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import { alpha } from "@mui/material/styles";
import { useSettings } from "@/hooks/use-settings";
import type { Theme } from "@/app/types";

const commandMenuItems = [
  {
    id: 1,
    title: "Recent",
    navGroup: [
      { id: 11, title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
      { id: 12, title: "General", url: "/dashboard/general", icon: Settings },
      { id: 13, title: "Billing", url: "/dashboard/billing", icon: CreditCard },
      { id: 14, title: "Danger", url: "/dashboard/delete", icon: CircleAlert }
    ]
  }
];

const themeItems = [
  { id: "t1", title: "Light", value: "light", icon: Sun },
  { id: "t2", title: "Dark", value: "dark", icon: Moon },
  { id: "t3", title: "System", value: "system", icon: Laptop }
];

export function CommandMenu() {
  const router = useRouter();
  const { setTheme } = useSettings();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const runCommand = useCallback((command: () => void) => {
    setOpen(false);
    command();
  }, []);

  const filteredNav = commandMenuItems
    .map((group) => ({
      ...group,
      navGroup: group.navGroup.filter((item) =>
        item.title.toLowerCase().includes(query.toLowerCase())
      )
    }))
    .filter((group) => group.navGroup.length > 0);

  const filteredThemes = themeItems.filter((item) =>
    item.title.toLowerCase().includes(query.toLowerCase())
  );

  const hasResults = filteredNav.length > 0 || filteredThemes.length > 0;

  return (
    <>
      <Button
        variant="outlined"
        onClick={() => setOpen(true)}
        sx={(theme) => ({
          justifyContent: "flex-start",
          color: "text.secondary",
          bgcolor: alpha(theme.palette.action.active, 0.05),
          border: 1,
          borderColor: "divider",
          textTransform: "none",
          height: 36,
          px: 1.5,
          width: "100%",
          maxWidth: { xs: "100%", md: 250, lg: 320 },
          boxShadow: "none",
          "&:hover": {
            bgcolor: alpha(theme.palette.action.active, 0.1) // bg-muted/50
          }
        })}
      >
        <Search size={16} style={{ opacity: 0.5, marginRight: 8 }} />
        <Typography variant="body2" color="text.secondary">
          Search...
        </Typography>

        <Box
          component="kbd"
          sx={{
            ml: "auto",
            pointerEvents: "none",
            display: { xs: "none", sm: "flex" },
            alignItems: "center",
            height: 20,
            gap: 0.5,
            borderRadius: 0.5,
            border: 1,
            borderColor: "divider",
            bgcolor: "action.selected",
            px: 0.75,
            fontFamily: "monospace",
            fontSize: "10px",
            fontWeight: 700
          }}
        >
          <span style={{ fontSize: "12px" }}>⌘</span>K
        </Box>
      </Button>

      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        fullWidth
        maxWidth="sm"
        slotProps={{
          paper: {
            sx: {
              borderRadius: 2,
              overflow: "hidden",
              backgroundImage: "none",
              mt: 2,
              verticalAlign: "top"
            }
          }
        }}
        sx={{
          "& .MuiDialog-container": {
            alignItems: "flex-start",
            pt: 8
          }
        }}
      >
        <Box
          display="flex"
          alignItems="center"
          px={2}
          py={1.5}
          borderBottom={1}
          borderColor="divider"
        >
          <Search size={18} style={{ opacity: 0.5, marginRight: 12 }} />
          <InputBase
            placeholder="Type a command or search..."
            fullWidth
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            sx={{ fontSize: "0.875rem" }}
          />
        </Box>

        <DialogContent sx={{ p: 0, height: 320, overflowY: "auto" }}>
          <List disablePadding>
            {!hasResults && (
              <Box
                py={6}
                display="flex"
                flexDirection="column"
                alignItems="center"
                textAlign="center"
                color="text.secondary"
              >
                <Search size={32} style={{ opacity: 0.2, marginBottom: 8 }} />
                <Typography variant="body2" fontWeight={500}>
                  No results found
                </Typography>
                <Typography variant="caption">Try a different search term.</Typography>
              </Box>
            )}

            {filteredNav.map((group) => (
              <Box key={group.id}>
                <ListSubheader
                  sx={{ lineHeight: "32px", fontSize: "0.75rem", bgcolor: "transparent" }}
                >
                  {group.title}
                </ListSubheader>
                {group.navGroup.map((nav) => (
                  <ListItem key={nav.id} disablePadding>
                    <ListItemButton
                      onClick={() => runCommand(() => router.push(nav.url))}
                      sx={{ mx: 1, borderRadius: 1, py: 0.75 }}
                    >
                      <ListItemIcon sx={{ minWidth: 32 }}>
                        <nav.icon size={16} style={{ opacity: 0.7 }} />
                      </ListItemIcon>
                      <ListItemText
                        primary={nav.title}
                        primaryTypographyProps={{ fontSize: "0.875rem" }}
                      />
                    </ListItemButton>
                  </ListItem>
                ))}
              </Box>
            ))}

            {filteredNav.length > 0 && filteredThemes.length > 0 && <Divider sx={{ my: 1 }} />}

            {filteredThemes.length > 0 && (
              <Box>
                <ListSubheader
                  sx={{ lineHeight: "32px", fontSize: "0.75rem", bgcolor: "transparent" }}
                >
                  Theme
                </ListSubheader>
                {filteredThemes.map((item) => (
                  <ListItem key={item.id} disablePadding>
                    <ListItemButton
                      onClick={() =>
                        runCommand(() => {
                          if (item.value === "system") {
                            const prefersDark = window.matchMedia(
                              "(prefers-color-scheme: dark)"
                            ).matches;
                            setTheme(prefersDark ? "dark" : "light");
                          } else {
                            setTheme(item.value as Theme);
                          }
                        })
                      }
                      sx={{ mx: 1, borderRadius: 1, py: 0.75 }}
                    >
                      <ListItemIcon sx={{ minWidth: 32 }}>
                        <item.icon size={16} style={{ opacity: 0.7 }} />
                      </ListItemIcon>
                      <ListItemText
                        primary={item.title}
                        slotProps={{ primary: { fontSize: "0.875rem" } }}
                      />
                    </ListItemButton>
                  </ListItem>
                ))}
              </Box>
            )}
          </List>
        </DialogContent>
      </Dialog>
    </>
  );
}

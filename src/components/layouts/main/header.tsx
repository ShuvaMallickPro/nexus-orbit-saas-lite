"use client";

import { useState } from "react";
import Link from "next/link";

import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import Container from "@mui/material/Container";
import Button from "@mui/material/Button";
import useScrollTrigger from "@mui/material/useScrollTrigger";
import Drawer from "@mui/material/Drawer";
import Divider from "@mui/material/Divider";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";

import Logo from "@/components/logo";
import { ModeToggle } from "@/components/mode-toggle";
import { User } from "@/types/user";

const headerMenu = [
  { id: 1, name: "Pricing", href: "#pricing" },
  { id: 2, name: "Features", href: "#features" },
  { id: 3, name: "FAQ", href: "#faq" },
  { id: 4, name: "Wall of Love", href: "#wall-of-love" }
];

export default function Header({ currentUser }: { currentUser: User | null }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const trigger = useScrollTrigger({
    disableHysteresis: true,
    threshold: 0
  });

  return (
    <AppBar
      position="sticky"
      elevation={trigger ? 3 : 0}
      sx={{
        backgroundColor: "background.paper",
        borderBottom: trigger ? 0 : 1,
        borderColor: "divider"
      }}
    >
      <Container>
        <Toolbar disableGutters sx={{ justifyContent: "space-between", height: 72 }}>
          <Logo />

          <Box display={{ xs: "none", md: "flex" }} gap={1} alignItems="center">
            {headerMenu.map((menu) => (
              <Button
                key={menu.id}
                variant="text"
                component={Link}
                href={menu.href}
                sx={{
                  color: "text.primary",
                  textAlign: "center",
                  "&:hover": {
                    color: "primary.main",
                    backgroundColor: "transparent"
                  }
                }}
              >
                {menu.name}
              </Button>
            ))}
          </Box>

          <Box display={{ xs: "none", md: "flex" }} gap={1} alignItems="center">
            <ModeToggle />

            {currentUser ? (
              <Button fullWidth component={Link} href="/dashboard" variant="contained">
                Dashboard
              </Button>
            ) : (
              <>
                <Button fullWidth component={Link} href="/login" variant="text">
                  Log in
                </Button>

                <Button fullWidth component={Link} href="/register" variant="contained">
                  Register
                </Button>
              </>
            )}
          </Box>

          {/* BURGER ICON */}
          <Box display={{ xs: "flex", md: "none" }} alignItems="center" gap={1}>
            <IconButton edge="end" aria-label="open drawer" onClick={handleDrawerToggle}>
              <MenuIcon />
            </IconButton>
          </Box>
        </Toolbar>
      </Container>

      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        sx={{
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: 260,
            boxSizing: "border-box"
          }
        }}
      >
        <Box p={2}>
          <Logo />
        </Box>

        <Divider />

        <List component="nav" aria-labelledby="mobile-navbar">
          {headerMenu.map((menu) => (
            <ListItem key={menu.id} disablePadding>
              <ListItemButton component={Link} href={menu.href} onClick={handleDrawerToggle}>
                <ListItemText primary={menu.name} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>

        <Box p={2} mt="auto">
          {currentUser ? (
            <Button fullWidth variant="contained" component={Link} href="#">
              Dashboard
            </Button>
          ) : (
            <Box display="flex" flexDirection="column" gap={1}>
              <Button fullWidth variant="outlined" component={Link} href="/login">
                Log in
              </Button>

              <Button fullWidth variant="contained" component={Link} href="/register">
                Get Started
              </Button>
            </Box>
          )}
        </Box>
      </Drawer>
    </AppBar>
  );
}

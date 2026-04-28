"use client";

import { useState } from "react";
import Link from "next/link";
import { CreditCard, Home, Sparkles, UserRound } from "lucide-react";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import { SignOutButton } from "@/components/auth/sign-out-button";
import { appConfig } from "@/config";

type User = {
  name?: string | null;
  email?: string | null;
  image?: string | null;
  hasAccess?: boolean;
};

const NavMenuItems = [
  { id: 1, icon: Home, title: "Dashboard", url: "/dashboard" },
  { id: 2, icon: UserRound, title: "Account", url: "/dashboard/general" },
  { id: 3, icon: CreditCard, title: "Billing", url: "/dashboard/billing" }
];

export function UserMenu({ currentUser }: { currentUser: User }) {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const avatarFallback = currentUser.email?.charAt(0)?.toUpperCase();

  return (
    <>
      <IconButton
        onClick={handleClick}
        size="small"
        aria-controls={open ? "account-menu" : undefined}
        aria-haspopup="true"
        aria-expanded={open ? "true" : undefined}
        sx={{ borderRadius: 1 }}
      >
        <Avatar
          src={currentUser.image || undefined}
          alt={currentUser.name || "User"}
          slotProps={{ img: { referrerPolicy: "no-referrer" } }}
          sx={{ width: 32, height: 32, borderRadius: 1 }}
        >
          {avatarFallback}
        </Avatar>
      </IconButton>

      <Menu
        anchorEl={anchorEl}
        id="account-menu"
        open={open}
        onClose={handleClose}
        onClick={handleClose}
        transformOrigin={{ horizontal: "right", vertical: "top" }}
        anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
        slotProps={{
          paper: {
            elevation: 3,
            sx: {
              minWidth: 240,
              mt: 1,
              borderRadius: 2,
              overflow: "visible"
            }
          }
        }}
      >
        <Box px={2} py={1.5}>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Avatar
              src={currentUser.image || undefined}
              alt={currentUser.name || "User"}
              sx={{ width: 32, height: 32, borderRadius: 1 }}
            >
              {avatarFallback}
            </Avatar>

            <Box minWidth={0} flex={1}>
              <Typography variant="subtitle2" fontWeight={600} noWrap>
                {currentUser.name}
              </Typography>
              <Typography variant="caption" color="text.secondary" noWrap display="block">
                {currentUser.email}
              </Typography>
            </Box>
          </Stack>
        </Box>

        {!currentUser?.hasAccess && (
          <Box>
            <Divider sx={{ my: 1 }} />
            <MenuItem
              component={Link}
              href={appConfig.salesLink}
              target="_blank"
              rel="noopener noreferrer"
              disableRipple
            >
              <ListItemIcon>
                <Sparkles size={16} color="#FA541C" />
              </ListItemIcon>
              <ListItemText
                primary="Upgrade to Pro"
                slotProps={{
                  primary: {
                    color: "primary.main",
                    fontWeight: 500,
                    fontSize: "0.875rem"
                  }
                }}
              />
            </MenuItem>
          </Box>
        )}

        <Divider sx={{ my: 1 }} />

        {NavMenuItems.map((item) => (
          <MenuItem key={item.id} component={Link} href={item.url}>
            <ListItemIcon>
              <item.icon size={16} />
            </ListItemIcon>
            <ListItemText primary={item.title} primaryTypographyProps={{ fontSize: "0.875rem" }} />
          </MenuItem>
        ))}

        <Divider sx={{ my: 1 }} />

        <Box px={1}>
          <SignOutButton />
        </Box>
      </Menu>
    </>
  );
}

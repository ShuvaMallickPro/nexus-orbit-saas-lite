"use client";

import { useCallback, type PropsWithChildren } from "react";
import { LogOut } from "lucide-react";
import MenuItem from "@mui/material/MenuItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import { logoutDemoAction } from "@/actions/demo-auth-actions";

export function SignOutButton({ children }: PropsWithChildren) {
  const handleSignOut = useCallback(async () => {
    await logoutDemoAction();
    window.location.href = "/login";
  }, []);

  return (
    <MenuItem
      onClick={handleSignOut}
      sx={{
        color: "error.main",
        py: 1,

        "& .MuiListItemIcon-root": {
          color: "error.main",
          minWidth: 32
        }
      }}
    >
      <ListItemIcon>
        <LogOut size={16} />
      </ListItemIcon>

      <ListItemText
        primary={children || "Log out"}
        slotProps={{ primary: { variant: "body2", fontWeight: 500 } }}
      />
    </MenuItem>
  );
}

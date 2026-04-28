import Link from "next/link";
import { usePathname } from "next/navigation";
import { ListItem, ListItemButton, ListItemIcon, ListItemText } from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";
import { useSidebar } from "../sidebar-provider";
import { NavItem } from "./navigation";
import { checkIsActive } from "./utils";
import Box from "@mui/material/Box";
import { ProBadge } from "@/components/lite/ProBadge";

interface NavButtonProps {
  item: NavItem;
  nested?: boolean;
  onProClick?: () => void;
}

export function NavButton({ item, nested = false, onProClick }: NavButtonProps) {
  const pathname = usePathname();
  const theme = useTheme();
  const { handleCloseDrawer } = useSidebar();

  const isActive = checkIsActive(pathname, item);

  return (
    <ListItem disablePadding sx={{ display: "block", mb: 0.5 }}>
      <ListItemButton
        component={Link}
        href={item.url}
        onClick={(event) => {
          if (item.isPro) {
            event.preventDefault();
            onProClick?.();
            return;
          }
          handleCloseDrawer();
        }}
        selected={isActive}
        sx={{
          minHeight: 36,
          borderRadius: 1,
          mx: 0.5,
          py: 0.875,
          pl: nested ? 3.5 : 0.5,
          pr: 0.5,
          gap: 0.5,
          color: "text.secondary",
          "&.Mui-selected": {
            bgcolor: alpha(theme.palette.primary.main, 0.08),
            color: "primary.main",
            fontWeight: 600,
            "& .lucide": { color: "primary.main" },
            "&:hover": { bgcolor: alpha(theme.palette.primary.main, 0.12) }
          }
        }}
      >
        {item.icon && (
          <ListItemIcon
            sx={{
              minWidth: 32,
              color: isActive ? "inherit" : "text.secondary",
              position: "relative",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              ...(nested && {
                "&::after": {
                  content: '""',
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%) scale(1)",
                  width: "10px",
                  height: "10px",
                  background: alpha(
                    isActive ? theme.palette.primary.main : theme.palette.text.secondary,
                    0.2
                  ),
                  borderRadius: "8px",
                  transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
                  pointerEvents: "none"
                }
              })
            }}
          >
            <item.icon size={nested ? 24 : 16} />
          </ListItemIcon>
        )}
        <ListItemText
          primary={item.title}
          slotProps={{
            primary: {
              fontSize: "0.875rem",
              fontWeight: isActive ? 600 : 500
            }
          }}
        />

        {item.isPro ? (
          <Box ml="auto" mr={0.25} display="flex" alignItems="center">
            <ProBadge />
          </Box>
        ) : null}
      </ListItemButton>
    </ListItem>
  );
}

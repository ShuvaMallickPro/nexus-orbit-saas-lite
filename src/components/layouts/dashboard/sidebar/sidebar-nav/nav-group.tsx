import { useState } from "react";
import { usePathname } from "next/navigation";
import { ChevronRight } from "lucide-react";
import {
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Collapse
} from "@mui/material";
import { NavItem } from "./navigation";
import { checkIsActive } from "./utils";
import { NavButton } from "./nav-button";
import { alpha, useTheme } from "@mui/material/styles";

interface NavGroupProps {
  item: NavItem;
  onProClick?: () => void;
}

export function NavGroup({ item, onProClick }: NavGroupProps) {
  const pathname = usePathname();
  const isActive = checkIsActive(pathname, item);
  const [open, setOpen] = useState(isActive);
  const theme = useTheme();

  return (
    <>
      <ListItem disablePadding sx={{ display: "block", mb: 0.5 }}>
        <ListItemButton
          onClick={() => setOpen(!open)}
          sx={{
            minHeight: 36,
            borderRadius: 1,
            mx: 0.5,
            py: 0.5,
            pl: 1.4,
            pr: 0.5,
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
            <ListItemIcon sx={{ minWidth: 29, color: "inherit" }}>
              <item.icon size={16} />
            </ListItemIcon>
          )}
          <ListItemText
            primary={item.title}
            slotProps={{ primary: { fontSize: "0.875rem", fontWeight: 500 } }}
          />
          <ChevronRight
            size={16}
            style={{
              transform: open ? "rotate(90deg)" : "rotate(0deg)",
              transition: "transform 0.2s"
            }}
          />
        </ListItemButton>
      </ListItem>

      <Collapse in={open} timeout="auto" unmountOnExit>
        <List component="div" disablePadding>
          {item.children?.map((child) => (
            <NavButton key={child.title} item={child} nested onProClick={onProClick} />
          ))}
        </List>
      </Collapse>
    </>
  );
}

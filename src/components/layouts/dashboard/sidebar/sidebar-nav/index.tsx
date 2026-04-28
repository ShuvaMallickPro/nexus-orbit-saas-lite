"use client";

import { useState } from "react";
import List from "@mui/material/List";
import ListSubheader from "@mui/material/ListSubheader";
import { NavGroup } from "./nav-group";
import { NavButton } from "./nav-button";
import { NAVIGATION } from "./navigation";
import { PremiumModal } from "@/components/lite/PremiumModal";

export function SidebarNav() {
  const [premiumOpen, setPremiumOpen] = useState(false);

  return (
    <>
      <nav>
        {NAVIGATION.map((section, index) => (
          <List key={index} disablePadding sx={{ mb: 0 }}>
            {section.title && (
              <ListSubheader
                sx={{
                  mt: 2,
                  fontWeight: 500,
                  lineHeight: "32px",
                  fontSize: "0.75rem",
                  letterSpacing: "0.5px",
                  bgcolor: "transparent",
                  textTransform: "uppercase"
                }}
              >
                {section.title}
              </ListSubheader>
            )}

            {section.items.map((item) => {
              if (item.children) {
                return (
                  <NavGroup
                    key={item.title}
                    item={item}
                    onProClick={() => setPremiumOpen(true)}
                  />
                );
              }

              return (
                <NavButton
                  key={item.title}
                  item={item}
                  onProClick={() => setPremiumOpen(true)}
                />
              );
            })}
          </List>
        ))}
      </nav>

      <PremiumModal open={premiumOpen} onClose={() => setPremiumOpen(false)} />
    </>
  );
}

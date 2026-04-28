"use client";

import Chip from "@mui/material/Chip";

export function ProBadge() {
  return (
    <Chip
      label="PRO"
      color="primary"
      size="small"
      variant="filled"
      sx={{ height: 20, fontSize: "0.7rem", fontWeight: 800, borderRadius: 1 }}
    />
  );
}


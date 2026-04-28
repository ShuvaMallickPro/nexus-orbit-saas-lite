"use client";

import { styled } from "@mui/material/styles";

export const PlainCardContainer = styled("div", {
  shouldForwardProp: (prop) => prop !== "recommended"
})<{ recommended: boolean }>(({ theme, recommended }) => ({
  height: "100%",
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  borderRadius: "1.5rem",
  position: "relative",
  overflow: "visible",
  boxShadow: "none",
  transition: "all 0.3s ease",
  border: `2px solid ${theme.palette.divider}`,

  ...(recommended && {
    border: `2.5px solid ${theme.palette.primary.main}`,
    boxShadow: theme.shadows[3]
  }),

  "&:hover": {
    borderColor: theme.palette.primary.main,
    transform: "translateY(-4px)",
    boxShadow: theme.shadows[3]
  }
}));

export const ChipWrapper = styled("div")(() => ({
  position: "absolute",
  top: -16,
  left: "50%",
  transform: "translateX(-50%)",
  zIndex: 1
}));

export const PlansContainer = styled("div")(({ theme }) => ({
  display: "grid",
  width: "100%",
  maxWidth: theme.breakpoints.values.lg,
  gap: theme.spacing(3),
  gridTemplateColumns: "1fr",
  [theme.breakpoints.up("md")]: {
    gridTemplateColumns: "repeat(3, 1fr)"
  },
  marginInline: "auto"
}));

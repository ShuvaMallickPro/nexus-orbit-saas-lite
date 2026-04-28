"use client";

import { styled, alpha } from "@mui/material/styles";

export const ProblemsGrid = styled("div")(({ theme }) => ({
  display: "grid",
  gap: theme.spacing(4),
  gridTemplateColumns: "1fr",
  [theme.breakpoints.up("md")]: {
    gridTemplateColumns: "1fr 1fr"
  },
  [theme.breakpoints.up("lg")]: {
    gridTemplateColumns: "1fr 1fr 1fr 1fr"
  }
}));

export const ProblemItem = styled("div")(({ theme }) => ({
  position: "relative",
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(2),
  [theme.breakpoints.up("md")]: {
    display: "block",
    borderLeft: `1px dashed ${theme.palette.divider}`,
    paddingLeft: theme.spacing(3),
    paddingVertical: theme.spacing(2)
  }
}));

export const IconWrapper = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  flexShrink: 0,
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha(theme.palette.primary.main, 0.1),
  color: theme.palette.primary.main,
  width: 40,
  height: 40,
  [theme.breakpoints.up("md")]: {
    width: 48,
    height: 48,
    marginBottom: theme.spacing(2)
  }
}));

export const ActiveIndicator = styled("div")(({ theme }) => ({
  display: "none",
  [theme.breakpoints.up("md")]: {
    display: "block",
    position: "absolute",
    left: -26,
    top: "50%",
    transform: "translateY(-50%)",
    width: 2,
    height: 24,
    backgroundColor: theme.palette.primary.main
  }
}));

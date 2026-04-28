"use client";

import { styled } from "@mui/material/styles";

export const StatusGrid = styled("div")(({ theme }) => ({
  display: "grid",
  gap: theme.spacing(3),
  gridTemplateColumns: "1fr",
  [theme.breakpoints.up("sm")]: {
    gridTemplateColumns: "repeat(2, 1fr)"
  },
  [theme.breakpoints.up("lg")]: {
    gridTemplateColumns: "repeat(4, 1fr)"
  }
}));

export const StatusCard = styled("div")(({ theme }) => ({
  position: "relative",
  overflow: "hidden",
  borderRadius: Number(theme.shape.borderRadius) * 2,
  border: `1px solid ${theme.palette.divider}`,
  backgroundColor: theme.palette.background.paper,
  transition: "all 0.3s ease",
  padding: theme.spacing(3),
  "&:hover": {
    borderColor: theme.palette.primary.main,
    transform: "translateY(-2px)"
  },
  "& .icon": {
    color: theme.palette.primary.main
  }
}));

export const TopGradientLine = styled("div")(({ theme }) => ({
  top: 0,
  left: 0,
  right: 0,
  display: "flex",
  position: "absolute",
  justifyContent: "center",
  "&::after": {
    content: '""',
    width: "75%",
    height: "2px",
    background: `linear-gradient(90deg, transparent, ${theme.palette.primary.main}, transparent)`
  }
}));

export const ValueText = styled("h4")(({ theme }) => ({
  margin: 0,
  lineHeight: 1,
  fontSize: "2rem",
  fontFamily: "var(--font-geist-mono)",
  fontWeight: "bold",
  letterSpacing: "-0.02em",
  color: theme.palette.text.primary
}));

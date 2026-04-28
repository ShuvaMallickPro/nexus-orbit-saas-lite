"use client";

import { styled } from "@mui/material/styles";
import Card from "@mui/material/Card";

export const StatsGrid = styled("div")(({ theme }) => ({
  display: "grid",
  gap: theme.spacing(3),
  marginBottom: theme.spacing(4),
  gridTemplateColumns: "1fr",

  [theme.breakpoints.up("md")]: {
    gridTemplateColumns: "repeat(2, 1fr)"
  },
  [theme.breakpoints.up("xl")]: {
    gridTemplateColumns: "repeat(4, 1fr)"
  }
}));

export const DashboardCard = styled(Card)(({}) => ({
  height: "100%",
  display: "flex",
  flexDirection: "column"
}));

export const StatValue = styled("div")(({ theme }) => ({
  fontSize: "1.5rem",
  lineHeight: 1,
  fontWeight: 700,
  marginBottom: theme.spacing(1)
}));

export const TrendBadge = styled("span")(({ theme }) => ({
  display: "inline-flex",
  alignItems: "center",
  gap: theme.spacing(0.5),
  fontSize: theme.typography.body2.fontSize,
  color: theme.palette.text.secondary,
  "& .lucide.lucide-trending-up.icon": {
    color: theme.palette.success.main,
    marginLeft: theme.spacing(0)
  }
}));

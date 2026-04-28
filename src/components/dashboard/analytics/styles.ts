"use client";

import { alpha, styled } from "@mui/material/styles";
import Card from "@mui/material/Card";

export const BottomGrid = styled("div")(({ theme }) => ({
  marginTop: theme.spacing(4),
  display: "grid",
  gap: theme.spacing(3),
  gridTemplateColumns: "1fr",

  [theme.breakpoints.up("md")]: {
    gridTemplateColumns: "repeat(2, 1fr)"
  },
  [theme.breakpoints.up("lg")]: {
    gridTemplateColumns: "repeat(3, 1fr)"
  }
}));

export const DashboardCard = styled(Card)(({ theme }) => ({
  height: "100%",
  display: "flex",
  flexDirection: "column"
}));

export const PlanItem = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(2),
  padding: theme.spacing(2, 3),
  borderBottom: `1px dashed ${alpha(theme.palette.divider, 0.3)}`,
  transition: "background-color 0.15s ease",

  "&:last-child": {
    borderBottom: "none"
  },

  "&:hover": {
    backgroundColor: alpha(theme.palette.primary.main, 0.03)
  }
}));

export const PlanAccent = styled("span", {
  shouldForwardProp: (prop) => prop !== "color"
})<{ color: string }>(({ color }) => ({
  width: 3,
  height: 32,
  borderRadius: 2,
  flexShrink: 0,
  backgroundColor: color
}));

export const PlanLabel = styled("span")(({ theme }) => ({
  flex: 1,
  fontSize: theme.typography.body2.fontSize,
  fontWeight: 500,
  color: theme.palette.text.primary
}));

export const PlanCount = styled("span")(({ theme }) => ({
  fontSize: theme.typography.body2.fontSize,
  fontWeight: 600,
  padding: theme.spacing(0.475, 1),
  borderRadius: 99,
  backgroundColor: alpha(theme.palette.primary.main, 0.1),
  color: theme.palette.primary.main,
  minWidth: 28,
  textAlign: "center"
}));

export const MetricCountStyled = styled("span", {
  shouldForwardProp: (prop) => prop !== "color"
})<{ color: string }>(({ theme, color }) => ({
  fontSize: theme.typography.body2.fontSize,
  fontWeight: 600,
  padding: theme.spacing(0.475, 1),
  borderRadius: 99,
  backgroundColor: alpha(color, 0.1),
  color,
  minWidth: 28,
  textAlign: "center"
}));

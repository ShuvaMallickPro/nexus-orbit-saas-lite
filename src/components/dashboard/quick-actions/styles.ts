// "use client";

import { alpha, styled } from "@mui/material/styles";
import Card from "@mui/material/Card";

export const DashboardCard = styled(Card)(({}) => ({
  height: "100%",
  display: "flex",
  flexDirection: "column"
}));

export const ActionTile = styled("button")(({ theme }) => ({
  display: "flex",
  flexDirection: "row",
  alignItems: "center",
  gap: theme.spacing(1.5),
  width: "100%",
  padding: theme.spacing(1.5, 2),
  borderRadius: 12,
  border: "none",
  background: alpha(theme.palette.primary.main, 0.06),
  color: theme.palette.text.primary,
  cursor: "pointer",
  transition: "all 0.2s ease",

  "&:hover": {
    background: alpha(theme.palette.primary.main, 0.12),
    transform: "translateY(-2px)",
    boxShadow: theme.shadows[1]
  },

  "&:active": {
    transform: "translateY(0)"
  }
}));

export const ActionIconWrap = styled("span")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: 40,
  height: 40,
  borderRadius: 10,
  backgroundColor: alpha(theme.palette.primary.main, 0.12),
  color: theme.palette.primary.main
}));

"use client";

import { styled } from "@mui/material/styles";
import Card from "@mui/material/Card";

export const UserRow = styled("div", {
  shouldForwardProp: (prop) => prop !== "isOdd"
})<{ isOdd?: boolean }>(({ theme, isOdd }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: theme.spacing(1.5, 2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: isOdd ? theme.palette.action.hover : "transparent"
}));

export const DashboardCard = styled(Card)(({}) => ({
  height: "100%",
  display: "flex",
  flexDirection: "column"
}));

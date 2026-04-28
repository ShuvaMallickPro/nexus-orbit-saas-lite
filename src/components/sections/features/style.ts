"use client";

import { styled, alpha } from "@mui/material/styles";

export const FeatureRow = styled("div", {
  shouldForwardProp: (prop) => prop !== "isReverse"
})<{ isReverse: boolean }>(({ theme, isReverse }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: theme.spacing(6),

  [theme.breakpoints.up("md")]: {
    gap: theme.spacing(8),
    flexDirection: "row",
    ...(isReverse && {
      flexDirection: "row-reverse"
    })
  }
}));

export const ContentSide = styled("div")(({ theme }) => ({
  width: "100%",
  [theme.breakpoints.up("md")]: {
    width: "50%",
    padding: theme.spacing(2)
  },
  ".icon": {
    color: theme.palette.primary.main
  },
  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(2)
  }
}));

export const ImageSide = styled("div")(({ theme }) => ({
  width: "100%",
  padding: theme.spacing(2),
  [theme.breakpoints.up("md")]: {
    width: "50%"
  }
}));

export const ImageFrame = styled("div")(({ theme }) => ({
  position: "relative",
  padding: theme.spacing(1),
  "&::before, &::after": {
    content: '""',
    position: "absolute",
    inset: 0,
    border: `1px solid ${theme.palette.divider}`,
    zIndex: 0
  },
  "&::before": {
    transform: "scaleX(1.1)",
    borderLeft: "none",
    borderRight: "none"
  },
  "&::after": {
    transform: "scaleY(1.1)",
    borderTop: "none",
    borderBottom: "none"
  }
}));

export const StyledImage = styled("img")(({ theme }) => ({
  width: "100%",
  height: "auto",
  display: "block",
  boxShadow: theme.shadows[2]
}));

export const CheckBox = styled("div")(({ theme }) => ({
  width: 36,
  height: 36,
  borderRadius: theme.shape.borderRadius,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  flexShrink: 0,
  backgroundColor: alpha(theme.palette.primary.main, 0.1),
  color: theme.palette.primary.main
}));

"use client";

import { styled } from "@mui/material/styles";

export const MarqueeContainer = styled("div")(({ theme }) => ({
  backgroundColor: theme.palette.background.default,
  position: "relative",
  height: "100%",
  width: "100%",
  overflow: "hidden",
  borderRadius: Number(theme.shape.borderRadius) * 2,
  paddingTop: theme.spacing(2),
  paddingBottom: theme.spacing(2)
}));

export const LogoWrapper = styled("div")(({ theme }) => ({
  width: 160,
  height: 64,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  paddingLeft: theme.spacing(2.5),
  paddingRight: theme.spacing(2.5),
  filter: theme.palette.mode === "dark" ? "invert(1)" : "none",
  opacity: 0.8,
  transition: "opacity 0.3s",
  "&:hover": { opacity: 1 }
}));

interface GradientOverlayProps {
  side: "left" | "right";
}

export const GradientOverlay = styled("div", {
  shouldForwardProp: (propName) => propName !== "side"
})<GradientOverlayProps>(({ theme, side }) => ({
  position: "absolute",
  top: 0,
  bottom: 0,
  width: "33%",
  pointerEvents: "none",
  zIndex: 1,
  ...(side === "left"
    ? {
        left: 0,
        background: `linear-gradient(to right, ${theme.palette.background.default}, transparent)`
      }
    : {
        right: 0,
        background: `linear-gradient(to left, ${theme.palette.background.default}, transparent)`
      })
}));

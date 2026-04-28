"use client";

import { styled } from "@mui/material/styles";

export const HeroWrapper = styled("div")(({ theme }) => ({
  position: "relative",
  overflow: "hidden",
  paddingTop: theme.spacing(10),
  paddingBottom: theme.spacing(10),
  [theme.breakpoints.up("sm")]: {
    paddingTop: theme.spacing(16),
    paddingBottom: theme.spacing(16)
  }
}));

export const BlurBlob = styled("div", {
  shouldForwardProp: (prop) => prop !== "variantColor" && prop !== "position"
})<{ variantColor: "primary" | "secondary"; position: "left" | "right" }>(
  ({ theme, variantColor, position }) => ({
    position: "absolute",
    height: "33%",
    width: "33%",
    opacity: 0.3,
    filter: "blur(200px)",
    backgroundColor: theme.palette[variantColor].main,
    ...(position === "left" ? { top: 0, left: "25%" } : { bottom: 0, right: "25%" })
  })
);

export const ParagraphText = styled("pre")(({ theme }) => ({
  fontFamily: theme.typography.fontFamily,
  lineHeight: 1.8,
  whiteSpace: "pre-wrap",
  color: theme.palette.text.secondary,
  margin: 0,
  fontSize: "1rem"
}));

export const LastUpdatedDate = styled("p")(({ theme }) => ({
  marginBottom: theme.spacing(2),
  color: theme.palette.text.primary,
  fontWeight: 500
}));

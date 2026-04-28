"use client";

import { styled, alpha } from "@mui/material/styles";

export const AnnouncementContainer = styled("div")(({ theme }) => ({
  width: "fit-content",
  marginInline: "auto",
  marginBottom: theme.spacing(1),
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  gap: theme.spacing(1),
  padding: theme.spacing(0.5, 2, 0.5, 0.5),
  borderRadius: theme.spacing(50),
  textDecoration: "none",
  border: `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
  backgroundColor: alpha(theme.palette.primary.main, 0.05)
}));

export const ButtonContainer = styled("div")(({ theme }) => ({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  gap: theme.spacing(2),
  marginBottom: theme.spacing(8),
  [theme.breakpoints.down("sm")]: {
    flexDirection: "column",

    "& > a": {
      width: "70%",
      textAlign: "center",
      marginInline: "auto"
    },
    "& .MuiButton-root": { width: "100%" }
  }
}));

export const ImageContainer = styled("div")(({ theme }) => ({
  maxWidth: "1024px",
  borderRadius: "2rem",
  marginInline: "auto",
  padding: theme.spacing(1),
  boxShadow: theme.shadows[4],
  backdropFilter: "blur(10px)",
  border: `1px solid ${theme.palette.divider}`,
  backgroundColor: alpha(theme.palette.background.paper, 0.5),
  "& img": {
    width: "100%",
    height: "auto",
    borderRadius: "1.5rem"
  }
}));

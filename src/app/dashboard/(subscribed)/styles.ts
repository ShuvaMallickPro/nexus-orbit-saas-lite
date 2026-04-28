"use client";

import { styled } from "@mui/material/styles";

export const MainGrid = styled("div")(({ theme }) => ({
  display: "grid",
  gap: theme.spacing(3),
  gridTemplateColumns: "1fr",

  [theme.breakpoints.up("lg")]: {
    gridTemplateColumns: "2fr 1fr"
  }
}));

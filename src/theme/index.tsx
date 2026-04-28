"use client";

import React, { type PropsWithChildren } from "react";
// MUI
import CssBaseline from "@mui/material/CssBaseline";
import GlobalStyles from "@mui/material/GlobalStyles";
import { createTheme, ThemeProvider as MUIThemeProvider } from "@mui/material/styles";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
// COMPONENTS
import { getPalette } from "@/theme/palette";
import { getShadows } from "@/theme/shadows";
import { globalStyles } from "@/theme/styles";
import { typography } from "@/theme/typography";
import { components } from "@/theme/components";
import { useSettings } from "@/hooks/use-settings";

export function ThemeProvider({ children }: PropsWithChildren) {
  const { theme: themeMode, direction } = useSettings();

  const theme = createTheme({
    direction,
    typography,
    shape: { borderRadius: 8 },
    palette: getPalette(themeMode),
    shadows: getShadows(themeMode)
  });

  // override mui components
  theme.components = components(theme);

  return (
    <AppRouterCacheProvider>
      <LocalizationProvider dateAdapter={AdapterDateFns}>
        <MUIThemeProvider theme={theme}>
          <CssBaseline />
          <GlobalStyles styles={globalStyles} />
          {children}
        </MUIThemeProvider>
      </LocalizationProvider>
    </AppRouterCacheProvider>
  );
}

import { alpha } from "@mui/material/styles";

export type ColorSchema = "primary" | "secondary" | "info" | "success" | "warning" | "error";

declare module "@mui/material/styles" {
  interface SimplePaletteColorOptions {
    lighter: string;
    darker: string;
  }

  interface PaletteColor {
    lighter: string;
    darker: string;
  }
}

export const WHITE = "#FFFFFF";
export const BLACK = "#000000";

export const GREY = {
  50: WHITE,
  100: "#F9FAFB",
  200: "#F4F6F8",
  300: "#DFE3E8",
  400: "#C4CDD5",
  500: "#919EAB",
  600: "#637381",
  700: "#454F5B",
  800: "#212B36",
  900: "#161C24"
};

export const PRIMARY = {
  lighter: "#FEE9D1",
  light: "#FDAB76",
  main: "#FA541C",
  dark: "#B3200E",
  darker: "#770508",
  contrastText: WHITE
};

const SECONDARY = {
  lighter: "#E6DBFE",
  light: "#B195FE",
  main: "#754FFE",
  dark: "#4027B6",
  darker: "#1C0F79",
  contrastText: WHITE
};

const INFO = {
  lighter: "#CAFDF5",
  light: "#61F3F3",
  main: "#00B8D9",
  dark: "#006C9C",
  darker: "#003768",
  contrastText: WHITE
};

const SUCCESS = {
  lighter: "#D8FBDE",
  light: "#86E8AB",
  main: "#36B37E",
  dark: "#1B806A",
  darker: "#0A5554",
  contrastText: WHITE
};

const WARNING = {
  lighter: "#FFF5CC",
  light: "#FFD666",
  main: "#FFAB00",
  dark: "#B76E00",
  darker: "#7A4100",
  contrastText: GREY[800]
};

const ERROR = {
  lighter: "#FFE7E7",
  light: "#FF9999",
  main: "#FF4444",
  dark: "#CC0000",
  darker: "#990000",
  contrastText: WHITE
};

const COMMON = {
  info: INFO,
  grey: GREY,
  error: ERROR,
  primary: PRIMARY,
  success: SUCCESS,
  warning: WARNING,
  secondary: SECONDARY,
  common: { black: BLACK, white: WHITE },
  action: {
    hoverOpacity: 0.08,
    disabledOpacity: 0.48,
    hover: alpha(GREY[500], 0.08),
    focus: alpha(GREY[500], 0.24),
    disabled: alpha(GREY[500], 0.8),
    selected: alpha(GREY[500], 0.16),
    disabledBackground: alpha(GREY[500], 0.24)
  }
};

// MAIN FUNCTION
export function getPalette(mode: "light" | "dark") {
  const light = {
    ...COMMON,
    mode: "light",
    action: { ...COMMON.action, active: GREY[600] },
    background: { paper: GREY[100], default: WHITE },
    divider: alpha(GREY[500], 0.18),
    text: {
      primary: GREY[800],
      secondary: GREY[600],
      disabled: GREY[500],
      divider: alpha(GREY[500], 0.08)
    }
  } as const;

  const dark = {
    ...COMMON,
    mode: "dark",
    action: { ...COMMON.action, active: GREY[500] },
    background: {
      default: "#040a1a",
      paper: "#030711"
      // paper: GREY[800],
      // default: GREY[900]
    },
    divider: alpha(GREY[500], 0.12),
    text: {
      primary: WHITE,
      secondary: GREY[500],
      disabled: GREY[600],
      divider: alpha(GREY[500], 0.12)
    }
  } as const;

  return mode === "light" ? light : dark;
}

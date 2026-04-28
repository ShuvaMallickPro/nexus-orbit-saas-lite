import { alpha, type Theme } from "@mui/material/styles";

export default function Chip(theme: Theme) {
  return {
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 99,
          fontSize: "0.75rem",
          fontWeight: 600,
          letterSpacing: "0.01em",
          padding: theme.spacing(0.5, 1.25),
          height: "auto",
          "& .MuiChip-label": {
            padding: 0
          },
          "& .MuiChip-icon": {
            color: "inherit",
            marginLeft: theme.spacing(1),
            marginRight: theme.spacing(0.5)
          }
        },
        sizeSmall: {
          fontSize: "0.75rem",
          padding: theme.spacing(0.375, 1.5)
        },
        colorDefault: {
          backgroundColor: alpha(theme.palette.text.secondary, 0.2),
          color: theme.palette.text.secondary
        },
        colorPrimary: {
          backgroundColor: alpha(theme.palette.primary.main, 0.2),
          color: theme.palette.primary.main
        },
        colorSecondary: {
          backgroundColor: alpha(theme.palette.secondary.main, 0.2),
          color: theme.palette.secondary.main
        },
        colorSuccess: {
          backgroundColor: alpha(theme.palette.success.main, 0.2),
          color: theme.palette.success.main
        },
        colorError: {
          backgroundColor: alpha(theme.palette.error.main, 0.2),
          color: theme.palette.error.main
        },
        colorInfo: {
          backgroundColor: alpha(theme.palette.info.main, 0.2),
          color: theme.palette.info.main
        },
        colorWarning: {
          backgroundColor: alpha(theme.palette.warning.main, 0.2),
          color: theme.palette.warning.main
        }
      }
    }
  };
}

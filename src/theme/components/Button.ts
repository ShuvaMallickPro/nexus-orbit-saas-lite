import { alpha, type Theme } from "@mui/material/styles";

const BUTTON_RADIUS = 8;

export default function Button(theme: Theme) {
  const isLight = theme.palette.mode === "light";

  return {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          textTransform: "capitalize",
          fontWeight: 500,
          transition: "background-color 0.2s ease, border-color 0.2s ease"
        },
        sizeSmall: { height: 30, fontSize: 13, borderRadius: 6 },
        sizeMedium: { height: 38, borderRadius: BUTTON_RADIUS },
        sizeLarge: { height: 48, fontSize: 15, borderRadius: BUTTON_RADIUS },

        containedInherit: {
          color: theme.palette.common.white,
          backgroundColor: theme.palette.grey[800],
          "&:hover": { backgroundColor: theme.palette.grey[700] },
          ...theme.applyStyles("dark", {
            color: theme.palette.grey[800],
            backgroundColor: theme.palette.common.white,
            "&:hover": { backgroundColor: theme.palette.grey[400] }
          })
        },

        textInherit: {
          "&:hover": {
            backgroundColor: theme.palette.action.hover
          }
        },

        outlined: {
          borderWidth: 1,
          "&:hover": {
            borderWidth: 1,
            backgroundColor: isLight
              ? alpha(theme.palette.grey[500], 0.06)
              : alpha(theme.palette.grey[500], 0.1)
          },
          "&.Mui-disabled": { borderWidth: 1 }
        },

        outlinedPrimary: {
          borderColor: alpha(theme.palette.primary.main, 0.5),
          "&:hover": {
            borderColor: theme.palette.primary.main,
            backgroundColor: alpha(theme.palette.primary.main, 0.06)
          }
        },

        outlinedSecondary: {
          borderColor: alpha(theme.palette.secondary.main, 0.5),
          "&:hover": {
            borderColor: theme.palette.secondary.main,
            backgroundColor: alpha(theme.palette.secondary.main, 0.06)
          }
        },

        outlinedError: {
          borderColor: alpha(theme.palette.error.main, 0.5),
          "&:hover": {
            borderColor: theme.palette.error.main,
            backgroundColor: alpha(theme.palette.error.main, 0.06)
          }
        },

        outlinedInherit: {
          borderColor: isLight
            ? alpha(theme.palette.grey[500], 0.24)
            : alpha(theme.palette.grey[500], 0.3),
          "&:hover": {
            borderColor: alpha(theme.palette.grey[500], 0.4),
            backgroundColor: isLight
              ? alpha(theme.palette.grey[500], 0.06)
              : alpha(theme.palette.grey[500], 0.1)
          }
        }
      }
    }
  };
}

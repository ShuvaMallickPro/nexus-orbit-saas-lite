import { Theme } from "@mui/material/styles";

export default function Card(theme: Theme) {
  return {
    MuiCard: {
      styleOverrides: {
        root: {
          zIndex: 0,
          position: "relative",
          boxShadow: theme.shadows[1],
          border: `1px solid ${theme.palette.divider}`,
          backgroundColor: theme.palette.background.default,
          borderRadius: Number(theme.shape.borderRadius) * 1.5
        }
      }
    },
    MuiCardHeader: {
      defaultProps: {
        slotProps: {
          title: {
            variant: "h6",
            fontWeight: 600,
            fontSize: "1.125rem",
            fontFamily: theme.typography.fontFamily
          },
          subheader: {
            variant: "body2",
            color: "text.secondary",
            sx: { marginTop: theme.spacing(0.5) }
          }
        }
      },
      styleOverrides: {
        root: { padding: theme.spacing(3, 3, 2) },
        title: {
          fontFamily: theme.typography.fontFamily,
          fontSize: theme.typography.subtitle1.fontSize,
          fontWeight: 600
        }
      }
    },
    MuiCardContent: {
      styleOverrides: {
        root: {
          padding: theme.spacing(3),
          "&:last-child": {
            paddingBottom: undefined
          }
        }
      }
    }
  };
}

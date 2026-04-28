import { alpha, type Theme } from "@mui/material/styles";

const INPUT_RADIUS = 8;
const INPUT_PADDING = { x: 14, y: 14 };

export default function Input(theme: Theme) {
  const isLight = theme.palette.mode === "light";
  const borderColor = isLight
    ? alpha(theme.palette.grey[500], 0.2)
    : alpha(theme.palette.grey[500], 0.25);
  const hoverBg = isLight
    ? alpha(theme.palette.grey[500], 0.06)
    : alpha(theme.palette.grey[500], 0.1);
  const focusBg = isLight
    ? alpha(theme.palette.grey[500], 0.08)
    : alpha(theme.palette.grey[500], 0.14);
  const filledBg = isLight
    ? alpha(theme.palette.grey[500], 0.06)
    : alpha(theme.palette.grey[500], 0.08);

  return {
    MuiInputBase: {
      styleOverrides: {
        root: {
          ...theme.typography.body2,
          transition: "background-color 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease",
          "&.Mui-disabled": {
            "& svg": {
              color: theme.palette.text.disabled
            }
          }
        },
        input: {
          "&::placeholder": {
            opacity: 1,
            color: theme.palette.text.disabled
          },
          "&:focus": {
            boxShadow: "none",
            outline: "none"
          }
        }
      }
    },

    MuiInputLabel: {
      styleOverrides: {
        root: {
          fontWeight: 500,
          transition: "color 0.2s ease, transform 0.2s ease"
        },
        shrink: {
          fontWeight: 500
        }
      }
    },

    MuiInput: {
      styleOverrides: {
        underline: {
          "&:before": {
            borderBottomColor: alpha(theme.palette.grey[500], 0.32)
          },
          "&:after": {
            borderBottomColor: theme.palette.primary.main
          }
        }
      }
    },

    MuiTextField: {
      defaultProps: {
        variant: "filled",
        size: "medium"
      },
      styleOverrides: {
        root: {
          "& .MuiInputLabel-root.Mui-focused": {
            color: theme.palette.text.primary
          },
          "& .MuiFormHelperText-root": {
            marginTop: 6,
            ...theme.typography.caption,
            color: theme.palette.text.secondary
          }
        }
      }
    },

    MuiFilledInput: {
      defaultProps: { disableUnderline: true },
      styleOverrides: {
        root: {
          borderRadius: INPUT_RADIUS,
          backgroundColor: filledBg,
          paddingLeft: INPUT_PADDING.x,
          paddingRight: INPUT_PADDING.x,
          transition: "background-color 0.2s ease, box-shadow 0.2s ease",
          "&:hover": {
            backgroundColor: hoverBg
          },
          "&.Mui-error": {
            backgroundColor: alpha(theme.palette.error.main, 0.06),
            "&:hover": { backgroundColor: alpha(theme.palette.error.main, 0.1) },
            "&.Mui-focused": { backgroundColor: alpha(theme.palette.error.main, 0.08) }
          },
          "&.Mui-focused": {
            backgroundColor: focusBg,
            boxShadow: `0 0 0 1px ${alpha(theme.palette.primary.main, 0.2)}`
          },
          "&.Mui-disabled": {
            backgroundColor: theme.palette.action.disabledBackground
          }
        },
        input: {
          paddingTop: 28,
          paddingBottom: 8
        }
      }
    },

    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: INPUT_RADIUS,
          transition: "border-color 0.2s ease, box-shadow 0.2s ease",
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor,
            borderWidth: 1,
            transition: "border-color 0.2s ease"
          },
          "&:hover": {
            "& .MuiOutlinedInput-notchedOutline": {
              borderColor: isLight
                ? alpha(theme.palette.grey[500], 0.35)
                : alpha(theme.palette.grey[500], 0.4)
            }
          },
          "&.Mui-focused": {
            "& .MuiOutlinedInput-notchedOutline": {
              borderColor: theme.palette.primary.main,
              borderWidth: 1.5,
              boxShadow: `0 0 0 3px ${alpha(theme.palette.primary.main, 0.12)}`
            }
          },
          "&.Mui-error": {
            "& .MuiOutlinedInput-notchedOutline": {
              borderColor: theme.palette.error.main
            },
            "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
              boxShadow: `0 0 0 3px ${alpha(theme.palette.error.main, 0.12)}`
            }
          },
          "&.Mui-disabled": {
            "& .MuiOutlinedInput-notchedOutline": {
              borderColor: theme.palette.action.disabledBackground
            }
          }
        },
        input: {
          padding: `${INPUT_PADDING.y}px ${INPUT_PADDING.x}px`
        }
      }
    }
  };
}

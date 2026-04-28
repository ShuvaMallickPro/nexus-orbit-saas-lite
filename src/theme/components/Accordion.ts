import { type Theme } from "@mui/material/styles";

export default function Accordion(theme: Theme) {
  return {
    MuiAccordion: {
      defaultProps: {
        elevation: 0
      },
      styleOverrides: {
        root: {
          marginBottom: theme.spacing(1.5),
          "&:before": { display: "none" },
          "&:last-of-type": { marginBottom: 0 }
        }
      }
    }
  };
}

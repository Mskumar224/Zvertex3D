import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#147ead", dark: "#10678f", contrastText: "#ffffff" },
    secondary: { main: "#18394d" },
    background: { default: "#f7fafc", paper: "#ffffff" },
    text: { primary: "#142b3b", secondary: "#5c7180" },
  },
  shape: { borderRadius: 7 },
  typography: {
    fontFamily: 'Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif',
    button: { textTransform: "none", fontWeight: 700 },
  },
  components: {
    MuiButton: { defaultProps: { disableElevation: true }, styleOverrides: { root: { borderRadius: 6 } } },
    MuiCssBaseline: { styleOverrides: { body: { margin: 0, backgroundColor: "#f7fafc" } } },
  },
});

export default theme;

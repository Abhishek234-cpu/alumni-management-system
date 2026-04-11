import { createTheme } from '@mui/material/styles';


const theme = createTheme({
  palette: {
    primary: {
      main: "#7b2ff7",
      light: "#a685fa",
      dark: "#4f1c8f",
      contrastText: "#fff",
    },
    secondary: {
      main: "#4facfe",
      light: "#8fd3fe",
      dark: "#005b96",
      contrastText: "#fff",
    },
    background: {
      default: "#f5f6fa",
      paper: "#fff",
    },
    gradient: "linear-gradient(135deg, #7b2ff7 0%, #4facfe 100%)",
  },
  shape: {
    borderRadius: 20,
  },
  typography: {
    fontFamily: "'Inter', 'Roboto', 'Helvetica', 'Arial', sans-serif",
    h1: { fontWeight: 700 },
    h2: { fontWeight: 700 },
    h3: { fontWeight: 700 },
    h4: { fontWeight: 700 },
    h5: { fontWeight: 700 },
    h6: { fontWeight: 700 },
    button: { fontWeight: 600 },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 999,
          background: "linear-gradient(90deg, #7b2ff7 0%, #4facfe 100%)",
          color: "#fff",
          fontWeight: 600,
          boxShadow: "0 4px 16px 0 rgba(123, 47, 242, 0.12)",
          transition: "background 0.3s, box-shadow 0.2s, transform 0.2s",
          "&:hover": {
            background: "linear-gradient(90deg, #4facfe 0%, #7b2ff7 100%)",
            boxShadow: "0 8px 24px 0 rgba(30, 144, 255, 0.18)",
            transform: "translateY(-2px) scale(1.03)",
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 20,
          boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.18)",
          background: "#fff",
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          borderRadius: 999,
          background: "#f5f6fa",
        },
      },
    },
    MuiInputBase: {
      styleOverrides: {
        root: {
          borderRadius: 999,
          background: "#f5f6fa",
        },
        input: {
          padding: "0.8rem 2.5rem 0.8rem 2.8rem",
        },
      },
    },
  },
});

export default theme;

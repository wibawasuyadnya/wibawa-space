import { ReactNode } from 'react';
import { Card } from '@mui/material';
import { createTheme, ThemeProvider } from '@mui/material/styles';

const theme = createTheme({
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          height: "250px",
          backgroundColor: "var(--clr-primary)",
          borderRadius: "10px",
          borderColor: "var(--clr-border-card)",
          "&:hover": {
            background: "var(--clr-gradient-hover)",
            boxShadow: "0 0 15px 1px rgba(0,0,0,0.18)",
          },
          "@media (max-width: 600px)": {
            height: "100%",
          },
        },
      },
    },
  },
});

interface CardMuiProps {
  children?: ReactNode;
}

const CardMui = ({ children }: CardMuiProps) => {
  return (
    <ThemeProvider theme={theme}>
      <Card variant="outlined">
        {children}
      </Card>
    </ThemeProvider>
  );
};

export { CardMui };

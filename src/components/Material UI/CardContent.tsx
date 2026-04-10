import { ReactNode } from 'react';
import { CardContent } from '@mui/material';
import { createTheme, ThemeProvider } from '@mui/material/styles';

const theme = createTheme({
  components: {
    MuiCardContent: {
      styleOverrides: {
        root: {
          "&:last-child": {
            padding: "16px",
            display: "flex",
            gap: "20px",
            flexDirection: "column",
            justifyContent: "center",
          },
        },
      },
    },
  },
});

interface CardContentMuiProps {
  children?: ReactNode;
}

const CardContentMui = ({ children }: CardContentMuiProps) => {
  return (
    <ThemeProvider theme={theme}>
      <CardContent>{children}</CardContent>
    </ThemeProvider>
  );
};

export { CardContentMui };

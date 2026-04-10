import React, { forwardRef, ReactNode } from 'react';
import { Button, SxProps, Theme } from '@mui/material';
import { createTheme, ThemeProvider } from '@mui/material/styles';

const theme = createTheme({
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: "5px",
          color: "#F3F3F3",
          padding: "7px 20px",
          fontSize: "15px",
          fontWeight: "600",
          textTransform: "capitalize",
          "&:hover": {
            borderWidth: 2,
            color: "#F3F3F3",
          },
        },
      },
    },
  },
});

interface ButtonMuiProps {
  sx?: SxProps<Theme>;
  onClick?: () => void;
  href?: string;
  children?: ReactNode;
  className?: string;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  [key: string]: unknown;
}

const ButtonMui = forwardRef<HTMLButtonElement, ButtonMuiProps>(({
  sx,
  onClick,
  href,
  children,
  ...props
}, ref) => {
  return (
    <ThemeProvider theme={theme}>
      <Button
        {...props}
        sx={sx}
        onClick={onClick}
        ref={ref}
        href={href}
      >
        {children}
      </Button>
    </ThemeProvider>
  );
});

export { ButtonMui };

ButtonMui.displayName = "ButtonMui";

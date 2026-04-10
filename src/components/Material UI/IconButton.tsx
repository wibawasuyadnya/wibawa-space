import React, { forwardRef, ReactNode } from 'react';
import { IconButton } from '@mui/material/';
import { createTheme, ThemeProvider } from '@mui/material/styles';

const theme = createTheme({
  components: {
    MuiIconButton: {
      styleOverrides: {
        root: {
          width: "35px",
          color: "var(--clr-secondary)",
        },
      },
    },
  },
});

interface IconButtonMuiProps {
  href?: string;
  size?: 'small' | 'medium' | 'large';
  target?: string;
  rel?: string;
  children?: ReactNode;
  [key: string]: unknown;
}

const IconButtonMui = forwardRef<HTMLButtonElement, IconButtonMuiProps>(({
  href,
  size,
  target,
  rel,
  ...props
}, ref) => {
  return (
    <ThemeProvider theme={theme}>
      <IconButton
        {...props}
        ref={ref as any}
        size={size}
        href={href}
        rel={rel}
        target={target}
        component={href ? "a" : "button"}
      >
        <>{props.children}</>
      </IconButton>
    </ThemeProvider>
  );
});

export { IconButtonMui };

IconButtonMui.displayName = "IconButtonMui";

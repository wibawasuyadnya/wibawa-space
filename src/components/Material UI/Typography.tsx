import { ReactNode } from 'react';
import { Typography, SxProps, Theme } from '@mui/material';

interface TypographyMuiProps {
  sx?: SxProps<Theme>;
  variant?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'subtitle1' | 'subtitle2' | 'body1' | 'body2' | 'caption' | 'button' | 'overline' | 'inherit';
  component?: React.ElementType;
  children?: ReactNode;
}

const TypographyMui = ({
  sx,
  variant,
  component,
  children,
}: TypographyMuiProps) => {
  return (
    <>
      <Typography
        sx={sx}
        variant={variant}
        component={component as any}
      >
        {children}
      </Typography>
    </>
  );
};

export { TypographyMui };

import React, { Fragment } from "react";
import { Box, Grid, Stack } from "@mui/material";

interface ViewTypeButtonProps {
  onClick?: () => void;
  viewType?: string;
}

const ShapeBoxBtn = ({ onClick, viewType }: ViewTypeButtonProps) => {
  const shape = {
    borderRadius: "2px",
    width: 10,
    height: 8,
    display: "inline-block",
    background: "var(--clr-gradient-text-secondary)",
    opacity: viewType === "box" ? "0.8" : "0.3",
  };
  const itemstack = {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  };

  const rectangle = <Box component="span" sx={shape} />;

  return (
    <>
      <Box
        sx={{
          cursor: "pointer",
          width: 23,
          height: 10,
        }}
        onClick={onClick}
      >
        <Grid container spacing={0.3}>
          <Grid item xs={6} sx={itemstack}>
            {rectangle}
          </Grid>
          <Grid item xs={6} sx={itemstack}>
            {rectangle}
          </Grid>
          <Grid item xs={6} sx={itemstack}>
            {rectangle}
          </Grid>
          <Grid item xs={6} sx={itemstack}>
            {rectangle}
          </Grid>
        </Grid>
      </Box>
    </>
  );
};

const ShapeListBtn = ({ onClick, viewType }: ViewTypeButtonProps) => {
  const shape = {
    borderRadius: "2px",
    width: 20,
    height: 8,
    display: "inline-block",
    background: "var(--clr-gradient-text-secondary)",
    opacity: viewType === "list" ? "0.8" : "0.3",
  };

  const rectangle = <Box component="span" sx={shape} />;

  return (
    <Fragment>
      <Box
        sx={{
          cursor: "pointer",
          width: 21,
          height: 10,
        }}
        onClick={onClick}
      >
        <Stack direction="column" gap={0.3}>
          {rectangle}
          {rectangle}
        </Stack>
      </Box>
    </Fragment>
  );
};

export { ShapeBoxBtn, ShapeListBtn };

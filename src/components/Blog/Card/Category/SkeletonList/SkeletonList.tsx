import React, { Fragment } from "react";
import { Box, Stack, Skeleton, Grid } from "@mui/material";

interface SkeletonListProps {
  number?: number;
}

export const SkeletonList = ({ number = 3 }: SkeletonListProps) => {
  const categorySkeletonArray: number[] = [];
  for (let i = 0; i < number; i++) {
    categorySkeletonArray.push(i);
  }
  return (
    <Fragment>
      <Box
        width={"100%"}
        sx={{
          padding: "50px 0 50px 0",
        }}
      >
        <Grid container gap={2} width={"100%"} columns={[{ xs: 1 }, { md: 24 }] as any}>
          {categorySkeletonArray.map((i) => {
            return (
              <Grid
                key={i}
                className="space-y-5"
                width={"32.1%"}
              >
                <Stack
                  width={"100%"}
                  direction={"row"}
                  justifyContent={"space-between"}
                  alignItems={"center"}
                >
                  <Skeleton
                    variant="rounded"
                    animation="wave"
                    width={150}
                    height={30}
                  />
                  <Skeleton
                    variant="rounded"
                    animation="wave"
                    width={50}
                    height={30}
                  />
                </Stack>
                <Stack
                  direction="column"
                  justifyContent="flex-start"
                  alignItems="start"
                  gap={1.4}
                  width={"100%"}
                >
                  {[1, 2, 3, 4, 5].map((i) => {
                    return (
                      <Skeleton
                        key={i}
                        animation="wave"
                        variant="rounded"
                        width={"100%"}
                        height={15}
                      />
                    );
                  })}
                </Stack>
              </Grid>
            );
          })}
        </Grid>
      </Box>
    </Fragment>
  );
};

import React from "react";
import Card from "@mui/material/Card";
import Box from "@mui/material/Box";

const CardContainer = ({ children, sx, ...props }) => (
  <Card
    sx={{
      borderRadius: 3,
      boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.18)",
      padding: 4,
      width: { xs: "90vw", sm: 400, md: 420 },
      maxWidth: 480,
      margin: "auto",
      ...sx,
    }}
    {...props}
  >
    <Box>{children}</Box>
  </Card>
);

export default CardContainer;

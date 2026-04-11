import React from "react";
import Box from "@mui/material/Box";

const PageLayout = ({ children }) => (
  <Box
    sx={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "linear-gradient(135deg, #7b2ff7 0%, #4facfe 100%)",
      padding: 2,
    }}
  >
    {children}
  </Box>
);

export default PageLayout;

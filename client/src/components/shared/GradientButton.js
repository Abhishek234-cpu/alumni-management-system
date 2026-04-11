import React from "react";
import Button from "@mui/material/Button";

const GradientButton = ({ children, ...props }) => (
  <Button
    variant="contained"
    sx={{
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
    }}
    {...props}
  >
    {children}
  </Button>
);

export default GradientButton;

import React from "react";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";

const FormInput = ({ icon, ...props }) => (
  <TextField
    variant="outlined"
    fullWidth
    InputProps={{
      startAdornment: icon ? (
        <InputAdornment position="start">{icon}</InputAdornment>
      ) : null,
      sx: { borderRadius: 999, background: "#f5f6fa" },
    }}
    sx={{
      mb: 2,
      "& .MuiOutlinedInput-root": {
        borderRadius: 999,
      },
    }}
    {...props}
  />
);

export default FormInput;

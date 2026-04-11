
import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import { ThemeProvider, CssBaseline, Box } from "@mui/material";
import theme from "../../theme";
import "../../global.css";


const Layout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const openSidebar = () => setSidebarOpen(true);
  const closeSidebar = () => setSidebarOpen(false);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ minHeight: "100vh", background: theme.palette.gradient }}>
        <Navbar openSidebar={openSidebar} />
        <Sidebar open={sidebarOpen} onClose={closeSidebar} />
        <Box sx={{ pt: 10, px: 2, minHeight: "calc(100vh - 64px)", display: "flex", justifyContent: "center", alignItems: "flex-start" }}>
          <Outlet />
        </Box>
      </Box>
    </ThemeProvider>
  );
};

export default Layout;
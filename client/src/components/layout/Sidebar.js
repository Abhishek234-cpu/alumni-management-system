import React from "react";
import {
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Box,
  Toolbar
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import WorkIcon from "@mui/icons-material/Work";
import EventIcon from "@mui/icons-material/Event";
import VolunteerActivismIcon from "@mui/icons-material/VolunteerActivism";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import LogoutIcon from "@mui/icons-material/Logout";

import { NavLink } from "react-router-dom";

/* Correct Sidebar items matching App.js routes */
const menuItems = [
  { text: "Dashboard", icon: <DashboardIcon />, path: "/dashboard" },
  { text: "Networking Hub", icon: <PeopleIcon />, path: "/networking" },
  { text: "Jobs", icon: <WorkIcon />, path: "/jobs" },
  { text: "Events", icon: <EventIcon />, path: "/events" },
  { text: "Donations", icon: <VolunteerActivismIcon />, path: "/donations" },
  { text: "Success Stories", icon: <EmojiEventsIcon />, path: "/success" },
  { text: "Logout", icon: <LogoutIcon />, path: "/logout" }
];

const Sidebar = ({ open, onClose }) => {

  const handleItemClick = () => {
    if (onClose) onClose();
  };

  return (
    <Drawer
      anchor="left"
      open={open}
      onClose={onClose}
      variant="temporary"
      ModalProps={{ keepMounted: true }}
      sx={{
        "& .MuiDrawer-paper": {
          width: 240,
          boxSizing: "border-box",
          bgcolor: "#1E293B",
          color: "#fff"
        }
      }}
    >
      <Toolbar />

      <Box sx={{ overflow: "auto" }}>
        <List>

          {menuItems.map((item) => (

            <ListItemButton
              key={item.text}
              component={NavLink}
              to={item.path}
              onClick={handleItemClick}
              sx={{
                borderRadius: 2,
                mx: 1,
                my: 0.5,
                color: "#fff",

                "&.active": {
                  bgcolor: "#4F46E5"
                },

                "&:hover": {
                  bgcolor: "#4F46E5"
                }
              }}
            >
              <ListItemIcon sx={{ color: "#fff" }}>
                {item.icon}
              </ListItemIcon>

              <ListItemText primary={item.text} />

            </ListItemButton>

          ))}

        </List>
      </Box>
    </Drawer>
  );
};

export default Sidebar;
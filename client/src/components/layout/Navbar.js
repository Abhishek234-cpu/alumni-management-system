import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  InputBase,
  Box,
  IconButton,
  Avatar,
  useMediaQuery
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import HomeIcon from "@mui/icons-material/Home";
import WorkIcon from "@mui/icons-material/Work";
import BusinessCenterIcon from "@mui/icons-material/BusinessCenter";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import FeedbackIcon from "@mui/icons-material/Feedback";
import TimelineIcon from "@mui/icons-material/Timeline";
import PostAddIcon from "@mui/icons-material/PostAdd";
import VolunteerActivismIcon from "@mui/icons-material/VolunteerActivism";
import AnnouncementIcon from "@mui/icons-material/Announcement";
import LeaderboardIcon from "@mui/icons-material/Leaderboard";
import SearchIcon from "@mui/icons-material/Search";

import { Link, useLocation } from "react-router-dom";
import { styled, alpha } from "@mui/material/styles";
import logo from "../../assets/logo.png";
import "../../global.css";

/* ---------- Search Styling ---------- */

const Search = styled("div")(({ theme }) => ({
  position: "relative",
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha(theme.palette.grey[200], 0.9),
  marginRight: theme.spacing(2),
  marginLeft: theme.spacing(2),
  width: "100%",
  [theme.breakpoints.up("sm")]: {
    width: "350px"
  }
}));

const SearchIconWrapper = styled("div")(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: "100%",
  position: "absolute",
  pointerEvents: "none",
  display: "flex",
  alignItems: "center",
  justifyContent: "center"
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  width: "100%",
  "& .MuiInputBase-input": {
    padding: theme.spacing(1.2, 1.2, 1.2, 0),
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    width: "100%"
  }
}));

/* ---------- Role Navigation ---------- */

const getNavItemsByRole = (role) => {

  if (role === "student") {
    return [
      { label: "Home", icon: <HomeIcon />, route: "/dashboard" },
      { label: "Networking", icon: <WorkIcon />, route: "/networking" },
      { label: "Jobs", icon: <BusinessCenterIcon />, route: "/jobs" },
      { label: "Leaderboard", icon: <LeaderboardIcon />, route: "/leaderboard" },
      { label: "Career Timeline", icon: <TimelineIcon />, route: "/career-timeline" },
      { label: "Feedback", icon: <FeedbackIcon />, route: "/feedback" },
    ];
  }

  if (role === "alumni") {
    return [
      { label: "Home", icon: <HomeIcon />, route: "/dashboard" },
      { label: "Networking", icon: <WorkIcon />, route: "/networking" },
      { label: "Post Job", icon: <PostAddIcon />, route: "/post-job" },
      { label: "Donations", icon: <VolunteerActivismIcon />, route: "/donations" },
      { label: "Post Events", icon: <EmojiEventsIcon />, route: "/post-events" },
      { label: "Add Timeline", icon: <TimelineIcon />, route: "/add-timeline" },
    ];
  }

  if (role === "faculty") {
    return [
      { label: "Home", icon: <HomeIcon />, route: "/dashboard" },
      { label: "Events", icon: <EmojiEventsIcon />, route: "/events" },
      { label: "Announcements", icon: <AnnouncementIcon />, route: "/announcements" },
    ];
  }

  return [{ label: "Home", icon: <HomeIcon />, route: "/dashboard" }];
};

/* ---------- Navbar ---------- */

const Navbar = ({ openSidebar }) => {

  const isMobile = useMediaQuery("(max-width:900px)");
  const location = useLocation();

  const role = localStorage.getItem("role");
  const navItems = getNavItemsByRole(role);

  return (
    <AppBar
      position="fixed"
      sx={{
        background: "linear-gradient(90deg, #7b2ff7 0%, #4facfe 100%)",
        color: "#fff",
        boxShadow: "0 4px 16px rgba(0,0,0,0.1)"
      }}
    >
      <Toolbar sx={{ justifyContent: "space-between" }}>

        {isMobile && (
          <IconButton color="inherit" onClick={openSidebar}>
            <MenuIcon />
          </IconButton>
        )}

        {/* Logo */}
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <Link to="/dashboard" style={{ textDecoration: "none" }}>
            <div className="brand">
              <img src={logo} alt="logo" className="logo" />
              {!isMobile && (
                <span style={{ color: "#fff", fontWeight: 700 }}>
                  Presidency Connect
                </span>
              )}
            </div>
          </Link>
        </Box>

        {/* Search */}
        {!isMobile && (
          <Search>
            <SearchIconWrapper>
              <SearchIcon />
            </SearchIconWrapper>

            <StyledInputBase
              placeholder="Search alumni..."
            />
          </Search>
        )}

        {/* Desktop Nav */}
        {!isMobile && (
          <Box sx={{ display: "flex", gap: 1 }}>
            {navItems.map((item) => (

              <IconButton
                key={item.label}
                component={Link}
                to={item.route}
                sx={{
                  color: "#fff",
                  borderRadius: 2,
                  ...(location.pathname === item.route && {
                    backgroundColor: "rgba(255,255,255,0.2)"
                  })
                }}
              >
                {item.icon}

                <Typography
                  variant="caption"
                  sx={{ ml: 0.5 }}
                >
                  {item.label}
                </Typography>

              </IconButton>

            ))}
          </Box>
        )}

      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
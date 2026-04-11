import React from "react";
import { Typography, Box, Grid } from "@mui/material";
import { useNavigate } from "react-router-dom";

import PageLayout from "../../components/shared/PageLayout";
import CardContainer from "../../components/shared/CardContainer";
import GradientButton from "../../components/shared/GradientButton";

import TimelineIcon from "@mui/icons-material/Timeline";
import PostAddIcon from "@mui/icons-material/PostAdd";
import SchoolIcon from "@mui/icons-material/School";
import AnnouncementIcon from "@mui/icons-material/Announcement";
import LeaderboardIcon from "@mui/icons-material/Leaderboard";
import PeopleIcon from "@mui/icons-material/People";
import WorkIcon from "@mui/icons-material/Work";
import EventIcon from "@mui/icons-material/Event";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import FeedbackIcon from "@mui/icons-material/Feedback";
import VolunteerActivismIcon from "@mui/icons-material/VolunteerActivism";

const Dashboard = () => {
  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  const cards = {
    student: [
      { icon: <PeopleIcon color="primary" />, title: "Networking Hub", desc: "Connect with alumni and expand your network.", btn: "Go to Hub", link: "/networking" },
      { icon: <WorkIcon color="primary" />, title: "Job Portal", desc: "Find and apply for jobs posted by alumni.", btn: "View Jobs", link: "/jobs" },
      { icon: <EventIcon color="primary" />, title: "Events", desc: "Join upcoming reunions and events.", btn: "See Events", link: "/events" },
      { icon: <EmojiEventsIcon color="primary" />, title: "Success Stories", desc: "Read inspiring alumni journeys.", btn: "Read Stories", link: "/success" },
      { icon: <FeedbackIcon color="primary" />, title: "Feedback", desc: "Share your experience and suggestions.", btn: "Give Feedback", link: "/feedback" },
      { icon: <LeaderboardIcon color="primary" />, title: "Leaderboard", desc: "See top alumni and students.", btn: "View Leaderboard", link: "/leaderboard" },
      { icon: <TimelineIcon color="primary" />, title: "Career Timeline", desc: "Track your career journey.", btn: "View Timeline", link: "/career-timeline" },
    ],

    alumni: [
      { icon: <PeopleIcon color="primary" />, title: "Networking Hub", desc: "Connect with alumni and expand your network.", btn: "Go to Hub", link: "/networking" },
      { icon: <PostAddIcon color="primary" />, title: "Post Job", desc: "Share job opportunities with students.", btn: "Post Job", link: "/post-job" },
      { icon: <VolunteerActivismIcon color="primary" />, title: "Donations", desc: "Support your alma mater.", btn: "Donate", link: "/donations" },
      { icon: <EventIcon color="primary" />, title: "Post Events", desc: "Organize alumni events.", btn: "Post Event", link: "/post-events" },
      { icon: <EmojiEventsIcon color="primary" />, title: "Success Stories", desc: "Read inspiring alumni journeys.", btn: "Read Stories", link: "/success" },
      { icon: <TimelineIcon color="primary" />, title: "Add Career Timeline", desc: "Share your career journey.", btn: "Add Timeline", link: "/add-timeline" },
    ],

    faculty: [
      { icon: <EventIcon color="primary" />, title: "Events", desc: "Manage and view events.", btn: "See Events", link: "/events" },
      { icon: <SchoolIcon color="primary" />, title: "Student Progress", desc: "Track student achievements.", btn: "View Progress", link: "/progress" },
      { icon: <AnnouncementIcon color="primary" />, title: "Announcements", desc: "Share important updates.", btn: "Create", link: "/announcements" },
    ],
  };

  const roleCards = cards[role] || [];

  return (
    <PageLayout title="Dashboard">

      <Typography variant="h4" sx={{ mb: 4, textAlign: "center", fontWeight: 700 }}>
        Welcome to Alumni Portal
      </Typography>

      <Grid container spacing={3} justifyContent="center">

        {roleCards.map((card, idx) => (

          <Grid item xs={12} sm={6} md={4} key={idx}>

            <CardContainer>

              <Box sx={{ textAlign: "center" }}>
                {card.icon}

                <Typography variant="h6" sx={{ mt: 2 }}>
                  {card.title}
                </Typography>

                <Typography variant="body2" sx={{ mt: 1, mb: 2 }}>
                  {card.desc}
                </Typography>

                <GradientButton onClick={() => navigate(card.link)}>
                  {card.btn}
                </GradientButton>

              </Box>

            </CardContainer>

          </Grid>

        ))}

      </Grid>

    </PageLayout>
  );
};

export default Dashboard;
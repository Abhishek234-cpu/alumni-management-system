import React from "react";
import { Typography, Avatar, Box, Grid } from "@mui/material";
import PageLayout from "../../components/shared/PageLayout";
import CardContainer from "../../components/shared/CardContainer";
import GradientButton from "../../components/shared/GradientButton";

const Profile = () => {
  return (
    <PageLayout>
      <CardContainer sx={{ width: 420, p: 4 }}>
        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <Avatar
            src="https://via.placeholder.com/150"
            alt="profile"
            sx={{ width: 100, height: 100, mb: 2, boxShadow: 2 }}
          />
          <Typography variant="h5" fontWeight={700} mb={1} color="primary">
            John Doe
          </Typography>
          <Typography variant="body1" color="text.secondary" mb={2}>
            Alumni, Computer Science
          </Typography>
          <Grid container spacing={1} sx={{ mb: 2 }}>
            <Grid item xs={12}>
              <Typography variant="body2"><strong>Email:</strong> john@example.com</Typography>
            </Grid>
            <Grid item xs={12}>
              <Typography variant="body2"><strong>Role:</strong> Alumni</Typography>
            </Grid>
            <Grid item xs={12}>
              <Typography variant="body2"><strong>Department:</strong> Computer Science</Typography>
            </Grid>
          </Grid>
          <GradientButton sx={{ mt: 2, width: "100%" }}>
            Edit Profile
          </GradientButton>
        </Box>
      </CardContainer>
    </PageLayout>
  );
};

export default Profile;
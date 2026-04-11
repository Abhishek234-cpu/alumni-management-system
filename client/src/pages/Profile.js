import React from 'react';
import { Box, Avatar, Typography, Card, CardContent, Grid, Divider } from '@mui/material';

const profile = {
  name: 'John Doe',
  designation: 'Senior Developer',
  company: 'Acme Corp',
  bio: 'Passionate about building scalable web apps. Alumni of IIT Delhi.',
  avatar: '',
};

import PageLayout from '../components/PageLayout';

const Profile = () => (
  <PageLayout>
    <div className="page-title">Profile</div>
    <Grid container justifyContent="center">
      <Grid item xs={12} sm={8} md={6}>
        <Card sx={{ borderRadius: 3, boxShadow: 2 }}>
          <CardContent sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', p: 4 }}>
            <Avatar sx={{ width: 96, height: 96, mb: 2, bgcolor: '#bdbdbd' }} />
            <Typography variant="h5" fontWeight={700} gutterBottom>
              {profile.name}
            </Typography>
            <Typography variant="subtitle1" color="text.secondary">
              {profile.designation} @ {profile.company}
            </Typography>
            <Divider sx={{ my: 2, width: '100%' }} />
            <Typography align="center" color="text.secondary">
              {profile.bio}
            </Typography>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  </PageLayout>
);

export default Profile;


import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Grid, Avatar, Typography, Box } from '@mui/material';
import PageLayout from '../components/PageLayout';

const Leaderboard = () => {
  const [users, setUsers] = useState([]);
  useEffect(() => {
    axios.get('/leaderboard').then(res => setUsers(res.data));
  }, []);

  return (
    <PageLayout>
      <div className="page-title">Alumni Leaderboard</div>
      <Grid container spacing={3} justifyContent="center">
        {users.map((user, idx) => (
          <Grid item xs={12} sm={6} md={4} key={user._id}>
            <Box className="page-card">
              <Avatar sx={{ bgcolor: 'secondary.main', width: 56, height: 56, mb: 2 }}>
                {user.firstname?.[0]}
              </Avatar>
              <Typography fontWeight={600}>{user.firstname} {user.lastname}</Typography>
              <Typography variant="body2" color="text.secondary">{user.companyname}</Typography>
              <Typography variant="h6" color="primary">Points: {user.points}</Typography>
              <Typography variant="caption" color="secondary">Rank #{idx + 1}</Typography>
            </Box>
          </Grid>
        ))}
      </Grid>
    </PageLayout>
  );
};

export default Leaderboard;

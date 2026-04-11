
import React from 'react';
import { Typography, Grid, Box } from '@mui/material';
import TimelineCard from '../components/TimelineCard';
import '../global.css';

const timelineEvents = [
  { year: '2026', title: 'Joined Google', company: 'Google', description: 'Started as Software Engineer.' },
  { year: '2024', title: 'Graduated', company: 'IIT Delhi', description: 'Completed B.Tech in CSE.' },
];


import PageLayout from '../components/PageLayout';

const CareerTimeline = () => (
  <PageLayout>
    <div className="page-title">Career Timeline</div>
    <Grid container spacing={3} justifyContent="center">
      {timelineEvents.map((event, idx) => (
        <Grid item xs={12} sm={8} md={6} key={idx}>
          <Box className="page-card">
            <TimelineCard event={event} />
          </Box>
        </Grid>
      ))}
    </Grid>
  </PageLayout>
);

export default CareerTimeline;

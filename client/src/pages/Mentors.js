import React from 'react';
import { Typography, Grid } from '@mui/material';
import MentorCard from '../components/MentorCard';
import PageLayout from '../components/PageLayout';

const mentors = [
  { name: 'Dr. Neha Verma', title: 'AI Researcher', bio: 'Expert in AI/ML, 15+ years experience.' },
  { name: 'Rahul Mehta', title: 'CTO, FinTech', bio: 'Mentors on startups and product management.' },
];

const Mentors = () => (
  <PageLayout>
    <Typography variant="h4" className="page-title">
      Mentors
    </Typography>
    <Grid container spacing={3} justifyContent="center">
      {mentors.map((mentor, idx) => (
        <Grid item xs={12} sm={6} md={4} key={idx}>
          <MentorCard mentor={mentor} />
        </Grid>
      ))}
    </Grid>
  </PageLayout>
);

export default Mentors;
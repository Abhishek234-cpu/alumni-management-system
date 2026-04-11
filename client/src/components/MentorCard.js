import React from 'react';
import { Box, Card, CardHeader, CardContent, Avatar, Typography } from '@mui/material';

const MentorCard = ({ mentor }) => (
  <Card sx={{ mb: 2, borderRadius: 3, boxShadow: 1, transition: 'box-shadow 0.2s', '&:hover': { boxShadow: 4 } }}>
    <CardHeader
      avatar={<Avatar sx={{ bgcolor: '#1976d2' }}>{mentor.name[0]}</Avatar>}
      title={<Typography fontWeight={600}>{mentor.name}</Typography>}
      subheader={<Typography variant="body2" color="text.secondary">{mentor.title}</Typography>}
    />
    <CardContent>
      <Typography variant="body2" color="text.secondary">
        {mentor.bio}
      </Typography>
    </CardContent>
  </Card>
);

export default MentorCard;

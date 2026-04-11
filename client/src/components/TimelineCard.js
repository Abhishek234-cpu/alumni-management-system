import React from 'react';
import { Card, CardHeader, CardContent, Avatar, Typography, Box } from '@mui/material';

const TimelineCard = ({ event }) => (
  <Card sx={{ mb: 2, borderRadius: 3, boxShadow: 1, transition: 'box-shadow 0.2s', '&:hover': { boxShadow: 4 } }}>
    <CardHeader
      avatar={<Avatar sx={{ bgcolor: '#1976d2' }}>{event.year}</Avatar>}
      title={<Typography fontWeight={600}>{event.title}</Typography>}
      subheader={<Typography variant="body2" color="text.secondary">{event.company}</Typography>}
    />
    <CardContent>
      <Box>
        <Typography variant="body2" color="text.secondary">
          {event.description}
        </Typography>
      </Box>
    </CardContent>
  </Card>
);

export default TimelineCard;

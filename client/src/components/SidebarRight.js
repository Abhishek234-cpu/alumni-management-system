import React from 'react';
import { Box, Typography, Avatar, List, ListItem, ListItemAvatar, ListItemText, Divider } from '@mui/material';

const suggestedMentors = [
  { name: 'Dr. Neha Verma', title: 'AI Researcher', avatar: '' },
  { name: 'Rahul Mehta', title: 'CTO, FinTech', avatar: '' },
];

const trendingAlumni = [
  { name: 'Sonal Gupta', title: 'UX Designer', avatar: '' },
  { name: 'Vikram Rao', title: 'Data Scientist', avatar: '' },
];

const SidebarRight = () => {
  return (
    <Box
      sx={{
        bgcolor: '#fff',
        borderRadius: 3,
        boxShadow: 1,
        p: 3,
        mb: 2,
        minHeight: 320,
      }}
    >
      <Typography variant="subtitle1" fontWeight={600} gutterBottom>
        Suggested Mentors
      </Typography>
      <List dense>
        {suggestedMentors.map((mentor, idx) => (
          <ListItem key={idx} sx={{ borderRadius: 2, '&:hover': { bgcolor: '#f3f6f9' } }}>
            <ListItemAvatar>
              <Avatar sx={{ bgcolor: '#bdbdbd' }}>{mentor.name[0]}</Avatar>
            </ListItemAvatar>
            <ListItemText primary={mentor.name} secondary={mentor.title} />
          </ListItem>
        ))}
      </List>
      <Divider sx={{ my: 2 }} />
      <Typography variant="subtitle1" fontWeight={600} gutterBottom>
        Trending Alumni
      </Typography>
      <List dense>
        {trendingAlumni.map((alumnus, idx) => (
          <ListItem key={idx} sx={{ borderRadius: 2, '&:hover': { bgcolor: '#f3f6f9' } }}>
            <ListItemAvatar>
              <Avatar sx={{ bgcolor: '#bdbdbd' }}>{alumnus.name[0]}</Avatar>
            </ListItemAvatar>
            <ListItemText primary={alumnus.name} secondary={alumnus.title} />
          </ListItem>
        ))}
      </List>
    </Box>
  );
};

export default SidebarRight;

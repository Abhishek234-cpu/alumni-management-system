import React from 'react';
import { Box, Avatar, Typography, Button, Divider } from '@mui/material';

const SidebarLeft = () => {
  return (
    <Box
      sx={{
        bgcolor: '#fff',
        borderRadius: 3,
        boxShadow: 1,
        p: 3,
        mb: 2,
        minHeight: 320,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      <Avatar sx={{ width: 72, height: 72, mb: 1, bgcolor: '#bdbdbd' }} />
      <Typography variant="h6" fontWeight={600} align="center">
        John Doe
      </Typography>
      <Typography variant="body2" color="text.secondary" align="center">
        Senior Developer
      </Typography>
      <Typography variant="body2" color="text.secondary" align="center" sx={{ mb: 2 }}>
        Acme Corp
      </Typography>
      <Divider sx={{ width: '100%', my: 2 }} />
      <Button fullWidth variant="outlined" sx={{ mb: 1, borderRadius: 2 }}>
        My Network
      </Button>
      <Button fullWidth variant="outlined" sx={{ mb: 1, borderRadius: 2 }}>
        Mentors
      </Button>
      <Button fullWidth variant="outlined" sx={{ borderRadius: 2 }}>
        Career Timeline
      </Button>
    </Box>
  );
};

export default SidebarLeft;

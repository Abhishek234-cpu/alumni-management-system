import React from 'react';
import { Box, Card, CardContent, Typography, TextField, Button, Avatar } from '@mui/material';

const Login = () => (
  <Box sx={{ bgcolor: '#f3f6f9', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    <Card sx={{ maxWidth: 400, width: '100%', borderRadius: 3, boxShadow: 2, p: 2 }}>
      <CardContent sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Avatar sx={{ bgcolor: '#1976d2', mb: 2 }} />
        <Typography variant="h5" fontWeight={700} gutterBottom>Sign In</Typography>
        <TextField label="Email" variant="outlined" fullWidth sx={{ mb: 2 }} />
        <TextField label="Password" type="password" variant="outlined" fullWidth sx={{ mb: 2 }} />
        <Button variant="contained" color="primary" fullWidth sx={{ borderRadius: 2, mt: 1 }} disabled>Sign In</Button>
      </CardContent>
    </Card>
  </Box>
);

export default Login;

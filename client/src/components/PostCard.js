import React from 'react';
import { Box, Card, CardHeader, CardContent, Avatar, Typography, TextField, Button, Divider } from '@mui/material';

const PostCard = ({ post, isCreateBox }) => {
  if (isCreateBox) {
    return (
      <Card sx={{ mb: 2, borderRadius: 3, boxShadow: 1 }}>
        <CardContent sx={{ display: 'flex', alignItems: 'center' }}>
          <Avatar sx={{ bgcolor: '#bdbdbd', mr: 2 }} />
          <TextField
            fullWidth
            variant="outlined"
            placeholder="Start a post..."
            size="small"
            sx={{ bgcolor: '#f3f6f9', borderRadius: 2 }}
            disabled
          />
        </CardContent>
        <Divider />
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', p: 1.5 }}>
          <Button variant="contained" color="primary" disabled>
            Post
          </Button>
        </Box>
      </Card>
    );
  }

  return (
    <Card sx={{ mb: 2, borderRadius: 3, boxShadow: 1, transition: 'box-shadow 0.2s', '&:hover': { boxShadow: 4 } }}>
      <CardHeader
        avatar={<Avatar sx={{ bgcolor: '#1976d2' }}>{post.name[0]}</Avatar>}
        title={<Typography fontWeight={600}>{post.name}</Typography>}
        subheader={<Typography variant="body2" color="text.secondary">{post.title} • {post.time}</Typography>}
      />
      <CardContent>
        <Typography>{post.content}</Typography>
      </CardContent>
    </Card>
  );
};

export default PostCard;

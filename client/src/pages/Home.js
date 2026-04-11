import React from 'react';
import { Box, Grid } from '@mui/material';
// import Navbar from '../components/Navbar';
import SidebarLeft from '../components/SidebarLeft';
import SidebarRight from '../components/SidebarRight';
import PostCard from '../components/PostCard';

// Dummy data for posts
const posts = [
  {
    id: 1,
    name: 'Amit Sharma',
    title: 'Software Engineer at Google',
    avatar: '',
    content: 'Excited to announce my new role at Google! #career #alumni',
    time: '2h ago',
  },
  {
    id: 2,
    name: 'Priya Singh',
    title: 'Product Manager at Microsoft',
    avatar: '',
    content: 'Had a great time at the alumni meet last week!',
    time: '5h ago',
  },
];

const Home = () => {
  return (
    <Box sx={{ bgcolor: '#f3f6f9', minHeight: '100vh' }}>
      <Grid container spacing={2} sx={{ maxWidth: 1400, mx: 'auto', pt: 3 }}>
        {/* Left Sidebar */}
        <Grid item xs={12} md={3}>
          <SidebarLeft />
        </Grid>
        {/* Main Feed */}
        <Grid item xs={12} md={6}>
          {/* Post creation box (placeholder) */}
          <PostCard isCreateBox />
          {/* Feed posts */}
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </Grid>
        {/* Right Sidebar */}
        <Grid item xs={12} md={3}>
          <SidebarRight />
        </Grid>
      </Grid>
    </Box>
  );
};

export default Home;

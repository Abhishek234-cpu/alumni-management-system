
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Typography, Avatar, Button, Dialog, DialogTitle, DialogContent, DialogActions, Rating, TextField, Grid, Box } from '@mui/material';
import '../../global.css';

const Mentors = () => {
  const [mentors, setMentors] = useState([]);
  const [open, setOpen] = useState(false);
  const [selectedMentor, setSelectedMentor] = useState(null);
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    axios.get('/mentors').then(res => setMentors(res.data));
  }, []);

  const handleOpen = (mentor) => {
    setSelectedMentor(mentor);
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
    setRating(0);
    setFeedback('');
  };
  const handleSubmit = async () => {
    await axios.post('/mentor/review', {
      mentorId: selectedMentor._id,
      rating,
      feedback
    });
    handleClose();
    // Optionally refresh mentors
    axios.get('/mentors').then(res => setMentors(res.data));
  };

  return (
    <div className="page-container">
      <Typography variant="h4" fontWeight={700} color="primary" align="center">
        Mentors
      </Typography>
      <Grid container spacing={3} justifyContent="center">
        {mentors.map((mentor) => (
          <Grid item xs={12} sm={6} md={4} key={mentor._id}>
            <Box className="page-card">
              <Avatar sx={{ bgcolor: 'secondary.main', width: 56, height: 56, mb: 2 }}>
                {mentor.firstname?.[0]}
              </Avatar>
              <Typography fontWeight={600}>{mentor.firstname} {mentor.lastname}</Typography>
              <Typography variant="body2" color="text.secondary">{mentor.companyname}</Typography>
              <Typography variant="body2" color="text.secondary">
                Rating: {mentor.mentorRating?.toFixed(1) || 0} ({mentor.totalReviews || 0} reviews)
              </Typography>
              <Button variant="outlined" sx={{ mt: 2 }} onClick={() => handleOpen(mentor)}>
                Rate Mentor
              </Button>
            </Box>
          </Grid>
        ))}
      </Grid>
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>Rate Mentor</DialogTitle>
        <DialogContent>
          <Rating value={rating} onChange={(_, v) => setRating(v)} max={5} />
          <TextField
            label="Feedback"
            multiline
            rows={3}
            value={feedback}
            onChange={e => setFeedback(e.target.value)}
            fullWidth
            sx={{ mt: 2 }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={handleSubmit} variant="contained" disabled={!rating}>Submit</Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default Mentors;

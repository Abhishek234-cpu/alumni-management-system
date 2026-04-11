import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Box, Card, CardHeader, CardContent, Typography, Button, TextField, Dialog, DialogTitle, DialogContent, DialogActions, Grid, Chip } from '@mui/material';

const CareerTimeline = () => {
  const [timeline, setTimeline] = useState([]);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ title: '', company: '', startDate: '', endDate: '', description: '', visibility: 'public' });

  useEffect(() => {
    axios.get('/getdata').then(res => setTimeline(res.data.timeline || []));
  }, []);

  const handleOpen = () => setOpen(true);
  const handleClose = () => {
    setOpen(false);
    setForm({ title: '', company: '', startDate: '', endDate: '', description: '', visibility: 'public' });
  };
  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = async () => {
    await axios.post('/timeline/add', form);
    handleClose();
    axios.get('/getdata').then(res => setTimeline(res.data.timeline || []));
  };

  return (
    <Box sx={{ bgcolor: '#f3f6f9', minHeight: '100vh', py: 4 }}>
      <Typography variant="h4" fontWeight={700} sx={{ mb: 3, color: '#1976d2' }} align="center">
        Career Timeline
      </Typography>
      <Button variant="contained" sx={{ mb: 3 }} onClick={handleOpen}>Add Career Step</Button>
      <Grid container spacing={3} justifyContent="center">
        {timeline.map((step, idx) => (
          <Grid item xs={12} sm={8} md={6} key={idx}>
            <Card sx={{ borderRadius: 3, boxShadow: 2 }}>
              <CardHeader
                title={<Typography fontWeight={600}>{step.title}</Typography>}
                subheader={<Typography variant="body2" color="text.secondary">{step.company} ({step.startDate?.slice(0, 10)} - {step.endDate?.slice(0, 10)})</Typography>}
                action={<Chip label={step.visibility} color={step.visibility === 'public' ? 'primary' : 'default'} />}
              />
              <CardContent>
                <Typography variant="body2" color="text.secondary">{step.description}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>Add Career Step</DialogTitle>
        <DialogContent>
          <TextField label="Title" name="title" value={form.title} onChange={handleChange} fullWidth sx={{ mb: 2 }} />
          <TextField label="Company" name="company" value={form.company} onChange={handleChange} fullWidth sx={{ mb: 2 }} />
          <TextField label="Start Date" name="startDate" type="date" value={form.startDate} onChange={handleChange} fullWidth sx={{ mb: 2 }} InputLabelProps={{ shrink: true }} />
          <TextField label="End Date" name="endDate" type="date" value={form.endDate} onChange={handleChange} fullWidth sx={{ mb: 2 }} InputLabelProps={{ shrink: true }} />
          <TextField label="Description" name="description" value={form.description} onChange={handleChange} fullWidth multiline rows={3} sx={{ mb: 2 }} />
          <TextField label="Visibility" name="visibility" value={form.visibility} onChange={handleChange} select fullWidth SelectProps={{ native: true }}>
            <option value="public">Public</option>
            <option value="private">Private</option>
          </TextField>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={handleSubmit} variant="contained" disabled={!form.title || !form.company}>Submit</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default CareerTimeline;

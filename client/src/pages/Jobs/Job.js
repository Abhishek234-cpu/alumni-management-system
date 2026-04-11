
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Grid, Typography, Dialog, DialogTitle, DialogContent, DialogActions, Box } from "@mui/material";
import GradientButton from "../../components/shared/GradientButton";
import FormInput from "../../components/shared/FormInput";
import '../../global.css';

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ title: "", company: "", description: "" });

  useEffect(() => {
    axios.get("/jobs").then((res) => setJobs(res.data));
  }, []);

  const handleOpen = () => setOpen(true);
  const handleClose = () => {
    setOpen(false);
    setForm({ title: "", company: "", description: "" });
  };
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = async () => {
    await axios.post("/job", form);
    handleClose();
    axios.get("/jobs").then((res) => setJobs(res.data));
  };

  return (
    <div className="page-container">
      <Typography variant="h4" fontWeight={700} color="primary" align="center">
        Jobs & Referrals
      </Typography>
      <GradientButton sx={{ mb: 3 }} onClick={handleOpen}>
        Post a Job
      </GradientButton>
      <Grid container spacing={3} justifyContent="center">
        {jobs.map((job) => (
          <Grid item xs={12} sm={6} md={4} key={job._id}>
            <Box className="page-card">
              <Typography variant="h6" fontWeight={600} gutterBottom>
                {job.title}
              </Typography>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                {job.company}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {job.description}
              </Typography>
              <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: "block" }}>
                Posted by: {job.postedBy?.firstname} {job.postedBy?.lastname}
              </Typography>
            </Box>
          </Grid>
        ))}
      </Grid>
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>Post a Job</DialogTitle>
        <DialogContent>
          <FormInput label="Title" name="title" value={form.title} onChange={handleChange} required />
          <FormInput label="Company" name="company" value={form.company} onChange={handleChange} required />
          <FormInput label="Description" name="description" value={form.description} onChange={handleChange} multiline rows={3} required />
        </DialogContent>
        <DialogActions>
          <GradientButton onClick={handleSubmit} disabled={!form.title || !form.company || !form.description}>
            Submit
          </GradientButton>
          <GradientButton onClick={handleClose} sx={{ background: "#eee", color: "#7b2ff7" }}>
            Cancel
          </GradientButton>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default Jobs;

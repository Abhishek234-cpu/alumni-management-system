const express = require('express');
const router = express.Router();
const Job = require('../model/jobSchema');
const authenticate = require('../middleware/authenticate');
const User = require('../model/userSchema');

// POST /job - Create a new job post
router.post('/job', authenticate, async (req, res) => {
  try {
    const { title, company, description } = req.body;
    if (!title || !company || !description) {
      return res.status(400).json({ error: 'Please fill all fields' });
    }
    const job = new Job({
      title,
      company,
      description,
      postedBy: req.userID
    });
    await job.save();
    // Award points for posting a job
    await User.findByIdAndUpdate(req.userID, { $inc: { points: 10 } });
    res.status(201).json({ message: 'Job posted successfully', job });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /jobs - Fetch all jobs
router.get('/jobs', async (req, res) => {
  try {
    const jobs = await Job.find().populate('postedBy', 'firstname lastname companyname');
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;

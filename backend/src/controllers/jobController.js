const Job = require('../models/Job');

async function createJob(req, res) {
  const { companyName, jobTitle, description, salary } = req.body || {};
  const salaryAmount = Number(salary);

  if (
    !String(companyName || '').trim() ||
    !String(jobTitle || '').trim() ||
    !String(description || '').trim() ||
    !Number.isFinite(salaryAmount) ||
    salaryAmount < 0
  ) {
    return res.status(400).json({ error: 'All job fields are required and salary must be valid.' });
  }

  try {
    const savedJob = await Job.create({
      companyName: String(companyName).trim(),
      jobTitle: String(jobTitle).trim(),
      description: String(description).trim(),
      salary: salaryAmount,
    });
    return res.status(201).json({ message: 'Job created successfully.', job: savedJob });
  } catch (err) {
    return res.status(400).json({ error: 'Unable to create job.' });
  }
}

async function getJobs(req, res) {
  try {
    const jobList = await Job.find().sort({ createdAt: -1 });
    return res.status(200).json({ jobs: jobList });
  } catch (err) {
    return res.status(500).json({ error: 'Unable to fetch jobs.' });
  }
}

module.exports = { createJob, getJobs };

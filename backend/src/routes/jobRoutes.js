const express = require('express');
const { createJob, getJobs } = require('../controllers/jobController');

const router = express.Router();

/**
 * @openapi
 * /create/job:
 *   post:
 *     summary: Create a job
 *     tags: [Jobs]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [companyName, jobTitle, description, salary]
 *             properties:
 *               companyName: { type: string }
 *               jobTitle: { type: string }
 *               description: { type: string }
 *               salary: { type: number, minimum: 0 }
 *     responses:
 *       201:
 *         description: Job created
 */
router.post('/create/job', createJob);

/**
 * @openapi
 * /jobs:
 *   get:
 *     summary: Retrieve all jobs
 *     tags: [Jobs]
 *     responses:
 *       200:
 *         description: List of jobs
 */
router.get('/jobs', getJobs);

module.exports = router;

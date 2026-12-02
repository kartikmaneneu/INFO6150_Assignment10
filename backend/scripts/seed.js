/*
 * Seeds demo accounts and jobs so the Admin and Employee portals can be tried right away.
 * Usage: npm run seed   (uses MONGO_URI from .env)
 * Existing users/jobs with the same email/title are left untouched.
 */
require('dotenv').config();

const mongoose = require('mongoose');
const { connectDB } = require('../src/config/db');
const User = require('../src/models/User');
const Job = require('../src/models/Job');

const demoUsers = [
  { fullName: 'Admin User', email: 'admin@jobhub.test', password: 'Admin@123', type: 'admin' },
  { fullName: 'Employee User', email: 'employee@jobhub.test', password: 'Employee@123', type: 'employee' },
];

const demoJobs = [
  { companyName: 'Northwind Labs', jobTitle: 'Full Stack Developer', description: 'Build and maintain React and Node.js applications for our client base.', salary: 115000 },
  { companyName: 'Bluewave Media', jobTitle: 'Digital Marketing Specialist', description: 'Plan SEO, SEM and social campaigns for new product launches.', salary: 68000 },
  { companyName: 'Pixel Forge', jobTitle: 'UX/UI Designer', description: 'Design user flows, prototypes and design-system components with product teams.', salary: 92000 },
  { companyName: 'Insight Analytics', jobTitle: 'Data Scientist', description: 'Use Python and machine learning to turn large data sets into business insights.', salary: 128000 },
  { companyName: 'HelpDesk Co', jobTitle: 'Customer Support Representative', description: 'Resolve customer questions quickly with empathy and clear communication.', salary: 50000 },
  { companyName: 'Summit Builders', jobTitle: 'Project Manager', description: 'Coordinate cross-functional teams to deliver projects on time and on budget.', salary: 105000 },
  { companyName: 'CloudNest', jobTitle: 'DevOps Engineer', description: 'Automate CI/CD pipelines and manage cloud infrastructure on AWS.', salary: 125000 },
];

async function seed() {
  await connectDB();

  for (const demoUser of demoUsers) {
    const exists = await User.findOne({ email: demoUser.email });
    if (exists) {
      console.log(`User already exists: ${demoUser.email}`);
    } else {
      await new User(demoUser).save();
      console.log(`Created ${demoUser.type}: ${demoUser.email}`);
    }
  }

  for (const demoJob of demoJobs) {
    const exists = await Job.findOne({ jobTitle: demoJob.jobTitle, companyName: demoJob.companyName });
    if (!exists) {
      await Job.create(demoJob);
      console.log(`Created job: ${demoJob.jobTitle}`);
    }
  }
}

seed()
  .catch((error) => {
    console.error('Seeding failed:', error.message);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());

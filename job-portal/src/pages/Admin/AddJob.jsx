import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Alert, Box, Button, Card, CardContent, CircularProgress, TextField, Typography } from '@mui/material';
import { clearAdminStatus, createJob } from '../../store/adminSlice';

const initialJob = { companyName: '', jobTitle: '', description: '', salary: '' };

export default function AddJob() {
  const [job, setJob] = useState(initialJob);
  const dispatch = useDispatch();
  const { jobLoading, error, success } = useSelector((state) => state.admin);

  useEffect(() => () => { dispatch(clearAdminStatus()); }, [dispatch]);

  const handleChange = (event) => setJob({ ...job, [event.target.name]: event.target.value });

  const handleSubmit = async (event) => {
    event.preventDefault();
    const result = await dispatch(createJob(job));
    if (createJob.fulfilled.match(result)) setJob(initialJob);
  };

  return (
    <Card sx={{ maxWidth: 700, mx: 'auto' }}>
      <CardContent sx={{ p: 4 }}>
        <Typography variant="h4" sx={{ mb: 3, fontWeight: 800 }}>Add Job</Typography>
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}
        <Box component="form" onSubmit={handleSubmit}>
          <TextField fullWidth required name="companyName" label="Company Name" margin="normal" value={job.companyName} onChange={handleChange} />
          <TextField fullWidth required name="jobTitle" label="Job Title" margin="normal" value={job.jobTitle} onChange={handleChange} />
          <TextField fullWidth required multiline rows={4} name="description" label="Description" margin="normal" value={job.description} onChange={handleChange} />
          <TextField fullWidth required name="salary" label="Salary" type="number" margin="normal" value={job.salary} onChange={handleChange} />
          <Button type="submit" variant="contained" sx={{ mt: 2 }} disabled={jobLoading}>
            {jobLoading ? <CircularProgress size={24} color="inherit" /> : 'Add Job'}
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}

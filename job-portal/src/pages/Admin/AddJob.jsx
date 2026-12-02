import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Alert, Box, Button, Card, CardContent, CircularProgress, Grid, InputAdornment, TextField } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { clearAdminStatus, createJob } from '../../store/adminSlice';
import PageHeader from '../../components/PageHeader';

const emptyJobForm = { companyName: '', jobTitle: '', description: '', salary: '' };

export default function AddJob() {
  const [jobForm, setJobForm] = useState(emptyJobForm);
  const dispatch = useDispatch();
  const { jobLoading, error, success } = useSelector((state) => state.admin);

  useEffect(() => () => { dispatch(clearAdminStatus()); }, [dispatch]);

  const onFieldChange = (event) => setJobForm({ ...jobForm, [event.target.name]: event.target.value });

  const onSubmitJob = async (event) => {
    event.preventDefault();
    const submitResult = await dispatch(createJob(jobForm));
    if (createJob.fulfilled.match(submitResult)) setJobForm(emptyJobForm);
  };

  return (
    <Box sx={{ maxWidth: 760, mx: 'auto' }}>
      <PageHeader title="Add a job" subtitle="New postings appear on the employee Jobs page right away." />
      <Card>
        <CardContent sx={{ p: { xs: 3, md: 4 } }}>
          {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}
          {success && <Alert severity="success" sx={{ mb: 3 }}>{success}</Alert>}
          <Box component="form" onSubmit={onSubmitJob}>
            <Grid container spacing={2.5}>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField fullWidth required name="companyName" label="Company Name" value={jobForm.companyName} onChange={onFieldChange} />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField fullWidth required name="jobTitle" label="Job Title" value={jobForm.jobTitle} onChange={onFieldChange} />
              </Grid>
              <Grid size={12}>
                <TextField fullWidth required multiline minRows={5} name="description" label="Description" value={jobForm.description} onChange={onFieldChange} />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField fullWidth required name="salary" label="Salary (per year)" type="number" value={jobForm.salary} onChange={onFieldChange}
                  slotProps={{
                    input: { startAdornment: <InputAdornment position="start">$</InputAdornment> },
                    htmlInput: { min: 0 },
                  }} />
              </Grid>
              <Grid size={12} sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1.5 }}>
                <Button onClick={() => setJobForm(emptyJobForm)} disabled={jobLoading}>Clear</Button>
                <Button type="submit" variant="contained" startIcon={!jobLoading && <AddIcon />} disabled={jobLoading} sx={{ minWidth: 130 }}>
                  {jobLoading ? <CircularProgress size={22} color="inherit" /> : 'Add Job'}
                </Button>
              </Grid>
            </Grid>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}

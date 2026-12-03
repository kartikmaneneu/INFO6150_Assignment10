import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Alert, Box, Button, Card, CardContent, CircularProgress, Grid, InputAdornment, TextField } from '@mui/material';
import { AddIcon } from '../../components/icons';
import { clearAdminStatus, createJob, resetJobForm, updateJobField } from '../../store/adminSlice';
import PageHeader from '../../components/PageHeader';

export default function AddJob() {
  const dispatch = useDispatch();
  const { jobForm, jobLoading, error, success } = useSelector((state) => state.admin);

  // Leaving the page clears messages and the draft form.
  useEffect(() => () => {
    dispatch(clearAdminStatus());
    dispatch(resetJobForm());
  }, [dispatch]);

  const onFieldChange = (event) => dispatch(updateJobField({ field: event.target.name, value: event.target.value }));

  // The form is reset by the createJob.fulfilled reducer.
  const onSubmitJob = (event) => {
    event.preventDefault();
    dispatch(createJob(jobForm));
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
                <Button onClick={() => dispatch(resetJobForm())} disabled={jobLoading}>Clear</Button>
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

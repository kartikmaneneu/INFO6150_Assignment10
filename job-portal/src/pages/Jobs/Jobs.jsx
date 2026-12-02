import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Alert, Box, Card, CardContent, Chip, CircularProgress, Grid, Pagination, Typography } from '@mui/material';
import BusinessIcon from '@mui/icons-material/Business';
import { fetchJobs, JOBS_PER_PAGE, setPage } from '../../store/jobsSlice';

export default function Jobs() {
  const dispatch = useDispatch();
  const { items, loading, error, page } = useSelector((state) => state.jobs);

  useEffect(() => {
    dispatch(fetchJobs());
  }, [dispatch]);

  const pageCount = Math.ceil(items.length / JOBS_PER_PAGE);
  const visibleJobs = items.slice((page - 1) * JOBS_PER_PAGE, page * JOBS_PER_PAGE);

  return (
    <Box>
      <Typography variant="h3" sx={{ fontWeight: 900, mb: 1 }}>Job listings</Typography>
      <Typography color="text.secondary" sx={{ mb: 4 }}>Open positions posted by JobHub admins.</Typography>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {loading ? (
        <Box sx={{ display: 'grid', placeItems: 'center', py: 8 }}><CircularProgress /></Box>
      ) : !error && items.length === 0 ? (
        <Alert severity="info">No jobs have been posted yet.</Alert>
      ) : (
        <>
          <Grid container spacing={3}>
            {visibleJobs.map((job) => (
              <Grid size={{ xs: 12, md: 6 }} key={job._id}>
                <Card sx={{ height: '100%' }}>
                  <CardContent sx={{ p: 3 }}>
                    <Typography variant="h5" sx={{ fontWeight: 800, mb: 1 }}>{job.jobTitle}</Typography>
                    <Chip icon={<BusinessIcon />} label={job.companyName} size="small" color="primary" variant="outlined" sx={{ mb: 2 }} />
                    <Typography color="text.secondary" sx={{ mb: 2 }}>{job.description}</Typography>
                    <Typography sx={{ fontWeight: 700, color: 'primary.main' }}>
                      ${Number(job.salary).toLocaleString()} / year
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
          {pageCount > 1 && (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
              <Pagination count={pageCount} page={page} color="primary" onChange={(_, value) => dispatch(setPage(value))} />
            </Box>
          )}
        </>
      )}
    </Box>
  );
}

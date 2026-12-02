import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Alert, Avatar, Box, Card, CardContent, Chip, CircularProgress, Grid, Pagination, Typography } from '@mui/material';
import PaymentsIcon from '@mui/icons-material/PaymentsOutlined';
import { fetchJobs, JOBS_PER_PAGE, setPage } from '../../store/jobsSlice';
import PageHeader from '../../components/PageHeader';
import { formatSalary, initials, timeAgo } from '../../utils/format';

const badgeColors = ['#4f46e5', '#0d9488', '#db2777', '#ea580c', '#2563eb', '#7c3aed'];

export default function Jobs() {
  const dispatch = useDispatch();
  const { items: jobList, loading, error, page } = useSelector((state) => state.jobs);

  useEffect(() => {
    dispatch(fetchJobs());
  }, [dispatch]);

  const totalPages = Math.ceil(jobList.length / JOBS_PER_PAGE);
  const currentPageJobs = jobList.slice((page - 1) * JOBS_PER_PAGE, page * JOBS_PER_PAGE);

  return (
    <Box>
      <PageHeader title="Job listings" subtitle="Open positions posted by JobHub admins.">
        {!loading && jobList.length > 0 && <Chip label={`${jobList.length} open roles`} color="primary" variant="outlined" />}
      </PageHeader>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {loading ? (
        <Box sx={{ display: 'grid', placeItems: 'center', py: 8 }}><CircularProgress /></Box>
      ) : !error && jobList.length === 0 ? (
        <Alert severity="info">No jobs have been posted yet.</Alert>
      ) : (
        <>
          <Grid container spacing={3}>
            {currentPageJobs.map((jobItem, index) => (
              <Grid size={{ xs: 12, md: 6 }} key={jobItem._id}>
                <Card sx={{
                  height: '100%', transition: 'transform .15s, box-shadow .15s, border-color .15s',
                  '&:hover': { transform: 'translateY(-3px)', boxShadow: '0 12px 28px rgba(79,70,229,.12)', borderColor: '#c7d2fe' },
                }}>
                  <CardContent sx={{ p: 3, display: 'flex', flexDirection: 'column', height: '100%' }}>
                    <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', mb: 2 }}>
                      <Avatar variant="rounded" sx={{ bgcolor: badgeColors[((page - 1) * JOBS_PER_PAGE + index) % badgeColors.length], fontWeight: 700, width: 48, height: 48 }}>
                        {initials(jobItem.companyName)}
                      </Avatar>
                      <Box sx={{ minWidth: 0 }}>
                        <Typography variant="h6" sx={{ lineHeight: 1.25 }}>{jobItem.jobTitle}</Typography>
                        <Typography variant="body2" color="text.secondary">{jobItem.companyName}</Typography>
                      </Box>
                    </Box>
                    <Typography color="text.secondary" sx={{ mb: 2.5, flexGrow: 1 }}>{jobItem.description}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1, flexWrap: 'wrap' }}>
                      <Chip icon={<PaymentsIcon />} label={`${formatSalary(jobItem.salary)} / year`} sx={{ bgcolor: '#ecfdf5', color: '#047857', '& .MuiChip-icon': { color: '#047857' } }} />
                      <Typography variant="caption" color="text.secondary">{timeAgo(jobItem.createdAt)}</Typography>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
          {totalPages > 1 && (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 5 }}>
              <Pagination count={totalPages} page={page} color="primary" shape="rounded" onChange={(_, value) => dispatch(setPage(value))} />
            </Box>
          )}
        </>
      )}
    </Box>
  );
}

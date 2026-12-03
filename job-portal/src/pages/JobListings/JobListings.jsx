import { Box, Button, Card, CardContent, Chip, Grid, Stack, Typography } from '@mui/material';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import PaymentsIcon from '@mui/icons-material/PaymentsOutlined';
import PageHeader from '../../components/PageHeader';
import { jobPosts } from '../../data/jobPosts';

// Assignment 9 Job Listings page: rendered from the frontend jobPosts object.
export default function JobListings() {
  return (
    <Box>
      <PageHeader title="Job listings" subtitle="Featured roles with the skills each one needs.">
        <Chip label={`${jobPosts.length} featured roles`} color="primary" variant="outlined" />
      </PageHeader>
      <Grid container spacing={3}>
        {jobPosts.map((post) => (
          <Grid size={{ xs: 12, md: 6 }} key={post.id}>
            <Card sx={{
              height: '100%', transition: 'transform .15s, box-shadow .15s, border-color .15s',
              '&:hover': { transform: 'translateY(-3px)', boxShadow: '0 12px 28px rgba(79,70,229,.12)', borderColor: '#c7d2fe' },
            }}>
              <CardContent sx={{ p: 3, display: 'flex', flexDirection: 'column', height: '100%' }}>
                <Typography variant="h6" sx={{ mb: 1 }}>{post.title}</Typography>
                <Typography color="text.secondary" sx={{ mb: 2, flexGrow: 1 }}>{post.description}</Typography>
                <Typography variant="overline" color="text.secondary">Required skills</Typography>
                <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap', mb: 2.5 }}>
                  {post.skills.map((skill) => <Chip key={skill} label={skill} size="small" variant="outlined" />)}
                </Stack>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1, flexWrap: 'wrap' }}>
                  <Chip icon={<PaymentsIcon />} label={post.salary} sx={{ bgcolor: '#ecfdf5', color: '#047857', '& .MuiChip-icon': { color: '#047857' } }} />
                  <Typography variant="caption" color="text.secondary">{post.lastUpdated}</Typography>
                </Box>
                <Button href={post.applyLink} target="_blank" rel="noreferrer" variant="outlined" endIcon={<OpenInNewIcon />} sx={{ mt: 2.5, alignSelf: 'flex-start' }}>
                  Apply now
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

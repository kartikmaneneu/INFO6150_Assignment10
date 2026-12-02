import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Alert, Box, Card, CardContent, CardMedia, CircularProgress, Grid, Typography } from '@mui/material';
import BusinessIcon from '@mui/icons-material/Business';
import { fetchCompanies } from '../../store/companiesSlice';

export default function CompanyShowcase() {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((state) => state.companies);

  useEffect(() => {
    dispatch(fetchCompanies());
  }, [dispatch]);

  return (
    <>
      <Typography variant="h3" sx={{ fontWeight: 900, mb: 1 }}>Company showcase</Typography>
      <Typography color="text.secondary" sx={{ mb: 4 }}>Meet the teams hiring today.</Typography>
      {error && <Alert severity="info" sx={{ mb: 3 }}>{error}</Alert>}
      {loading ? (
        <Box sx={{ display: 'grid', placeItems: 'center', py: 8 }}><CircularProgress /></Box>
      ) : (
        <Grid container spacing={3}>
          {items.length === 0 && !error && (
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <Card>
                <BusinessIcon sx={{ display: 'block', width: '100%', height: 180, p: 7, bgcolor: '#eef2ff', color: 'primary.main' }} />
                <CardContent>
                  <Typography variant="h6" sx={{ fontWeight: 800 }}>No uploaded company images yet</Typography>
                </CardContent>
              </Card>
            </Grid>
          )}
          {items.map((company) => (
            <Grid size={{ xs: 12, sm: 6, md: 3 }} key={company.id}>
              <Card>
                <CardMedia component="img" height="180" image={company.image} alt={company.name} />
                <CardContent>
                  <Typography variant="h6" sx={{ fontWeight: 800 }}>{company.name}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </>
  );
}

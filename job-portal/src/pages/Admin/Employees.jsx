import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Alert, Avatar, Box, Card, Chip, CircularProgress, Grid, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from '@mui/material';
import GroupIcon from '@mui/icons-material/GroupOutlined';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettingsOutlined';
import BadgeIcon from '@mui/icons-material/BadgeOutlined';
import { clearAdminStatus, fetchUsers } from '../../store/adminSlice';
import PageHeader from '../../components/PageHeader';
import { initials } from '../../utils/format';

export default function Employees() {
  const dispatch = useDispatch();
  const { users, usersLoading, error } = useSelector((state) => state.admin);

  useEffect(() => {
    dispatch(fetchUsers());
    return () => { dispatch(clearAdminStatus()); };
  }, [dispatch]);

  const adminCount = users.filter((user) => user.type === 'admin').length;
  const stats = [
    [GroupIcon, 'Total users', users.length, '#4f46e5', '#eef2ff'],
    [AdminPanelSettingsIcon, 'Admins', adminCount, '#0d9488', '#f0fdfa'],
    [BadgeIcon, 'Employees', users.length - adminCount, '#db2777', '#fdf2f8'],
  ];

  return (
    <>
      <PageHeader title="Employees" subtitle="Everyone with a JobHub account." />
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {usersLoading ? (
        <Box sx={{ display: 'grid', placeItems: 'center', py: 8 }}><CircularProgress /></Box>
      ) : (
        <>
          <Grid container spacing={2} sx={{ mb: 3 }}>
            {stats.map(([Icon, label, value, color, bg]) => (
              <Grid size={{ xs: 12, sm: 4 }} key={label}>
                <Card sx={{ p: 2.5, display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Box sx={{ width: 46, height: 46, borderRadius: 3, bgcolor: bg, color, display: 'grid', placeItems: 'center' }}>
                    <Icon />
                  </Box>
                  <Box>
                    <Typography variant="h5" sx={{ fontWeight: 800, lineHeight: 1 }}>{value}</Typography>
                    <Typography variant="body2" color="text.secondary">{label}</Typography>
                  </Box>
                </Card>
              </Grid>
            ))}
          </Grid>
          <Card>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Name</TableCell>
                    <TableCell>Email</TableCell>
                    <TableCell>Type</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {users.map((user) => (
                    <TableRow key={user._id || user.email} hover sx={{ '&:last-child td': { borderBottom: 0 } }}>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                          <Avatar sx={{ width: 34, height: 34, fontSize: 14, fontWeight: 700, bgcolor: user.type === 'admin' ? 'secondary.main' : 'primary.main' }}>
                            {initials(user.fullName)}
                          </Avatar>
                          <Typography sx={{ fontWeight: 600 }}>{user.fullName}</Typography>
                        </Box>
                      </TableCell>
                      <TableCell sx={{ color: 'text.secondary' }}>{user.email}</TableCell>
                      <TableCell>
                        <Chip size="small" label={user.type === 'admin' ? 'Admin' : 'Employee'}
                          sx={user.type === 'admin'
                            ? { bgcolor: '#f0fdfa', color: '#0f766e' }
                            : { bgcolor: '#eef2ff', color: '#4338ca' }} />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Card>
        </>
      )}
    </>
  );
}

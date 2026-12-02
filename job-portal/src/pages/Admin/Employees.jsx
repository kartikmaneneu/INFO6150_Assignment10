import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Alert, Chip, CircularProgress, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from '@mui/material';
import { clearAdminStatus, fetchUsers } from '../../store/adminSlice';

export default function Employees() {
  const dispatch = useDispatch();
  const { users, usersLoading, error } = useSelector((state) => state.admin);

  useEffect(() => {
    dispatch(fetchUsers());
    return () => { dispatch(clearAdminStatus()); };
  }, [dispatch]);

  return (
    <>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 800 }}>Employees</Typography>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {usersLoading ? <CircularProgress /> : (
        <TableContainer component={Paper}>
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
                <TableRow key={user._id || user.email}>
                  <TableCell>{user.fullName}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell><Chip size="small" label={user.type} color={user.type === "admin" ? "secondary" : "primary"} variant="outlined" /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </>
  );
}

import { useState } from 'react';
import { AppBar, Box, Button, Chip, Container, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, IconButton, Menu, MenuItem, Toolbar, Typography } from '@mui/material';
import WorkOutlineIcon from '@mui/icons-material/WorkOutlineOutlined';
import LogoutIcon from '@mui/icons-material/Logout';
import MenuIcon from '@mui/icons-material/Menu';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../store/authSlice';
import { setLogoutSuccess } from '../store/uiSlice';
import Footer from './Footer';

const adminLinks = [
  ['Employees', '/employees'],
  ['Add Job', '/add-job'],
];

const employeeLinks = [
  ['Home', '/'],
  ['About', '/about'],
  ['Jobs', '/jobs'],
  ['Contact', '/contact'],
  ['Companies', '/companies'],
];

export default function Layout() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const navigate = useNavigate();
  const [logoutDialogOpen, setLogoutDialogOpen] = useState(false);
  const [menuAnchor, setMenuAnchor] = useState(null);

  const links = user?.type === 'admin' ? adminLinks : employeeLinks;

  const handleLogout = () => {
    dispatch(logout());
    dispatch(setLogoutSuccess(true));
    navigate('/login', { replace: true });
  };

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <AppBar position="sticky" elevation={0} color="transparent" sx={{ bgcolor: 'rgba(255,255,255,.96)', borderBottom: '1px solid #e5e7eb' }}>
        <Toolbar sx={{ gap: 1 }}>
          <IconButton sx={{ display: { xs: 'inline-flex', md: 'none' } }} onClick={(event) => setMenuAnchor(event.currentTarget)} aria-label="Open navigation">
            <MenuIcon />
          </IconButton>
          <Menu anchorEl={menuAnchor} open={Boolean(menuAnchor)} onClose={() => setMenuAnchor(null)}>
            {links.map(([label, path]) => (
              <MenuItem key={path} component={NavLink} to={path} end={path === '/'} onClick={() => setMenuAnchor(null)}>{label}</MenuItem>
            ))}
          </Menu>
          <WorkOutlineIcon color="primary" sx={{ mr: 1 }} />
          <Typography variant="h6" sx={{ mr: { xs: 0, md: 3 }, fontWeight: 800, color: '#111827' }}>
            JobHub
          </Typography>
          <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' }, gap: .5 }}>
            {links.map(([label, path]) => (
              <Button component={NavLink} to={path} end={path === '/'} key={path}
                sx={{ color: '#4b5563', '&.active': { color: 'primary.main', bgcolor: '#eff6ff' } }}>
                {label}
              </Button>
            ))}
          </Box>
          <Box sx={{ ml: 'auto', display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography sx={{ display: { xs: 'none', sm: 'block' }, color: '#6b7280' }}>
              {user?.fullName || user?.email || 'User'}
            </Typography>
            <Chip size="small" label={user?.type === 'admin' ? 'Admin' : 'Employee'} color={user?.type === 'admin' ? 'secondary' : 'primary'} />
            <Button variant="outlined" startIcon={<LogoutIcon />} onClick={() => setLogoutDialogOpen(true)} size="small">
              Logout
            </Button>
          </Box>
        </Toolbar>
      </AppBar>
      <Container maxWidth="lg" sx={{ py: 5, flexGrow: 1 }}>
        <Outlet />
      </Container>
      <Footer />
      <Dialog open={logoutDialogOpen} onClose={() => setLogoutDialogOpen(false)} aria-labelledby="logout-dialog-title">
        <DialogTitle id="logout-dialog-title">Log out?</DialogTitle>
        <DialogContent>
          <DialogContentText>Are you sure you want to log out of JobHub?</DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setLogoutDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleLogout} color="error" autoFocus>Yes, log out</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

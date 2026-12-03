import { useRef } from 'react';
import { AppBar, Avatar, Box, Button, Container, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, IconButton, Menu, MenuItem, Toolbar, Tooltip, Typography } from '@mui/material';
import WorkOutlineIcon from '@mui/icons-material/WorkOutlineOutlined';
import LogoutIcon from '@mui/icons-material/Logout';
import MenuIcon from '@mui/icons-material/Menu';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../store/authSlice';
import { setLogoutDialogOpen, setLogoutSuccess, setNavMenuOpen } from '../store/uiSlice';
import { brandGradient } from '../theme';
import { initials } from '../utils/format';
import Footer from './Footer';

const adminLinks = [
  ['Employees', '/employees'],
  ['Add Job', '/add-job'],
];

const employeeLinks = [
  ['Home', '/'],
  ['About', '/about'],
  ['Job Listings', '/job-listings'],
  ['Posted Jobs', '/jobs'],
  ['Contact', '/contact'],
  ['Companies', '/companies'],
];

export default function Layout() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const navigate = useNavigate();
  const { logoutDialogOpen, navMenuOpen } = useSelector((state) => state.ui);
  // A DOM element can't live in Redux; the store only tracks whether the menu is open.
  const menuButtonRef = useRef(null);

  const isAdmin = user?.type === 'admin';
  const links = isAdmin ? adminLinks : employeeLinks;

  const openLogoutDialog = () => dispatch(setLogoutDialogOpen(true));
  const closeLogoutDialog = () => dispatch(setLogoutDialogOpen(false));
  const closeNavMenu = () => dispatch(setNavMenuOpen(false));

  const handleLogout = () => {
    dispatch(setLogoutDialogOpen(false));
    dispatch(logout());
    dispatch(setLogoutSuccess(true));
    navigate('/login', { replace: true });
  };

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <AppBar position="sticky" elevation={0} color="transparent"
        sx={{ bgcolor: 'rgba(255,255,255,.85)', backdropFilter: 'blur(10px)', borderBottom: '1px solid', borderColor: 'divider' }}>
        <Toolbar sx={{ gap: 1, minHeight: { xs: 64, md: 70 } }}>
          <IconButton ref={menuButtonRef} sx={{ display: { xs: 'inline-flex', md: 'none' } }} onClick={() => dispatch(setNavMenuOpen(true))} aria-label="Open navigation">
            <MenuIcon />
          </IconButton>
          <Menu anchorEl={() => menuButtonRef.current} open={navMenuOpen} onClose={closeNavMenu}>
            {links.map(([label, path]) => (
              <MenuItem key={path} component={NavLink} to={path} end={path === '/'} onClick={closeNavMenu}>{label}</MenuItem>
            ))}
          </Menu>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, mr: { xs: 0, md: 4 } }}>
            <Box sx={{ width: 34, height: 34, borderRadius: '10px', background: brandGradient, display: 'grid', placeItems: 'center' }}>
              <WorkOutlineIcon sx={{ color: 'white', fontSize: 20 }} />
            </Box>
            <Typography variant="h6" sx={{ fontWeight: 800, color: 'text.primary', letterSpacing: '-0.02em' }}>
              JobHub
            </Typography>
          </Box>

          <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' }, gap: .5 }}>
            {links.map(([label, path]) => (
              <Button component={NavLink} to={path} end={path === '/'} key={path}
                sx={{
                  color: 'text.secondary', borderRadius: 999, px: 2,
                  '&:hover': { bgcolor: '#f3f4f6' },
                  '&.active': { color: 'primary.main', bgcolor: '#eef2ff' },
                }}>
                {label}
              </Button>
            ))}
          </Box>

          <Box sx={{ ml: 'auto', display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Box sx={{ display: { xs: 'none', sm: 'block' }, textAlign: 'right', lineHeight: 1.2 }}>
              <Typography variant="body2" sx={{ fontWeight: 700, color: 'text.primary' }}>
                {user?.fullName || user?.email || 'User'}
              </Typography>
              <Typography variant="caption" sx={{ color: isAdmin ? 'secondary.main' : 'primary.main', fontWeight: 700 }}>
                {isAdmin ? 'Admin' : 'Employee'}
              </Typography>
            </Box>
            <Avatar sx={{ width: 38, height: 38, fontSize: 15, fontWeight: 700, background: brandGradient }}>
              {initials(user?.fullName)}
            </Avatar>
            <Tooltip title="Log out">
              <IconButton onClick={openLogoutDialog} aria-label="Log out" sx={{ border: '1px solid', borderColor: 'divider' }}>
                <LogoutIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </Box>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 }, flexGrow: 1 }}>
        <Outlet />
      </Container>
      <Footer />

      <Dialog open={logoutDialogOpen} onClose={closeLogoutDialog} aria-labelledby="logout-dialog-title">
        <DialogTitle id="logout-dialog-title">Log out?</DialogTitle>
        <DialogContent>
          <DialogContentText>Are you sure you want to log out of JobHub?</DialogContentText>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={closeLogoutDialog}>Cancel</Button>
          <Button onClick={handleLogout} color="error" variant="contained" autoFocus>Yes, log out</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

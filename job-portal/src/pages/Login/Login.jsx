import { useEffect, useState } from 'react';
import { Alert, Box, Button, CircularProgress, Snackbar, Stack, TextField, Typography } from '@mui/material';
import LoginIcon from '@mui/icons-material/Login';
import WorkOutlineIcon from '@mui/icons-material/WorkOutlineOutlined';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettingsOutlined';
import BadgeIcon from '@mui/icons-material/BadgeOutlined';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { login as loginAction } from '../../store/authSlice';
import { setLogoutSuccess } from '../../store/uiSlice';
import { homePathFor } from '../../utils/routes';
import { brandGradient } from '../../theme';

const highlights = [
  [AdminPanelSettingsIcon, 'Admins', 'Manage employees and post new jobs.'],
  [BadgeIcon, 'Employees', 'Browse open roles from hiring companies.'],
];

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, user } = useSelector((state) => state.auth);
  const logoutSuccess = useSelector((state) => state.ui.logoutSuccess);

  // Already signed in: go straight to the right portal.
  useEffect(() => {
    if (user) navigate(homePathFor(user), { replace: true });
  }, [user, navigate]);

  const handleSubmit = (event) => {
    event.preventDefault();
    dispatch(loginAction({ email, password }));
  };

  const closeLogoutSuccess = () => dispatch(setLogoutSuccess(false));

  return (
    <Box sx={{ minHeight: '100vh', display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.1fr 1fr' } }}>
      {/* Brand panel */}
      <Box sx={{ display: { xs: 'none', md: 'flex' }, flexDirection: 'column', justifyContent: 'space-between', p: 6, color: 'white', background: brandGradient }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
          <Box sx={{ width: 38, height: 38, borderRadius: '11px', bgcolor: 'rgba(255,255,255,.18)', display: 'grid', placeItems: 'center' }}>
            <WorkOutlineIcon />
          </Box>
          <Typography variant="h6" sx={{ fontWeight: 800 }}>JobHub</Typography>
        </Box>
        <Box sx={{ maxWidth: 460 }}>
          <Typography variant="h3" sx={{ fontWeight: 800, lineHeight: 1.15, mb: 2 }}>
            One portal for hiring teams and job seekers.
          </Typography>
          <Typography sx={{ opacity: .85, mb: 4, fontSize: 17 }}>
            Sign in and JobHub takes you to the right workspace for your role.
          </Typography>
          <Stack spacing={2}>
            {highlights.map(([Icon, title, text]) => (
              <Box key={title} sx={{ display: 'flex', gap: 2, alignItems: 'center', p: 2, borderRadius: 3, bgcolor: 'rgba(255,255,255,.12)' }}>
                <Icon />
                <Box>
                  <Typography sx={{ fontWeight: 700 }}>{title}</Typography>
                  <Typography variant="body2" sx={{ opacity: .85 }}>{text}</Typography>
                </Box>
              </Box>
            ))}
          </Stack>
        </Box>
        <Typography variant="body2" sx={{ opacity: .7 }}>Kartik Mane: INFO6150 Assignment 10</Typography>
      </Box>

      {/* Sign-in form */}
      <Box component="main" sx={{ display: 'grid', placeItems: 'center', px: 3, py: 6, bgcolor: 'background.paper' }}>
        <Box sx={{ width: '100%', maxWidth: 400 }}>
          <Typography variant="h4" sx={{ mb: 1 }}>Welcome back</Typography>
          <Typography color="text.secondary" sx={{ mb: 3 }}>Sign in to your admin or employee portal.</Typography>
          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
          <Box component="form" onSubmit={handleSubmit}>
            <TextField fullWidth required label="Email" type="email" margin="normal" value={email}
              onChange={(event) => setEmail(event.target.value)} autoComplete="email" />
            <TextField fullWidth required label="Password" type="password" margin="normal" value={password}
              onChange={(event) => setPassword(event.target.value)} autoComplete="current-password" />
            <Button fullWidth size="large" variant="contained" type="submit" startIcon={!loading && <LoginIcon />}
              sx={{ mt: 3, py: 1.4, background: brandGradient }} disabled={loading}>
              {loading ? <CircularProgress size={24} color="inherit" /> : 'Sign in'}
            </Button>
          </Box>
        </Box>
      </Box>

      <Snackbar open={logoutSuccess} autoHideDuration={4000} onClose={closeLogoutSuccess} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        <Alert onClose={closeLogoutSuccess} severity="success" variant="filled">You have been logged out successfully.</Alert>
      </Snackbar>
    </Box>
  );
}

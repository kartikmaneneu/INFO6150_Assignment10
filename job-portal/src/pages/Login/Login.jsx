import { useEffect, useState } from 'react';
import { Alert, Box, Button, Card, CardContent, CircularProgress, Snackbar, TextField, Typography } from '@mui/material';
import LoginIcon from '@mui/icons-material/Login';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { login as loginAction } from '../../store/authSlice';
import { setLogoutSuccess } from '../../store/uiSlice';
import { homePathFor } from '../../utils/routes';
import Footer from '../../components/Footer';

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
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Box component="main" sx={{ flex: 1, display: 'grid', placeItems: 'center', px: 2 }}>
        <Card sx={{ width: '100%', maxWidth: 420, boxShadow: '0 20px 50px rgba(37,99,235,.12)' }}>
          <CardContent sx={{ p: 4 }}>
            <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>Welcome back</Typography>
            <Typography color="text.secondary" sx={{ mb: 3 }}>Sign in to your admin or employee portal.</Typography>
            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
            <Box component="form" onSubmit={handleSubmit}>
              <TextField fullWidth required label="Email" type="email" margin="normal" value={email}
                onChange={(event) => setEmail(event.target.value)} autoComplete="email" />
              <TextField fullWidth required label="Password" type="password" margin="normal" value={password}
                onChange={(event) => setPassword(event.target.value)} autoComplete="current-password" />
              <Button fullWidth size="large" variant="contained" type="submit" startIcon={!loading && <LoginIcon />} sx={{ mt: 3 }} disabled={loading}>
                {loading ? <CircularProgress size={24} color="inherit" /> : 'Sign in'}
              </Button>
            </Box>
          </CardContent>
        </Card>
      </Box>
      <Footer />
      <Snackbar open={logoutSuccess} autoHideDuration={4000} onClose={closeLogoutSuccess} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        <Alert onClose={closeLogoutSuccess} severity="success" variant="filled">You have been logged out successfully.</Alert>
      </Snackbar>
    </Box>
  );
}

import { Box, Typography } from '@mui/material';

export default function Footer() {
  return (
    <Box component="footer" sx={{ py: 2, borderTop: '1px solid #e5e7eb', textAlign: 'center', color: '#6b7280' }}>
      <Typography variant="body2">INFO6150 Assignment 10 · JobHub</Typography>
    </Box>
  );
}

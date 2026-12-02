import { Box, Typography } from '@mui/material';

export default function Footer() {
  return (
    <Box component="footer" sx={{ py: 3, borderTop: '1px solid', borderColor: 'divider', textAlign: 'center', color: 'text.secondary', bgcolor: 'background.paper' }}>
      <Typography variant="body2">Kartik Mane: INFO6150 Assignment 10</Typography>
    </Box>
  );
}

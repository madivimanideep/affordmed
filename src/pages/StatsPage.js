// StatsPage.js
import React, { useEffect, useState } from 'react';
import { getStats } from '../api';
import { Box, Typography, Paper } from '@mui/material';

export default function StatsPage() {
  const [data, setData] = useState([]);

  useEffect(() => {
    getStats()
      .then(setData)
      .catch(() => {});
  }, []);

  return (
    <Box p={3}>
      <Typography variant="h5">Shortened URLs</Typography>
      {data.map((u) => (
        <Paper key={u.shortcode} sx={{ p: 2, my: 1 }}>
          <Typography>
            Short: {window.location.origin + '/r/' + u.shortcode}
          </Typography>
          <Typography>Original: {u.longUrl}</Typography>
          <Typography>Clicks: {u.clicks}</Typography>
          <Typography>
            Created: {new Date(u.createdAt).toLocaleString()}
          </Typography>
          <Typography>
            Expires:{' '}
            {u.expiresAt
              ? new Date(u.expiresAt).toLocaleString()
              : 'N/A'}
          </Typography>
        </Paper>
      ))}
    </Box>
  );
}

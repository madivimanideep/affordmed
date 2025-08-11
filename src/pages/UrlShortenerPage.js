// UrlShortenerPage.js
import React, { useState } from 'react';
import { TextField, Button, Box, Typography, Grid, Paper } from '@mui/material';
import { createShort } from '../api';

export default function UrlShortenerPage() {
  const [rows, setRows] = useState([{ longUrl: '', validity: '30', shortcode: '' }]);
  const [results, setResults] = useState([]);
  const [error, setError] = useState(null);

  function validateUrl(url) {
    return /^https?:\/\/.+/.test(url);
  }

  const addRow = () => {
    setRows((prevRows) =>
      prevRows.length < 5
        ? [...prevRows, { longUrl: '', validity: '30', shortcode: '' }]
        : prevRows
    );
  };

  const handleSubmit = async () => {
    setError(null);
    const output = [];

    for (const r of rows) {
      if (!validateUrl(r.longUrl)) {
        setError('One or more URLs are invalid');
        return;
      }
      try {
        const payload = {
          longUrl: r.longUrl,
          validityMinutes: parseInt(r.validity || 30, 10),
          shortcode: r.shortcode || undefined
        };
        const res = await createShort(payload);
        output.push(res);
      } catch (err) {
        setError(err.response?.data?.error || err.message);
      }
    }
    setResults(output);
  };

  return (
    <Box p={3}>
      <Typography variant="h5">URL Shortener</Typography>

      {rows.map((r, i) => (
        <Paper key={i} sx={{ p: 2, my: 1 }}>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Original URL"
                value={r.longUrl}
                onChange={(e) => {
                  const copy = [...rows];
                  copy[i].longUrl = e.target.value;
                  setRows(copy);
                }}
              />
            </Grid>
            <Grid item xs={6} md={3}>
              <TextField
                fullWidth
                label="Validity (mins)"
                value={r.validity}
                onChange={(e) => {
                  const copy = [...rows];
                  copy[i].validity = e.target.value;
                  setRows(copy);
                }}
              />
            </Grid>
            <Grid item xs={6} md={3}>
              <TextField
                fullWidth
                label="Shortcode (optional)"
                value={r.shortcode}
                onChange={(e) => {
                  const copy = [...rows];
                  copy[i].shortcode = e.target.value;
                  setRows(copy);
                }}
              />
            </Grid>
          </Grid>
        </Paper>
      ))}

      <Box mt={2}>
        <Button variant="contained" onClick={addRow} sx={{ mr: 2 }}>
          Add
        </Button>
        <Button variant="contained" onClick={handleSubmit}>
          Create
        </Button>
      </Box>

      {error && (
        <Typography color="error" mt={2}>
          {error}
        </Typography>
      )}

      {results.length > 0 && (
        <Box mt={3}>
          <Typography variant="h6">Results</Typography>
          {results.map((r) => (
            <Paper key={r.shortcode} sx={{ p: 2, my: 1 }}>
              <Typography>
                Short:{' '}
                <a href={`/r/${r.shortcode}`}>
                  {window.location.origin + '/r/' + r.shortcode}
                </a>
              </Typography>
              <Typography>Original: {r.longUrl}</Typography>
              <Typography>
                Expires: {new Date(r.expiresAt).toLocaleString()}
              </Typography>
            </Paper>
          ))}
        </Box>
      )}
    </Box>
  );
}

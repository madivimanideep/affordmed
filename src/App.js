// App.js
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import UrlShortenerPage from './pages/UrlShortenerPage';
import StatsPage from './pages/StatsPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<UrlShortenerPage />} />
        <Route path="/stats" element={<StatsPage />} />
        {/* Redirect route handled by backend when visiting /r/:code */}
      </Routes>
    </BrowserRouter>
  );
}

import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { ClientPage } from './pages/ClientPage';
import { EmbedPage } from './pages/EmbedPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/c/:slug" element={<ClientPage />} />
        <Route path="/embed/:slug" element={<EmbedPage />} />
      </Routes>
    </BrowserRouter>
  );
}

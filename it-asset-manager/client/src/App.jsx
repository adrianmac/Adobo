import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Tickets from './pages/Tickets';
import Assets from './pages/Assets';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/tickets" element={<Tickets />} />
        <Route path="/assets" element={<Assets />} />
        <Route path="/clients" element={<div className="p-8">Clients Page (Coming Soon)</div>} />
        <Route path="/billing" element={<div className="p-8">Billing Page (Coming Soon)</div>} />
      </Routes>
    </Router>
  );
};

export default App;

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import Home from './pages/Home';
import Tracker from './pages/Tracker';

function App() {
  return (
    <Router>
      <div className="app-container">
        <header className="header">
          <div className="logo">
            <ShieldCheck color="var(--accent-color)" size={28} />
            SmartLocal
          </div>
          <div style={{color: 'var(--text-secondary)', fontSize: '0.9rem'}}>
             Trusted Professionals. Anytime.
          </div>
        </header>
        
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/track/:bookingId" element={<Tracker />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;

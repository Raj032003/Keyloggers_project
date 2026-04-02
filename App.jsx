import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Register from './pages/Register';
import Login from './pages/Login';
import VerifyOTP from './pages/VerifyOTP';
import Dashboard from './pages/Dashboard';

import Monitoring from './pages/Monitoring';

function App() {
  return (
    <Router>
      <div className="min-h-screen w-full font-mono text-black selection:bg-orange-400 selection:text-white flex flex-col">
        {/* Universal Marquee Header */}
        <div className="marquee-container fixed top-0 w-full z-50">
          <div className="marquee-content text-sm">
            <span className="marquee-item">SECURE PROTOCOL ACTIVE</span>
            <span className="marquee-item">UNAUTHORIZED ACCESS LOGGED</span>
            <span className="marquee-item">ALL ACTIVITY MONITORED</span>
            <span className="marquee-item">SECURE PROTOCOL ACTIVE</span>
            <span className="marquee-item">UNAUTHORIZED ACCESS LOGGED</span>
            <span className="marquee-item">ALL ACTIVITY MONITORED</span>
            <span className="marquee-item">SECURE PROTOCOL ACTIVE</span>
            <span className="marquee-item">UNAUTHORIZED ACCESS LOGGED</span>
            <span className="marquee-item">ALL ACTIVITY MONITORED</span>
          </div>
        </div>

        <div className="flex-1 w-full pt-10">
          <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/verify-otp" element={<VerifyOTP />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/monitoring" element={<Monitoring />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;

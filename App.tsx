import React from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Register from './pages/Register';
import AgentDashboard from './pages/AgentDashboard';
import WeddingServices from './pages/WeddingServices';
import Profile from './pages/Profile';
import Messages from './pages/Messages';
import VipCenter from './pages/VipCenter';
import { UserProvider } from './context/UserContext';

// Wrapper to conditionally hide Navbar on Agent Dashboard or VIP page
const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const hideNav = location.pathname.startsWith('/agent') || location.pathname.startsWith('/vip');

  return (
    <div className="max-w-md mx-auto bg-white min-h-screen relative shadow-2xl overflow-hidden">
      {/* Simulation Container for Mobile View on Desktop */}
      {children}
      {!hideNav && <Navbar />}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <UserProvider>
      <div className="bg-gray-200 min-h-screen flex justify-center font-sans">
        <Router>
          <Layout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/register" element={<Register />} />
              <Route path="/agent" element={<AgentDashboard />} />
              <Route path="/services" element={<WeddingServices />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/messages" element={<Messages />} />
              <Route path="/vip" element={<VipCenter />} />
            </Routes>
          </Layout>
        </Router>
      </div>
    </UserProvider>
  );
};

export default App;
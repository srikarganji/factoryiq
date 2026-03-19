import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import useAuthStore from './store/authStore';
import setupAxiosInterceptors from './utils/axiosConfig';

setupAxiosInterceptors();

// Layout & Pages
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import Projects from './pages/Projects';
import Production from './pages/Production';
import Profile from './pages/Profile';
import Quality from './pages/Quality';
import SupplyChain from './pages/SupplyChain';
import AfterSales from './pages/AfterSales';
import Documents from './pages/Documents';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';
import GenericPage from './pages/GenericPage';
import AccessDenied from './pages/AccessDenied';

const ProtectedRoute = ({ allowedRoles }) => {
  const user = useAuthStore(state => state.user);
  if (!user) return <Navigate to="/login" replace />;
  if (allowedRoles && !allowedRoles.includes(user.role)) return <Navigate to="/unauthorized" replace />;
  return <Outlet />;
};

function App() {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  const user = useAuthStore(state => state.user);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(theme === 'light' ? 'dark' : 'light');

  return (
    <Router>
      <Routes>
        <Route path="/login" element={user ? <Navigate to="/dashboard" /> : <Login />} />
        <Route path="/signup" element={user ? <Navigate to="/dashboard" /> : <SignUp />} />
        <Route path="/unauthorized" element={<AccessDenied />} />

        <Route path="/" element={<Layout toggleTheme={toggleTheme} currentTheme={theme} />}>
          <Route index element={<Navigate to="/dashboard" replace />} />

          {/* Accessible to All Authenticated Users */}
          <Route element={<ProtectedRoute />}>
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="profile" element={<Profile />} />
            <Route path="settings" element={<Settings />} />
          </Route>

          {/* Customer & Admin (And internal for supply based on reqs) */}
          <Route element={<ProtectedRoute allowedRoles={['Admin', 'Customer', 'Internal']} />}>
            <Route path="supply" element={<SupplyChain />} />
          </Route>

          <Route element={<ProtectedRoute allowedRoles={['Admin', 'Customer']} />}>
            <Route path="projects" element={<Projects />} />
            <Route path="service" element={<AfterSales />} />
            <Route path="documents" element={<Documents />} />
          </Route>

          {/* Internal & Admin */}
          <Route element={<ProtectedRoute allowedRoles={['Admin', 'Internal']} />}>
            <Route path="production" element={<Production />} />
            <Route path="quality" element={<Quality />} />
            <Route path="analytics" element={<Analytics />} />
          </Route>
        </Route>
      </Routes>
    </Router>
  );
}

export default App;

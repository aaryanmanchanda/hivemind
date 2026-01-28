// src/pages/Dashboard.jsx
import React, { useState } from 'react';
import { useAuth } from '../auth/AuthContext';
import NotesPanel from '../components/NotesPanel';
import Navbar from '../components/Navbar';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [themeKey, setThemeKey] = useState(localStorage.getItem('theme') || 'redBlack');

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div
      style={{
        height: '100vh',
        background: 'var(--bg-main)',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Navbar
        onSearch={setSearchQuery}
        onThemeChange={setThemeKey}
        onLogout={handleLogout}
      />

      <div style={{ flex: 1, minHeight: 0 }}>
        <NotesPanel searchQuery={searchQuery} themeKey={themeKey} />
      </div>
    </div>
  );
};

export default Dashboard;

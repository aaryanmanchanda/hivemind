// src/pages/Dashboard.jsx
import React from 'react';
import { useAuth } from '../auth/AuthContext';
import NotesPanel from '../components/NotesPanel';

const Dashboard = () => {
  const { logout } = useAuth();

  return (
    <div
      style={{
        height: '100vh',
        background: 'var(--bg-main)',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div style={{ marginBottom: 8 }}>
        <button className="button-primary" onClick={logout}>
          Logout
        </button>
      </div>

      <div style={{ flex: 1, minHeight: 0 }}>
        <NotesPanel />
      </div>
    </div>
  );
};

export default Dashboard;

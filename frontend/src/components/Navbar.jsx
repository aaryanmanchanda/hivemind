// src/components/Navbar.jsx
import React, { useEffect, useState } from 'react';
import { COLORWAYS, applyThemeVariables } from '../theme/theme';

const Navbar = ({ onSearch, onThemeChange, onLogout }) => {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'redBlack');

  useEffect(() => {
    applyThemeVariables(theme);
  }, []);

  const handleThemeChange = (e) => {
    const t = e.target.value;
    setTheme(t);
    localStorage.setItem('theme', t);
    applyThemeVariables(t);
    onThemeChange(t);
  };

  return (
    <div className="panel navbar">
      <span
        style={{
          fontSize: '1.6rem',
          fontWeight: 700,
          letterSpacing: '0.5px',
          marginRight: '8px',
        }}
      >
        Hivemind
      </span>

      <input
        className="search-input"
        placeholder="Search notes..."
        onChange={(e) => onSearch(e.target.value)}
      />

      <select className="theme-select" value={theme} onChange={handleThemeChange}>
        {Object.entries(COLORWAYS).map(([key, theme]) => (
          <option key={key} value={key}>
            {theme.name}
          </option>
        ))}
      </select>

      <button className="button-primary" onClick={onLogout}>
        Logout
      </button>
    </div>
  );
};

export default Navbar;

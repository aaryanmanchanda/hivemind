// src/main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { AuthProvider } from './auth/AuthContext';
import { applyThemeVariables, getThemesGrouped } from './theme/theme';
import './theme/global.css';

const preferredTheme = 'redBlack';

const { darkThemes } = getThemesGrouped();
if (darkThemes.find(([key]) => key === preferredTheme)) {
  applyThemeVariables(preferredTheme);
} else if (darkThemes.length > 0) {
  applyThemeVariables(darkThemes[0][0]);
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </AuthProvider>
  </React.StrictMode>
);

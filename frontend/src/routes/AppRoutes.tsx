import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Login } from '../pages/Login';
import { Register } from '../pages/Register';
import { Dashboard } from '../pages/Dashboard';
import { Leads } from '../pages/Leads';
import { LeadDetails } from '../pages/LeadDetails';
import { ProtectedRoute } from './ProtectedRoute.tsx';

interface AppRoutesProps {
  toggleDarkMode: () => void;
  darkMode: boolean;
}

export const AppRoutes: React.FC<AppRoutesProps> = ({ toggleDarkMode, darkMode }) => {
  return (
    <Routes>
      <Route path="/login" element={<Login toggleDarkMode={toggleDarkMode} darkMode={darkMode} />} />
      <Route path="/register" element={<Register toggleDarkMode={toggleDarkMode} darkMode={darkMode} />} />

      {/* Protected Routes */}
      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<Dashboard toggleDarkMode={toggleDarkMode} darkMode={darkMode} />} />
        <Route path="/leads" element={<Leads toggleDarkMode={toggleDarkMode} darkMode={darkMode} />} />
        <Route path="/leads/:id" element={<LeadDetails toggleDarkMode={toggleDarkMode} darkMode={darkMode} />} />
      </Route>

      {/* Default Redirection */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
};

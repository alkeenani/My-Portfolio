import React from 'react';
import { AuthProvider } from '../context/AuthContext';
import ProtectedRoute from '../components/ProtectedRoute';
import Dashboard from './Dashboard';

const DashboardRoute: React.FC = () => (
  <AuthProvider>
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  </AuthProvider>
);

export default DashboardRoute;

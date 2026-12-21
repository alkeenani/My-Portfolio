import React from 'react';
import { AuthProvider } from '../context/AuthContext';
import Login from './Login';

const LoginRoute: React.FC = () => (
  <AuthProvider>
    <Login />
  </AuthProvider>
);

export default LoginRoute;

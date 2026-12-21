import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Cursor from './components/Cursor/Cursor';
import Home from './pages/Home';
import './index.css';

// Admin routes (Firebase Auth + Firestore) are lazy-loaded so visitors
// never download Firebase just to view the portfolio.
const Login = lazy(() => import('./pages/LoginRoute'));
const Dashboard = lazy(() => import('./pages/DashboardRoute'));

const App: React.FC = () => {
  return (
    <Router>
      <div className="app">
        <Cursor />
        <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </Suspense>
      </div>
    </Router>
  );
};

export default App;

import React from 'react';
import { Route, Routes } from 'react-router-dom';

// Pages & Route Guards
import HomePage from '../pages/home/HomePage.jsx';
import LoginPage from '../pages/auth/signup/LoginPage.jsx';
import SignupPage from '../pages/auth/signup/SignupPage.jsx';
import ProtectRoute from '../pages/auth/ProtectRoute.jsx';
import PublicRoute from '../pages/auth/PublicRoute.jsx';

const AppRoutes = () => {
  return (
    <Routes>
      {/* Protected Routes */}
      <Route
        path="/"
        element={
          <ProtectRoute>
            <HomePage />
          </ProtectRoute>
        }
      />

      {/* Public Auth Routes */}
      <Route
        path="/login"
        element={
          <PublicRoute>
            <LoginPage />
          </PublicRoute>
        }
      />
      <Route
        path="/signup"
        element={
          <PublicRoute>
            <SignupPage />
          </PublicRoute>
        }
      />
    </Routes>
  );
};

export default AppRoutes;
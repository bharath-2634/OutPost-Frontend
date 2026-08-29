import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { GoogleOAuthProvider } from '@react-oauth/google'
import { AuthProvider } from '@auth/context/AuthContext'
import { ProtectedRoute } from '@auth/components/ProtectedRoute'
import { LoginPage } from '@auth/components/LoginPage'
import { RegisterPage } from '@auth/components/RegisterPage'
import { DashboardLayout } from '@dashboard/pages/DashboardLayout'
import './App.css'

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || ''

function App() {
  if (!GOOGLE_CLIENT_ID) {
    return (
      <div className="app-error">
        <h2>Configuration Error</h2>
        <p>Google Client ID is not configured.</p>
        <p>Please set VITE_GOOGLE_CLIENT_ID in your .env.local file</p>
      </div>
    )
  }

  return (
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* Protected Routes */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <DashboardLayout />
                </ProtectedRoute>
              }
            />

            {/* Fallback Routes */}
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </GoogleOAuthProvider>
  )
}

export default App

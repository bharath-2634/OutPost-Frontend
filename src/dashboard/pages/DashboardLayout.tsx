/**
 * Dashboard Layout Component
 * Main dashboard wrapper (will be implemented fully in next phase)
 */

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@auth/context/AuthContext';
import './DashboardLayout.css';

export function DashboardLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login', { replace: true });
    } catch (err) {
      console.error('Logout failed:', err);
    }
  };

  return (
    <div className="dashboard-page">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-container">
          <h1 className="header-logo">ReachInbox</h1>
          <div className="header-user">
            {user?.avatarUrl && (
              <img
                src={user.avatarUrl}
                alt={user.name}
                className="user-avatar"
              />
            )}
            <div className="user-info">
              <p className="user-name">{user?.name}</p>
              <p className="user-email">{user?.email}</p>
            </div>
            <button
              onClick={handleLogout}
              className="logout-button"
              title="Logout"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="dashboard-main">
        <div className="dashboard-container">
          <div className="welcome-section">
            <h2>Welcome to ReachInbox Dashboard</h2>
            <p>Email Scheduler & Outreach Management</p>
          </div>

          <div className="coming-soon">
            <p>🚀 Dashboard features coming soon...</p>
            <ul>
              <li>Schedule Emails</li>
              <li>View Scheduled Emails</li>
              <li>View Sent Emails</li>
              <li>Analytics & Reports</li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}

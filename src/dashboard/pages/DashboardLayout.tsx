/**
 * Dashboard Layout Component
 * Includes Profile Dropdown Integration for Ethereal Email Sender Accounts
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@auth/context/AuthContext';
import { useSenders } from '../../hooks/useSenders';
import { SenderSelectDropdown } from '../../components/senders/SenderSelectDropdown';
import { CreateSenderModal } from '../../components/senders/CreateSenderModal';
import { SenderStatusBadge } from '../../components/senders/SenderStatusBadge';
import { Plus, Trash2, LogOut, Mail, Loader2 } from 'lucide-react';
import './DashboardLayout.css';

interface EmailItem {
  id: string;
  recipient: string;
  badgeTime: string;
  subject: string;
  snippet: string;
  starred?: boolean;
  type: 'scheduled' | 'sent';
}

const INITIAL_EMAILS: EmailItem[] = [
  {
    id: '1',
    recipient: 'John Smith',
    badgeTime: 'Tue 9:15:12 AM',
    subject: 'Meeting follow-up - Scheduled',
    snippet: 'Hi John, just wanted to follow up on our meeting...',
    type: 'scheduled',
    starred: false,
  },
  {
    id: '2',
    recipient: 'Olive',
    badgeTime: 'Thu 8:15:12 PM',
    subject: "Ramit, great to meet you - you'll love it",
    snippet: 'Hi Olive, just wanted to follow up on our meeting...',
    type: 'scheduled',
    starred: false,
  },
  {
    id: '3',
    recipient: 'Alex Rivera',
    badgeTime: 'Fri 10:30:00 AM',
    subject: 'Product Demo & Next Steps',
    snippet: 'Hey Alex, looking forward to showing you the latest updates...',
    type: 'scheduled',
    starred: true,
  },
  {
    id: '4',
    recipient: 'Sarah Connor',
    badgeTime: 'Mon 2:00:00 PM',
    subject: 'Q3 Strategy Review',
    snippet: 'Hi Sarah, attached is the Q3 strategy doc for your review...',
    type: 'scheduled',
    starred: false,
  },
  {
    id: '5',
    recipient: 'Tech Operations',
    badgeTime: 'Yesterday 4:20 PM',
    subject: 'System Maintenance Notification',
    snippet: 'All systems operational. Scheduled maintenance completed successfully...',
    type: 'sent',
    starred: true,
  },
  {
    id: '6',
    recipient: 'David Miller',
    badgeTime: '2 days ago',
    subject: 'Contract Renewal Discussion',
    snippet: 'Hi David, following up on our contract renewal conversation from last week...',
    type: 'sent',
    starred: false,
  },
];

export function DashboardLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { senders, createSender, isCreating, deleteSender } = useSenders();

  const [activeTab, setActiveTab] = useState<'scheduled' | 'sent'>('scheduled');
  const [searchQuery, setSearchQuery] = useState('');
  const [emails, setEmails] = useState<EmailItem[]>(INITIAL_EMAILS);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showComposeModal, setShowComposeModal] = useState(false);
  const [showCreateSenderModal, setShowCreateSenderModal] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // New Email Form State
  const [selectedSenderId, setSelectedSenderId] = useState('');
  const [composeTo, setComposeTo] = useState('');
  const [composeSubject, setComposeSubject] = useState('');
  const [composeBody, setComposeBody] = useState('');

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login', { replace: true });
    } catch (err) {
      console.error('Logout failed:', err);
    }
  };

  const handleDeleteSender = async (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (window.confirm('Delete this Ethereal sender account?')) {
      try {
        await deleteSender(id);
      } catch (err) {
        console.error('Failed to delete sender:', err);
      }
    }
  };

  const toggleStar = (id: string) => {
    setEmails((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, starred: !item.starred } : item
      )
    );
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
    }, 800);
  };

  const handleSendCompose = (e: React.FormEvent) => {
    e.preventDefault();
    if (!composeTo || !composeSubject) return;

    const newEmail: EmailItem = {
      id: Date.now().toString(),
      recipient: composeTo,
      badgeTime: 'Just now',
      subject: composeSubject,
      snippet: composeBody || 'No preview text',
      type: 'scheduled',
      starred: false,
    };

    setEmails([newEmail, ...emails]);
    setComposeTo('');
    setComposeSubject('');
    setComposeBody('');
    setSelectedSenderId('');
    setShowComposeModal(false);
  };

  // Filter emails based on active tab & search query
  const filteredEmails = emails.filter((email) => {
    const matchesTab = email.type === activeTab;
    const matchesSearch =
      email.recipient.toLowerCase().includes(searchQuery.toLowerCase()) ||
      email.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      email.snippet.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const scheduledCount = emails.filter((e) => e.type === 'scheduled').length;
  const sentCount = emails.filter((e) => e.type === 'sent').length;

  const displayName = user?.name || 'Oliver Brown';
  const displayEmail = user?.email || 'oliver.brown@domain.io';

  const pendingCount = senders.filter((s) => s.status === 'PENDING').length;

  return (
    <div className="dashboard-root">
      {/* Top Header / Bar */}
      <header className="dashboard-topbar">
        <div className="brand-logo" title="OMG ReachInbox">
          <span>OMG</span>
        </div>

        {/* Center Search & Action Bar */}
        <div className="header-search-container">
          <div className="search-input-wrapper">
            <svg
              className="search-icon"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              type="text"
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>

          <button
            className="action-icon-button"
            title="Filter"
            aria-label="Filter"
          >
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.8}
                d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
              />
            </svg>
          </button>

          <button
            className={`action-icon-button ${isRefreshing ? 'spinning' : ''}`}
            title="Refresh"
            onClick={handleRefresh}
            aria-label="Refresh"
          >
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.8}
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              />
            </svg>
          </button>
        </div>
      </header>

      {/* Body Container: Sidebar + Content */}
      <div className="dashboard-body">
        {/* Left Sidebar */}
        <aside className="dashboard-sidebar">
          {/* User Profile Pill */}
          <div className="profile-card-wrapper">
            <div
              className="profile-card"
              onClick={() => setShowProfileMenu(!showProfileMenu)}
            >
              <div className="profile-avatar">
                {user?.avatarUrl ? (
                  <img src={user.avatarUrl} alt={displayName} />
                ) : (
                  <div className="avatar-placeholder">
                    {displayName.charAt(0).toUpperCase()}
                  </div>
                )}
              </div>
              <div className="profile-details">
                <span className="profile-name">{displayName}</span>
                <span className="profile-email">{displayEmail}</span>
              </div>
              <svg
                className={`chevron-icon ${showProfileMenu ? 'open' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </div>

            {/* Profile Dropdown Menu (Matches User Screenshot & Features Ethereal Email Creation) */}
            {showProfileMenu && (
              <div className="profile-dropdown-menu">
                {/* Main User Info */}
                <div className="dropdown-user-info">
                  <p className="dropdown-name">{displayName}</p>
                  <p className="dropdown-email">{displayEmail}</p>
                </div>

                <hr className="dropdown-divider" />

                {/* Ethereal Accounts Section */}
                <div className="ethereal-accounts-section">
                  <div className="ethereal-section-header">
                    <span className="section-title">ETHEREAL SENDER ACCOUNTS</span>
                    {pendingCount > 0 && (
                      <span className="pending-pill" title="Polling pending accounts">
                        <Loader2 className="w-3 h-3 animate-spin text-amber-500" />
                      </span>
                    )}
                  </div>

                  {senders.length === 0 ? (
                    <div className="empty-senders-hint">
                      <Mail className="w-4 h-4 text-gray-400" />
                      <span>No Ethereal accounts added yet</span>
                    </div>
                  ) : (
                    <div className="senders-list-container">
                      {senders.map((sender) => (
                        <div key={sender.id} className="sender-dropdown-item">
                          <div className="sender-info">
                            <span className="sender-display-name">
                              {sender.displayName}
                            </span>
                            <span className="sender-email-text">
                              {sender.email || 'Provisioning Ethereal email...'}
                            </span>
                          </div>
                          <div className="sender-actions">
                            <SenderStatusBadge status={sender.status} />
                            <button
                              onClick={(e) => handleDeleteSender(e, sender.id)}
                              className="delete-sender-icon"
                              title="Delete Ethereal sender"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Add New Ethereal Email Button inside Dropdown */}
                  <button
                    type="button"
                    className="add-ethereal-email-dropdown-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowCreateSenderModal(true);
                    }}
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add new Ethereal Email</span>
                  </button>
                </div>

                <hr className="dropdown-divider" />

                {/* Red Logout Button */}
                <button onClick={handleLogout} className="dropdown-logout-btn">
                  <LogOut className="w-4 h-4 text-rose-500" />
                  <span>Logout</span>
                </button>
              </div>
            )}
          </div>

          {/* Compose Button */}
          <button
            className="compose-button"
            onClick={() => setShowComposeModal(true)}
          >
            Compose
          </button>

          {/* Core Section Header */}
          <div className="sidebar-section-title">CORE</div>

          {/* Sidebar Navigation */}
          <nav className="sidebar-nav">
            <button
              className={`nav-item ${activeTab === 'scheduled' ? 'active' : ''}`}
              onClick={() => setActiveTab('scheduled')}
            >
              <div className="nav-item-left">
                <svg
                  className="nav-icon"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span className="nav-label">Scheduled</span>
              </div>
              <span className="nav-count">{scheduledCount}</span>
            </button>

            <button
              className={`nav-item ${activeTab === 'sent' ? 'active' : ''}`}
              onClick={() => setActiveTab('sent')}
            >
              <div className="nav-item-left">
                <svg
                  className="nav-icon"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                  />
                </svg>
                <span className="nav-label">Sent</span>
              </div>
              <span className="nav-count">{sentCount}</span>
            </button>
          </nav>
        </aside>

        {/* Main Content Area */}
        <main className="dashboard-content">
          <div className="email-list">
            {filteredEmails.length === 0 ? (
              <div className="empty-state">
                <p>No {activeTab} emails found</p>
              </div>
            ) : (
              filteredEmails.map((email) => (
                <div key={email.id} className="email-row">
                  <div className="email-recipient">
                    <span>To: {email.recipient}</span>
                  </div>

                  <div className="email-badge-container">
                    <span className="time-badge">
                      <svg
                        className="badge-clock-icon"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      {email.badgeTime}
                    </span>
                  </div>

                  <div className="email-subject-snippet">
                    <span className="email-subject">{email.subject}</span>
                    <span className="subject-separator"> - </span>
                    <span className="email-snippet">{email.snippet}</span>
                  </div>

                  <button
                    className={`star-button ${email.starred ? 'starred' : ''}`}
                    onClick={() => toggleStar(email.id)}
                    aria-label="Star email"
                  >
                    <svg
                      fill={email.starred ? '#F59E0B' : 'none'}
                      stroke={email.starred ? '#F59E0B' : '#D1D5DB'}
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.8}
                        d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
                      />
                    </svg>
                  </button>
                </div>
              ))
            )}
          </div>
        </main>
      </div>

      {/* Compose Email Modal */}
      {showComposeModal && (
        <div className="modal-overlay" onClick={() => setShowComposeModal(false)}>
          <div className="compose-modal" onClick={(e) => e.stopPropagation()}>
            <div className="compose-modal-header">
              <h3>New Message</h3>
              <button
                className="close-modal-btn"
                onClick={() => setShowComposeModal(false)}
              >
                ×
              </button>
            </div>
            <form onSubmit={handleSendCompose} className="compose-modal-form">
              {/* Sender Account Selection */}
              <div className="compose-field-group">
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    From (Sender Account):
                  </label>
                  <button
                    type="button"
                    onClick={() => setShowCreateSenderModal(true)}
                    className="text-xs text-emerald-600 hover:text-emerald-700 font-semibold hover:underline"
                  >
                    + Add new Ethereal Email
                  </button>
                </div>
                <SenderSelectDropdown
                  senders={senders}
                  selectedSenderId={selectedSenderId}
                  onSelectSender={setSelectedSenderId}
                />
              </div>

              <div className="compose-field">
                <label>To:</label>
                <input
                  type="email"
                  placeholder="Recipient Email"
                  value={composeTo}
                  onChange={(e) => setComposeTo(e.target.value)}
                  required
                />
              </div>
              <div className="compose-field">
                <label>Subject:</label>
                <input
                  type="text"
                  placeholder="Subject"
                  value={composeSubject}
                  onChange={(e) => setComposeSubject(e.target.value)}
                  required
                />
              </div>
              <div className="compose-field body-field">
                <textarea
                  placeholder="Write your email here..."
                  value={composeBody}
                  onChange={(e) => setComposeBody(e.target.value)}
                  rows={6}
                ></textarea>
              </div>
              <div className="compose-modal-actions">
                <button type="submit" className="submit-compose-btn">
                  Schedule Email
                </button>
                <button
                  type="button"
                  className="cancel-compose-btn"
                  onClick={() => setShowComposeModal(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add New Ethereal Email Modal */}
      <CreateSenderModal
        isOpen={showCreateSenderModal}
        onClose={() => setShowCreateSenderModal(false)}
        onSubmit={createSender}
        isCreating={isCreating}
      />
    </div>
  );
}

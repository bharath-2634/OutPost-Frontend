import React, { useState } from 'react';
import { CreateSenderPayload } from '../../types/sender';
import { X, Sparkles, Loader2 } from 'lucide-react';
import './CreateSenderModal.css';

interface CreateSenderModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (payload: CreateSenderPayload) => Promise<any>;
  isCreating: boolean;
}

export const CreateSenderModal: React.FC<CreateSenderModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  isCreating,
}) => {
  const [displayName, setDisplayName] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!displayName.trim()) {
      setError('Please enter a display name for the sender account.');
      return;
    }

    try {
      setError(null);
      await onSubmit({
        displayName: displayName.trim(),
        avatarUrl: avatarUrl.trim() || null,
      });
      setDisplayName('');
      setAvatarUrl('');
      onClose();
    } catch (err: any) {
      setError(
        err.response?.data?.message || err.message || 'Failed to create Ethereal email sender.'
      );
    }
  };

  return (
    <div className="sender-modal-overlay" onClick={onClose}>
      <div className="sender-modal-card" onClick={(e) => e.stopPropagation()}>
        {/* Modal Header */}
        <div className="sender-modal-header">
          <div className="sender-modal-header-left">
            <div className="sender-modal-icon-badge">
              <Sparkles className="w-5 h-5" />
            </div>
            <div className="sender-modal-title-group">
              <h3>Add New Ethereal Email</h3>
              <p>Auto-provision a test SMTP sender account</p>
            </div>
          </div>
          <button onClick={onClose} className="sender-modal-close-btn">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmit} className="sender-modal-form">
          {error && <div className="sender-modal-error">{error}</div>}

          <div className="sender-modal-field">
            <label className="sender-modal-label">
              Sender Display Name <span className="required-star">*</span>
            </label>
            <input
              type="text"
              placeholder="e.g. John Doe or Sales Outreach"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="sender-modal-input"
              required
              disabled={isCreating}
              autoFocus
            />
            <p className="sender-modal-hint">
              This name will appear as the sender name on outgoing emails.
            </p>
          </div>

          <div className="sender-modal-field">
            <label className="sender-modal-label">
              Avatar URL <span className="optional-tag">(Optional)</span>
            </label>
            <input
              type="url"
              placeholder="https://example.com/avatar.png"
              value={avatarUrl}
              onChange={(e) => setAvatarUrl(e.target.value)}
              className="sender-modal-input"
              disabled={isCreating}
            />
          </div>

          <div className="sender-modal-info-box">
            <span className="info-title">🚀 Instant Background Creation:</span>
            <p>
              Your Ethereal test credentials will be generated asynchronously in the background. Account creation won't block your workflow.
            </p>
          </div>

          {/* Form Actions */}
          <div className="sender-modal-actions">
            <button
              type="button"
              onClick={onClose}
              className="sender-modal-cancel-btn"
              disabled={isCreating}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isCreating || !displayName.trim()}
              className="sender-modal-submit-btn"
            >
              {isCreating ? (
                <>
                  <Loader2 className="w-4 h-4 spin-icon" />
                  Requesting...
                </>
              ) : (
                'Add Ethereal Email'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

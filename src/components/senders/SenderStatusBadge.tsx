import React from 'react';
import { SenderStatus } from '../../types/sender';
import { Loader2, CheckCircle2, AlertTriangle, PowerOff } from 'lucide-react';
import './SenderStatusBadge.css';

interface SenderStatusBadgeProps {
  status: SenderStatus;
}

export const SenderStatusBadge: React.FC<SenderStatusBadgeProps> = ({ status }) => {
  switch (status) {
    case 'PENDING':
      return (
        <span className="sender-badge sender-badge-pending">
          <Loader2 className="badge-spin-icon" />
          Creating...
        </span>
      );
    case 'ACTIVE':
      return (
        <span className="sender-badge sender-badge-active">
          <CheckCircle2 className="w-3 h-3" />
          Active
        </span>
      );
    case 'FAILED':
      return (
        <span className="sender-badge sender-badge-failed">
          <AlertTriangle className="w-3 h-3" />
          Failed
        </span>
      );
    case 'DISABLED':
      return (
        <span className="sender-badge sender-badge-disabled">
          <PowerOff className="w-3 h-3" />
          Disabled
        </span>
      );
    default:
      return null;
  }
};

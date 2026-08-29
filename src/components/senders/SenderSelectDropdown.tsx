import React from 'react';
import { SenderAccount } from '../../types/sender';
import './SenderSelectDropdown.css';

interface SenderSelectDropdownProps {
  senders: SenderAccount[];
  selectedSenderId: string;
  onSelectSender: (senderId: string) => void;
  className?: string;
}

export const SenderSelectDropdown: React.FC<SenderSelectDropdownProps> = ({
  senders,
  selectedSenderId,
  onSelectSender,
  className = '',
}) => {
  return (
    <select
      value={selectedSenderId}
      onChange={(e) => onSelectSender(e.target.value)}
      className={`sender-select-element ${className}`}
    >
      <option value="">Select a Sender Account</option>
      {senders.map((sender) => {
        const isActive = sender.status === 'ACTIVE';
        const isPending = sender.status === 'PENDING';

        let labelText = `${sender.displayName}`;
        if (sender.email) {
          labelText += ` (${sender.email})`;
        } else if (isPending) {
          labelText += ` (Creating account...)`;
        }

        if (!isActive) {
          labelText += ` - [${sender.status}]`;
        }

        return (
          <option key={sender.id} value={sender.id} disabled={!isActive}>
            {labelText}
          </option>
        );
      })}
    </select>
  );
};

import React from 'react';
import { SenderAccount } from '../../types/sender';
import { SenderStatusBadge } from './SenderStatusBadge';
import { Trash2, Power, RotateCcw } from 'lucide-react';

interface SenderCardProps {
  sender: SenderAccount;
  onDelete: (id: string) => void;
  onToggleStatus: (id: string, currentStatus: string) => void;
  onRetry?: (id: string) => void;
}

export const SenderCard: React.FC<SenderCardProps> = ({
  sender,
  onDelete,
  onToggleStatus,
  onRetry,
}) => {
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((part) => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
  };

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 hover:border-gray-300 transition-all shadow-sm hover:shadow-md flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between mb-3 gap-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white font-bold text-sm shadow-sm flex-shrink-0">
              {sender.avatarUrl ? (
                <img
                  src={sender.avatarUrl}
                  alt={sender.displayName}
                  className="w-full h-full rounded-full object-cover"
                />
              ) : (
                getInitials(sender.displayName)
              )}
            </div>
            <div className="overflow-hidden">
              <h4 className="text-gray-900 font-semibold text-base truncate">
                {sender.displayName}
              </h4>
              <p className="text-xs text-gray-500 font-mono truncate">
                {sender.email || 'Provisioning Ethereal email...'}
              </p>
            </div>
          </div>
          <SenderStatusBadge status={sender.status} />
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
        <span className="font-mono bg-gray-100 px-2 py-0.5 rounded text-gray-600 font-medium">
          {sender.provider}
        </span>

        <div className="flex items-center gap-2">
          {sender.status === 'FAILED' && onRetry && (
            <button
              onClick={() => onRetry(sender.id)}
              className="inline-flex items-center gap-1 px-2 py-1 bg-amber-50 text-amber-700 hover:bg-amber-100 rounded-md font-medium transition-colors"
              title="Retry Account Provisioning"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Retry
            </button>
          )}

          {(sender.status === 'ACTIVE' || sender.status === 'DISABLED') && (
            <button
              onClick={() => onToggleStatus(sender.id, sender.status)}
              className={`p-1.5 rounded-md transition-colors ${
                sender.status === 'ACTIVE'
                  ? 'hover:bg-slate-100 text-gray-400 hover:text-gray-700'
                  : 'hover:bg-emerald-50 text-emerald-600'
              }`}
              title={sender.status === 'ACTIVE' ? 'Disable Sender' : 'Enable Sender'}
            >
              <Power className="w-4 h-4" />
            </button>
          )}

          <button
            onClick={() => onDelete(sender.id)}
            className="p-1.5 hover:bg-rose-50 text-gray-400 hover:text-rose-600 rounded-md transition-colors"
            title="Delete Sender"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

/**
 * Sender Management Module TypeScript Interfaces
 */

export type SenderProvider = 'ETHEREAL';

export type SenderStatus = 'PENDING' | 'ACTIVE' | 'FAILED' | 'DISABLED';

export interface SenderAccount {
  id: string;
  displayName: string;
  email: string | null;
  avatarUrl: string | null;
  provider: SenderProvider;
  status: SenderStatus;
  createdAt: string;
  updatedAt: string;
}

export interface CreateSenderPayload {
  displayName: string;
  avatarUrl?: string | null;
}

export interface UpdateSenderPayload {
  displayName?: string;
  avatarUrl?: string | null;
  status?: 'ACTIVE' | 'DISABLED';
}

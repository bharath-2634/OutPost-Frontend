/**
 * Sender Service - API Calls for Sender Management
 */

import api from '../auth/services/api';
import {
  SenderAccount,
  CreateSenderPayload,
  UpdateSenderPayload,
} from '../types/sender';

export const senderService = {
  /**
   * Fetch all sender accounts for the authenticated user
   */
  getSenders: async (): Promise<SenderAccount[]> => {
    const response = await api.get<SenderAccount[]>('/v1/senders');
    return response.data;
  },

  /**
   * Fetch a single sender account by ID
   */
  getSenderById: async (id: string): Promise<SenderAccount> => {
    const response = await api.get<SenderAccount>(`/v1/senders/${id}`);
    return response.data;
  },

  /**
   * Create a new Ethereal sender account (Returns 202 Accepted with status PENDING)
   */
  createSender: async (payload: CreateSenderPayload): Promise<SenderAccount> => {
    const response = await api.post<SenderAccount>('/v1/senders', payload);
    return response.data;
  },

  /**
   * Update sender account metadata or status
   */
  updateSender: async (
    id: string,
    payload: UpdateSenderPayload
  ): Promise<SenderAccount> => {
    const response = await api.patch<SenderAccount>(`/v1/senders/${id}`, payload);
    return response.data;
  },

  /**
   * Delete or disable sender account
   */
  deleteSender: async (
    id: string
  ): Promise<{ message: string; status: string }> => {
    const response = await api.delete<{ message: string; status: string }>(
      `/v1/senders/${id}`
    );
    return response.data;
  },
};

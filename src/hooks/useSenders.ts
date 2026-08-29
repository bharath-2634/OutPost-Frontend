/**
 * Custom React Query Hook for Sender Management with Automatic Background Polling
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { senderService } from '../services/senderService';
import {
  SenderAccount,
  CreateSenderPayload,
  UpdateSenderPayload,
} from '../types/sender';

export function useSenders() {
  const queryClient = useQueryClient();

  // Query senders list with polling for PENDING statuses
  const query = useQuery<SenderAccount[]>({
    queryKey: ['senders'],
    queryFn: async () => {
      return await senderService.getSenders();
    },
    // Auto-poll every 2.5 seconds IF any sender is in 'PENDING' status
    refetchInterval: (queryState) => {
      const senders = queryState.state.data;
      const hasPending = senders?.some((s) => s.status === 'PENDING');
      return hasPending ? 2500 : false;
    },
  });

  // Create Sender Mutation
  const createSenderMutation = useMutation({
    mutationFn: async (payload: CreateSenderPayload) => {
      return await senderService.createSender(payload);
    },
    onSuccess: (newSender) => {
      // Optimistically update query cache with new PENDING item
      queryClient.setQueryData<SenderAccount[]>(['senders'], (old = []) => [
        newSender,
        ...old,
      ]);
      // Invalidate to trigger polling immediately
      queryClient.invalidateQueries({ queryKey: ['senders'] });
    },
  });

  // Delete Sender Mutation
  const deleteSenderMutation = useMutation({
    mutationFn: async (id: string) => {
      return await senderService.deleteSender(id);
    },
    onSuccess: (_, deletedId) => {
      queryClient.setQueryData<SenderAccount[]>(['senders'], (old = []) =>
        old.filter((s) => s.id !== deletedId)
      );
      queryClient.invalidateQueries({ queryKey: ['senders'] });
    },
  });

  // Update Sender Status Mutation
  const updateSenderMutation = useMutation({
    mutationFn: async ({
      id,
      payload,
    }: {
      id: string;
      payload: UpdateSenderPayload;
    }) => {
      return await senderService.updateSender(id, payload);
    },
    onSuccess: (updatedSender) => {
      queryClient.setQueryData<SenderAccount[]>(['senders'], (old = []) =>
        old.map((s) => (s.id === updatedSender.id ? updatedSender : s))
      );
      queryClient.invalidateQueries({ queryKey: ['senders'] });
    },
  });

  return {
    senders: query.data ?? [],
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
    refetch: query.refetch,
    createSender: createSenderMutation.mutateAsync,
    isCreating: createSenderMutation.isPending,
    deleteSender: deleteSenderMutation.mutateAsync,
    isDeleting: deleteSenderMutation.isPending,
    updateSender: updateSenderMutation.mutateAsync,
    isUpdating: updateSenderMutation.isPending,
  };
}

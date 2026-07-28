import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { disputesApi, notificationsApi } from '@/lib/api/disputes';
import { DisputeFormData } from '@/lib/validators/transaction';
import { useUIStore } from '@/store/useUIStore';

export function useDisputes() {
  const queryClient = useQueryClient();
  const addToast = useUIStore((state) => state.addToast);

  const disputesQuery = useQuery({
    queryKey: ['disputes'],
    queryFn: () => disputesApi.getDisputes(),
  });

  const createDisputeMutation = useMutation({
    mutationFn: ({ txId, txTitle, amount, data }: { txId: string; txTitle: string; amount: number; data: DisputeFormData }) =>
      disputesApi.createDispute(txId, txTitle, amount, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['disputes'] });
      queryClient.invalidateQueries({ queryKey: ['transactions'] });
      addToast({ type: 'success', message: 'Dispute ticket opened. Escrow resolution team notified.' });
    },
    onError: (err: any) => {
      addToast({ type: 'error', message: err.message || 'Failed to raise dispute.' });
    },
  });

  return {
    disputes: disputesQuery.data || [],
    isLoading: disputesQuery.isLoading,
    createDispute: createDisputeMutation.mutateAsync,
    isCreating: createDisputeMutation.isPending,
  };
}

export function useNotifications() {
  const queryClient = useQueryClient();

  const notificationsQuery = useQuery({
    queryKey: ['notifications'],
    queryFn: () => notificationsApi.getNotifications(),
    refetchInterval: 30000, // Poll every 30s when active
  });

  const markReadMutation = useMutation({
    mutationFn: (id: string) => notificationsApi.markAsRead(id),
    onSuccess: (updated) => {
      queryClient.setQueryData(['notifications'], updated);
    },
  });

  const markAllReadMutation = useMutation({
    mutationFn: () => notificationsApi.markAllAsRead(),
    onSuccess: (updated) => {
      queryClient.setQueryData(['notifications'], updated);
    },
  });

  const unreadCount = (notificationsQuery.data || []).filter((n) => !n.read).length;

  return {
    notifications: notificationsQuery.data || [],
    unreadCount,
    isLoading: notificationsQuery.isLoading,
    markAsRead: markReadMutation.mutateAsync,
    markAllAsRead: markAllReadMutation.mutateAsync,
  };
}

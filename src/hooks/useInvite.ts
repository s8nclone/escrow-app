import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { invitesApi } from '@/lib/api/invites';
import { useUIStore } from '@/store/useUIStore';

export function useInvite(token: string) {
  const queryClient = useQueryClient();
  const addToast = useUIStore((state) => state.addToast);

  const inviteQuery = useQuery({
    queryKey: ['invite', token],
    queryFn: () => invitesApi.getInviteByToken(token),
    enabled: !!token,
  });

  const acceptMutation = useMutation({
    mutationFn: () => invitesApi.acceptInvite(token),
    onSuccess: (updatedTx) => {
      queryClient.invalidateQueries({ queryKey: ['transactions'] });
      queryClient.setQueryData(['invite', token], updatedTx);
      addToast({ type: 'success', message: 'You have accepted the transaction agreement!' });
    },
    onError: (err: any) => {
      addToast({ type: 'error', message: err.message || 'Failed to accept invite.' });
    },
  });

  return {
    invite: inviteQuery.data,
    isLoading: inviteQuery.isLoading,
    acceptInvite: acceptMutation.mutateAsync,
    isAccepting: acceptMutation.isPending,
  };
}

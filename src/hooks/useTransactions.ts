import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { transactionsApi } from '@/lib/api/transactions';
import { NewTransactionFormData } from '@/lib/validators/transaction';
import { useUIStore } from '@/store/useUIStore';

export function useTransactions(filters?: { status?: string; role?: string; search?: string }) {
  const queryClient = useQueryClient();
  const addToast = useUIStore((state) => state.addToast);

  const transactionsQuery = useQuery({
    queryKey: ['transactions', filters],
    queryFn: () => transactionsApi.getTransactions(filters),
    staleTime: 60 * 1000,
  });

  const createTransactionMutation = useMutation({
    mutationFn: (data: NewTransactionFormData) => transactionsApi.createTransaction(data),
    onSuccess: (newTx) => {
      queryClient.invalidateQueries({ queryKey: ['transactions'] });
      addToast({ type: 'success', message: 'Transaction link generated successfully!' });
    },
    onError: (err: any) => {
      addToast({ type: 'error', message: err.message || 'Failed to create transaction.' });
    },
  });

  const fundMutation = useMutation({
    mutationFn: (id: string) => transactionsApi.fundTransaction(id),
    onSuccess: (updatedTx) => {
      queryClient.invalidateQueries({ queryKey: ['transactions'] });
      queryClient.invalidateQueries({ queryKey: ['wallet', 'balances'] });
      queryClient.setQueryData(['transaction', updatedTx.id], updatedTx);
      addToast({ type: 'success', message: 'Transaction funded successfully!' });
    },
    onError: (err: any) => {
      addToast({ type: 'error', message: err.message || 'Failed to fund transaction.' });
    },
  });

  const releaseMutation = useMutation({
    mutationFn: (id: string) => transactionsApi.releaseFunds(id),
    onSuccess: (updatedTx) => {
      queryClient.invalidateQueries({ queryKey: ['transactions'] });
      queryClient.invalidateQueries({ queryKey: ['wallet', 'balances'] });
      queryClient.setQueryData(['transaction', updatedTx.id], updatedTx);
      addToast({ type: 'success', message: 'Delivery confirmed and funds released to payee!' });
    },
    onError: (err: any) => {
      addToast({ type: 'error', message: err.message || 'Failed to release funds.' });
    },
  });

  return {
    transactions: transactionsQuery.data || [],
    isLoading: transactionsQuery.isLoading,
    refetch: transactionsQuery.refetch,
    createTransaction: createTransactionMutation.mutateAsync,
    isCreating: createTransactionMutation.isPending,
    fundTransaction: fundMutation.mutateAsync,
    isFunding: fundMutation.isPending,
    releaseFunds: releaseMutation.mutateAsync,
    isReleasing: releaseMutation.isPending,
  };
}

export function useTransactionDetail(id: string) {
  return useQuery({
    queryKey: ['transaction', id],
    queryFn: () => transactionsApi.getTransactionById(id),
    enabled: !!id,
  });
}

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { walletApi } from '@/lib/api/wallet';
import { AddBankAccountFormData, WithdrawFormData } from '@/lib/validators/wallet';
import { useUIStore } from '@/store/useUIStore';

export function useWallet() {
  const queryClient = useQueryClient();
  const addToast = useUIStore((state) => state.addToast);

  const balancesQuery = useQuery({
    queryKey: ['wallet', 'balances'],
    queryFn: () => walletApi.getBalances(),
  });

  const banksQuery = useQuery({
    queryKey: ['wallet', 'banks'],
    queryFn: () => walletApi.getBankAccounts(),
  });

  const addBankMutation = useMutation({
    mutationFn: (data: AddBankAccountFormData) => walletApi.addBankAccount(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['wallet', 'banks'] });
      addToast({ type: 'success', message: 'Bank account added successfully.' });
    },
    onError: (err: any) => {
      addToast({ type: 'error', message: err.message || 'Failed to add bank account.' });
    },
  });

  const withdrawMutation = useMutation({
    mutationFn: (data: WithdrawFormData) => walletApi.withdraw(data),
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: ['wallet', 'balances'] });
      addToast({ type: 'success', message: res.message });
    },
    onError: (err: any) => {
      addToast({ type: 'error', message: err.message || 'Withdrawal failed.' });
    },
  });

  return {
    balances: balancesQuery.data || { available: 0, inEscrow: 0, pendingRelease: 0, currency: 'NGN' },
    bankAccounts: banksQuery.data || [],
    isLoading: balancesQuery.isLoading || banksQuery.isLoading,
    addBankAccount: addBankMutation.mutateAsync,
    isAddingBank: addBankMutation.isPending,
    withdraw: withdrawMutation.mutateAsync,
    isWithdrawing: withdrawMutation.isPending,
  };
}

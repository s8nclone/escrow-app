import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { verificationApi } from '@/lib/api/verification';
import { VerificationFormData } from '@/lib/validators/verification';
import { useUIStore } from '@/store/useUIStore';

export function useVerification() {
  const queryClient = useQueryClient();
  const addToast = useUIStore((state) => state.addToast);

  const verificationQuery = useQuery({
    queryKey: ['verification', 'status'],
    queryFn: () => verificationApi.getVerificationStatus(),
    staleTime: 5 * 60 * 1000,
  });

  const submitMutation = useMutation({
    mutationFn: (data: VerificationFormData) => verificationApi.submitVerification(data),
    onSuccess: (updatedUser) => {
      queryClient.setQueryData(['auth', 'session'], updatedUser);
      queryClient.invalidateQueries({ queryKey: ['verification', 'status'] });
      addToast({ type: 'success', message: 'Identity verification approved! You can now generate transaction links & receive payouts.' });
    },
    onError: (err: any) => {
      addToast({ type: 'error', message: err.message || 'Verification submission failed.' });
    },
  });

  return {
    status: verificationQuery.data?.status || 'unverified',
    documents: verificationQuery.data?.documents || [],
    isLoading: verificationQuery.isLoading,
    submitVerification: submitMutation.mutateAsync,
    isSubmitting: submitMutation.isPending,
  };
}

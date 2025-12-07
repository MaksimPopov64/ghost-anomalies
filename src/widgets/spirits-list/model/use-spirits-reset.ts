import { useMutation, useQueryClient } from '@tanstack/react-query';
import { spiritsApi } from '@/shared/api/spirits-api';

export function useSpiritsReset() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => spiritsApi.resetSpirits(),
    onSuccess: (data) => {
      queryClient.setQueryData(['spirits'], data);
    },
  });
}


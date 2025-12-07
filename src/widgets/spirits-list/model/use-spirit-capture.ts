import { useMutation, useQueryClient } from '@tanstack/react-query';
import { spiritsApi } from '@/shared/api/spirits-api';
import { Spirit } from '@/entities/spirit/model/types';

export function useSpiritCapture() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => spiritsApi.captureSpirit(id),
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: ['spirits'] });
      const previousSpirits = queryClient.getQueryData<Spirit[]>(['spirits']);
      // Optimistic update
      queryClient.setQueryData<Spirit[]>(['spirits'], (old = []) =>
        old.map((spirit) =>
          spirit.id === id
            ? { ...spirit, status: 'captured' as const }
            : spirit
        )
      );

      return { previousSpirits };
    },
    onError: (err, id, context) => {
      if (context?.previousSpirits) {
        queryClient.setQueryData(['spirits'], context.previousSpirits);
      }
      throw err;
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['spirits'] });
    },
  });
}


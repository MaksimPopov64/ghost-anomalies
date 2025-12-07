import { useQuery } from '@tanstack/react-query';
import { spiritsApi } from '@/shared/api/spirits-api';

export function useSpiritsQuery() {
  return useQuery({
    queryKey: ['spirits'],
    queryFn: () => spiritsApi.getSpirits(),
    refetchInterval: false, 
  });
}


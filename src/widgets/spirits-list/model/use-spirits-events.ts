import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { Spirit } from '@/entities/spirit/model/types';

export function useSpiritsEvents() {
  const queryClient = useQueryClient();

  useEffect(() => {
    const eventSource = new EventSource('/api/spirits/events');

    eventSource.onmessage = (event) => {
      const data = JSON.parse(event.data);

      if (data.type === 'threatLevelUpdate') {
        // Обновляем кэш TanStack Query
        queryClient.setQueryData<Spirit[]>(['spirits'], (old = []) =>
          old.map((spirit) =>
            spirit.id === data.spirit.id ? data.spirit : spirit
          )
        );
      }
    };

    eventSource.onerror = () => {
      eventSource.close();      
      setTimeout(() => {
      }, 5000);
    };

    return () => {
      eventSource.close();
    };
  }, [queryClient]);
}


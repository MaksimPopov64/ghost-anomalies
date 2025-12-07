'use client';

import { SpiritsList } from '@/widgets/spirits-list';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState } from 'react';
import styles from './page.module.scss';

export default function MonitoringPage() {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            refetchOnWindowFocus: false,
            staleTime: 0,
          },
        },
      })
  );

  return (
    <QueryClientProvider client={queryClient}>
      <div className={styles.container}>
        <header className={styles.header}>
          <h1 className={styles.title}>Yokai Monitoring Dashboard</h1>
          <p className={styles.subtitle}>Real-time spiritual energy monitoring</p>
        </header>
        <main className={styles.main}>
          <SpiritsList />
        </main>
      </div>
    </QueryClientProvider>
  );
}


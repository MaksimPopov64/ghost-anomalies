'use client';

import { useSpiritsQuery } from '../model/use-spirits-query';
import { useSpiritCapture } from '../model/use-spirit-capture';
import { useSpiritsEvents } from '../model/use-spirits-events';
import { SpiritCard } from '@/entities/spirit/ui/SpiritCard';
import { Notification } from '@/shared/ui/Notification/Notification';
import { StatisticsPanel } from './StatisticsPanel';
import { useState, useMemo } from 'react';
import styles from './SpiritsList.module.scss';

export function SpiritsList() {
  const { data: spirits = [], isLoading } = useSpiritsQuery();
  const captureMutation = useSpiritCapture();
  const [notification, setNotification] = useState<{
    message: string;
    type: 'error' | 'success';
  } | null>(null);

  // Подключаем real-time обновления
  useSpiritsEvents();

  const { activeSpirits, capturedSpirits } = useMemo(() => {
    const active = spirits.filter((s) => s.status === 'active');
    const captured = spirits.filter((s) => s.status === 'captured');
    return { activeSpirits: active, capturedSpirits: captured };
  }, [spirits]);

  const handleCapture = async (id: string) => {
    try {
      await captureMutation.mutateAsync(id);
      setNotification({
        message: 'Spirit captured successfully!',
        type: 'success',
      });
    } catch (error) {
      setNotification({
        message: error instanceof Error ? error.message : 'Capture failed',
        type: 'error',
      });
    }
  };

  if (isLoading) {
    return (
      <div className={styles.loading}>
        <div className={styles.spinner}></div>
        <p>Loading spirits...</p>
      </div>
    );
  }

  return (
    <>
      <StatisticsPanel spirits={spirits} />
      
      {activeSpirits.length > 0 && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Active Spirits</h2>
          <div className={styles.grid}>
            {activeSpirits.map((spirit) => (
              <SpiritCard
                key={spirit.id}
                spirit={spirit}
                onCapture={() => handleCapture(spirit.id)}
                isCapturing={captureMutation.isPending}
              />
            ))}
          </div>
        </section>
      )}

      {capturedSpirits.length > 0 && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Captured Spirits</h2>
          <div className={`${styles.grid} ${styles.capturedGrid}`}>
            {capturedSpirits.map((spirit) => (
              <SpiritCard
                key={spirit.id}
                spirit={spirit}
                onCapture={() => handleCapture(spirit.id)}
                isCapturing={captureMutation.isPending}
              />
            ))}
          </div>
        </section>
      )}

      {notification && (
        <Notification
          message={notification.message}
          type={notification.type}
          onClose={() => setNotification(null)}
        />
      )}
    </>
  );
}


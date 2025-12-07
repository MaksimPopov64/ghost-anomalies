'use client';

import { Spirit } from '@/entities/spirit/model/types';
import { useSpiritsReset } from '../model/use-spirits-reset';
import styles from './StatisticsPanel.module.scss';

interface StatisticsPanelProps {
  spirits: Spirit[];
}

export function StatisticsPanel({ spirits }: StatisticsPanelProps) {
  const resetMutation = useSpiritsReset();
  const captured = spirits.filter((s) => s.status === 'captured').length;
  const active = spirits.filter((s) => s.status === 'active').length;
  const total = spirits.length;

  const handleReset = async () => {
    if (confirm('Are you sure you want to reset all spirits to initial state?')) {
      try {
        await resetMutation.mutateAsync();
      } catch (error) {
        console.error('Failed to reset spirits:', error);
      }
    }
  };

  return (
    <div className={styles.panel}>
      <div className={styles.stats}>
        <div className={styles.stat}>
          <div className={styles.label}>Total Captured</div>
          <div className={styles.value}>{captured}</div>
        </div>
        <div className={styles.stat}>
          <div className={styles.label}>Active</div>
          <div className={`${styles.value} ${styles.active}`}>{active}</div>
        </div>
        <div className={styles.stat}>
          <div className={styles.label}>Total Spirits</div>
          <div className={styles.value}>{total}</div>
        </div>
      </div>
      <button
        className={styles.resetButton}
        onClick={handleReset}
        disabled={resetMutation.isPending}
      >
        {resetMutation.isPending ? 'Resetting...' : 'Reset to Initial State'}
      </button>
    </div>
  );
}


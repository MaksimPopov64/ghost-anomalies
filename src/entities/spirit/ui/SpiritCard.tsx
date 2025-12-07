import { Spirit } from '../model/types';
import { ThreatLevelBadge } from '@/shared/ui/ThreatLevelBadge/ThreatLevelBadge';
import styles from './SpiritCard.module.scss';

interface SpiritCardProps {
  spirit: Spirit;
  onCapture: () => void;
  isCapturing?: boolean;
}

export function SpiritCard({ spirit, onCapture, isCapturing = false }: SpiritCardProps) {
  const isDisabled = spirit.status === 'captured' || isCapturing;

  return (
    <div className={styles.card} data-status={spirit.status}>
      <div className={styles.header}>
        <h3 className={styles.name}>{spirit.name}</h3>
        <ThreatLevelBadge level={spirit.threatLevel} />
      </div>
      
      <div className={styles.details}>
        <div className={styles.detail}>
          <span className={styles.label}>Location:</span>
          <span className={styles.value}>{spirit.location}</span>
        </div>
        
        <div className={styles.detail}>
          <span className={styles.label}>Status:</span>
          <span className={`${styles.status} ${styles[spirit.status]}`}>
            {spirit.status}
          </span>
        </div>
        
        <div className={styles.detail}>
          <span className={styles.label}>Last updated:</span>
          <span className={styles.value}>
            {new Date(spirit.lastUpdated).toLocaleTimeString()}
          </span>
        </div>
      </div>
      
      <div className={styles.actions}>
        <button
          className={styles.captureButton}
          onClick={onCapture}
          disabled={isDisabled}
        >
          {isCapturing ? 'Capturing...' : spirit.status === 'captured' ? 'Captured' : 'Capture'}
        </button>
      </div>
    </div>
  );
}
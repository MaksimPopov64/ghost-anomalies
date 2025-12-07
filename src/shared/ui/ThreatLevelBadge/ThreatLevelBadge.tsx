import { ThreatLevel } from '@/entities/spirit/model/types';
import styles from './ThreatLevelBadge.module.scss';

interface ThreatLevelBadgeProps {
  level: ThreatLevel;
}

export function ThreatLevelBadge({ level }: ThreatLevelBadgeProps) {
  return (
    <span className={`${styles.badge} ${styles[level]}`}>
      {level.toUpperCase()}
    </span>
  );
}


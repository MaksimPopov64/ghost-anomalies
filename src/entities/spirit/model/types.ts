export type ThreatLevel = 'low' | 'medium' | 'high' | 'critical';
export type SpiritStatus = 'active' | 'captured';

export interface Spirit {
  id: string;
  name: string;
  threatLevel: ThreatLevel;
  location: string;
  status: SpiritStatus;
  lastUpdated: string;
}
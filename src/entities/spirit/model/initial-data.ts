import { Spirit } from './types';

export const initialSpirits: Spirit[] = [
  {
    id: '1',
    name: 'Kitsune',
    threatLevel: 'medium',
    location: 'Shinjuku',
    status: 'active',
    lastUpdated: new Date().toISOString(),
  },
  {
    id: '2',
    name: 'Oni',
    threatLevel: 'high',
    location: 'Shibuya',
    status: 'active',
    lastUpdated: new Date().toISOString(),
  },
  {
    id: '3',
    name: 'Yuki-onna',
    threatLevel: 'low',
    location: 'Chiyoda',
    status: 'active',
    lastUpdated: new Date().toISOString(),
  },
  {
    id: '4',
    name: 'Tengu',
    threatLevel: 'critical',
    location: 'Minato',
    status: 'active',
    lastUpdated: new Date().toISOString(),
  },
  {
    id: '5',
    name: 'Kappa',
    threatLevel: 'medium',
    location: 'Taito',
    status: 'active',
    lastUpdated: new Date().toISOString(),
  },
];


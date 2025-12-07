import { Spirit } from './types';
import { initialSpirits } from './initial-data';

const spiritsStore = new Map<string, Spirit>();

if (spiritsStore.size === 0) {
  initialSpirits.forEach((spirit) => {
    spiritsStore.set(spirit.id, { ...spirit });
  });
}

export function getSpirits(): Spirit[] {
  return Array.from(spiritsStore.values());
}

export function getSpiritById(id: string): Spirit | undefined {
  return spiritsStore.get(id);
}

export function updateSpirit(id: string, updates: Partial<Spirit>): Spirit | undefined {
  const spirit = spiritsStore.get(id);
  if (!spirit) return undefined;

  const updated = { ...spirit, ...updates };
  spiritsStore.set(id, updated);
  return updated;
}

export function resetSpirits(): Spirit[] {
  spiritsStore.clear();
  initialSpirits.forEach((spirit) => {
    spiritsStore.set(spirit.id, { ...spirit, lastUpdated: new Date().toISOString() });
  });
  return Array.from(spiritsStore.values());
}
import { z } from 'zod';
import { Spirit } from '@/entities/spirit/model/types';

const spiritSchema = z.object({
  id: z.string(),
  name: z.string(),
  threatLevel: z.enum(['low', 'medium', 'high', 'critical']),
  location: z.string(),
  status: z.enum(['active', 'captured']),
  lastUpdated: z.string(),
});

export const spiritsApi = {
  async getSpirits(): Promise<Spirit[]> {
    const response = await fetch('/api/spirits');
    if (!response.ok) {
      throw new Error('Failed to fetch spirits');
    }
    const data = await response.json();
    return z.array(spiritSchema).parse(data);
  },

  async captureSpirit(id: string): Promise<Spirit> {
    const response = await fetch(`/api/spirits/${id}/capture`, {
      method: 'POST',
    });
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error || 'Failed to capture spirit');
    }
    return spiritSchema.parse(data);
  },

  async resetSpirits(): Promise<Spirit[]> {
    const response = await fetch('/api/spirits/reset', {
      method: 'POST',
    });
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error || 'Failed to reset spirits');
    }
    return z.array(spiritSchema).parse(data);
  },
};


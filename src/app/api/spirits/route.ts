import { NextResponse } from 'next/server';
import { getSpirits } from '@/entities/spirit/model/mock-data';
import { z } from 'zod';

const spiritSchema = z.object({
  id: z.string(),
  name: z.string(),
  threatLevel: z.enum(['low', 'medium', 'high', 'critical']),
  location: z.string(),
  status: z.enum(['active', 'captured']),
  lastUpdated: z.string(),
});

export async function GET() {
  try {
    const spirits = getSpirits();
    const validatedSpirits = spirits.map((spirit) =>
      spiritSchema.parse(spirit)
    );
    return NextResponse.json(validatedSpirits);
  } catch (error) {
    return NextResponse.json(
      { error: 'Invalid spirit data' },
      { status: 500 }
    );
  }
}

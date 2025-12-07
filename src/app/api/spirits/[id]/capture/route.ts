import { NextResponse } from 'next/server';
import { getSpiritById, updateSpirit } from '@/entities/spirit/model/mock-data';
import { z } from 'zod';

const captureParamsSchema = z.object({
  id: z.string(),
});

export async function POST(
  _request: unknown,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = captureParamsSchema.parse({ id: (await params).id });
    const spirit = getSpiritById(id);

    if (!spirit) {
      return NextResponse.json(
        { error: 'Spirit not found' },
        { status: 404 }
      );
    }

    if (spirit.status === 'captured') {
      return NextResponse.json(
        { error: 'Spirit already captured' },
        { status: 400 }
      );
    }

    // 30% вероятность ошибки
    if (Math.random() < 0.3) {
      return NextResponse.json(
        { error: 'Capture failed: Spirit escaped!' },
        { status: 500 }
      );
    }
   
    const updatedSpirit = updateSpirit(id, {
      status: 'captured',
      lastUpdated: new Date().toISOString(),
    });

    if (!updatedSpirit) {
      return NextResponse.json(
        { error: 'Failed to update spirit' },
        { status: 500 }
      );
    }
    
    const finalSpirit = getSpiritById(id);
    if (!finalSpirit) {
      return NextResponse.json(
        { error: 'Spirit not found after update' },
        { status: 500 }
      );
    }
   
    if (finalSpirit.status !== 'captured') {
      return NextResponse.json(
        { error: 'Spirit status was not updated correctly' },
        { status: 500 }
      );
    }

    return NextResponse.json(finalSpirit);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid request parameters' },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}


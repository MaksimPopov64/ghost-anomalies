import { NextRequest } from 'next/server';
import { getSpirits, updateSpirit } from '@/entities/spirit/model/mock-data';
import { ThreatLevel } from '@/entities/spirit/model/types';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const threatLevels: ThreatLevel[] = ['low', 'medium', 'high', 'critical'];

export async function GET(request: NextRequest) {
  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      const sendEvent = (data: any) => {
        const message = `data: ${JSON.stringify(data)}\n\n`;
        controller.enqueue(encoder.encode(message));
      };

  
      const spirits = getSpirits();
      sendEvent({ type: 'initial', spirits });
      
      const interval = setInterval(() => {
        const allSpirits = getSpirits();
        const activeSpirits = allSpirits.filter((s) => s.status === 'active');
        
        if (activeSpirits.length > 0) {
          const randomSpirit = activeSpirits[Math.floor(Math.random() * activeSpirits.length)];
          const newIndex = Math.floor(Math.random() * threatLevels.length);
          const newThreatLevel = threatLevels[newIndex];
          
          const updated = updateSpirit(randomSpirit.id, {
            threatLevel: newThreatLevel,
            lastUpdated: new Date().toISOString(),
          });

          if (updated) {
            sendEvent({
              type: 'threatLevelUpdate',
              spirit: updated,
            });
          }
        }
      }, 5000);

      request.signal.addEventListener('abort', () => {
        clearInterval(interval);
        controller.close();
      });
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      Connection: 'keep-alive',
    },
  });
}


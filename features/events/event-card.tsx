import Link from 'next/link';
import { MapPin, Calendar, ChevronRight } from 'lucide-react';
import { Card } from '@/components/ui/card';
import type { EventData } from '@/lib/data/events';

interface EventCardProps {
  event: EventData;
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function extractDay(dateStr: string) {
  const d = new Date(dateStr);
  return d.getDate().toString().padStart(2, '0');
}

function extractMonth(dateStr: string) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('pt-BR', { month: 'short' });
}

const sidebarColors = [
  'bg-blue-600',
  'bg-amber-500',
  'bg-emerald-600',
  'bg-violet-600',
  'bg-rose-500',
];

export function EventCard({ event }: EventCardProps) {
  const colorIdx = parseInt(event.id, 10) % sidebarColors.length;
  const sidebarColor = sidebarColors[colorIdx];

  return (
    <Link href={`/eventos/${event.id}`} className="group block">
      <Card padding="none" className="flex h-full overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-elevated">
        <div className={`flex min-w-[80px] flex-col items-center justify-center p-4 text-white transition-colors ${sidebarColor}`}>
          <span className="text-2xl font-bold leading-none">
            {extractDay(event.eventDate)}
          </span>
          <span className="mt-1 text-xs font-medium uppercase">
            {extractMonth(event.eventDate)}
          </span>
        </div>
        <div className="flex flex-1 flex-col p-5">
          <h3 className="text-lg font-semibold text-slate-900 transition-colors group-hover:text-blue-600">
            {event.title}
          </h3>
          <div className="mt-2 flex flex-col gap-1 text-sm text-slate-500">
            <p className="flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              {event.location}
            </p>
            <p className="flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 shrink-0" />
              {formatDate(event.eventDate)}
            </p>
          </div>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-500">
            {event.description}
          </p>
          <div className="mt-3 flex items-center gap-1 text-sm font-medium text-blue-600 opacity-0 transition-all group-hover:opacity-100">
            Ver detalhes <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </div>
        </div>
      </Card>
    </Link>
  );
}

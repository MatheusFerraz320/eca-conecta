import Link from 'next/link';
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

export function EventCard({ event }: EventCardProps) {
  return (
    <Link
      href={`/eventos/${event.id}`}
      className="group rounded-lg border border-gray-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
    >
      <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-700">
        {event.title}
      </h3>
      <p className="mt-2 text-sm text-gray-600">{event.location}</p>
      <p className="mt-1 text-sm text-gray-500">
        {formatDate(event.eventDate)}
      </p>
      <p className="mt-3 line-clamp-2 text-sm text-gray-600">
        {event.description}
      </p>
    </Link>
  );
}

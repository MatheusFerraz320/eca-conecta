import type { Metadata } from 'next';
import { events } from '@/lib/data/events';
import { EventCard } from '@/features/events/event-card';

export const metadata: Metadata = {
  title: 'Eventos',
};

export default function EventsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900">Eventos</h1>
      <p className="mt-2 text-gray-600">
        Acompanhe as ações sociais e eventos da sua comunidade.
      </p>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {events.length > 0 ? (
          events.map((event) => <EventCard key={event.id} event={event} />)
        ) : (
          <p className="col-span-full text-center text-gray-500">
            Nenhum evento cadastrado no momento.
          </p>
        )}
      </div>
    </div>
  );
}

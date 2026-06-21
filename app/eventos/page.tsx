import type { Metadata } from 'next';
import { events } from '@/lib/data/events';
import { EventCard } from '@/features/events/event-card';
import { Container } from '@/components/ui/container';
import { InViewStagger, InViewItem } from '@/components/in-view';
import { Calendar, Sparkles } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Eventos',
};

export default function EventsPage() {
  return (
    <Container className="py-12 md:py-16">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-100 to-amber-50">
          <Calendar className="h-5 w-5 text-amber-600" />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Eventos
          </h1>
          <p className="text-slate-500">
            Acompanhe as ações sociais e eventos da sua comunidade.
          </p>
        </div>
      </div>
      <div className="mt-3 h-1 w-12 rounded-full bg-amber-400" />

      <div className="mt-8 flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-50 to-orange-50 p-4 text-sm text-amber-700">
        <Sparkles className="h-4 w-4 shrink-0" />
        <span>Fique por dentro dos eventos da sua comunidade e participe ativamente!</span>
      </div>

      <InViewStagger className="mt-8 grid gap-6 md:grid-cols-2">
        {events.length > 0 ? (
          events.map((event) => (
            <InViewItem key={event.id}>
              <EventCard event={event} />
            </InViewItem>
          ))
        ) : (
          <p className="col-span-full text-center text-slate-400">
            Nenhum evento cadastrado no momento.
          </p>
        )}
      </InViewStagger>
    </Container>
  );
}

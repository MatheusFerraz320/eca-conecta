import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Container } from '@/components/ui/container';
import { Badge } from '@/components/ui/badge';
import { events } from '@/lib/data/events';

interface Props {
  params: Promise<{ id: string }>;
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

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const event = events.find((e) => e.id === id);
  if (!event) return { title: 'Evento não encontrado' };
  return { title: event.title };
}

export default async function EventDetailPage({ params }: Props) {
  const { id } = await params;
  const event = events.find((e) => e.id === id);
  if (!event) notFound();

  return (
    <Container className="py-12 md:py-16">
      <article className="mx-auto max-w-3xl">
        <Badge variant="accent">Evento</Badge>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
          {event.title}
        </h1>
        <div className="mt-6 space-y-2 rounded-xl bg-slate-50 p-5 text-sm text-slate-600">
          <p>
            <span className="font-medium text-slate-800">Local:</span>{' '}
            {event.location}
          </p>
          <p>
            <span className="font-medium text-slate-800">Data:</span>{' '}
            {formatDate(event.eventDate)}
          </p>
        </div>
        <p className="mt-8 leading-relaxed text-slate-700">
          {event.description}
        </p>
      </article>
    </Container>
  );
}

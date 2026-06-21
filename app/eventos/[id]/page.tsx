import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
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
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900">{event.title}</h1>
      <div className="mt-4 space-y-2 text-sm text-gray-500">
        <p>
          <span className="font-medium text-gray-700">Local:</span> {event.location}
        </p>
        <p>
          <span className="font-medium text-gray-700">Data:</span> {formatDate(event.eventDate)}
        </p>
      </div>
      <p className="mt-6 text-gray-700 leading-relaxed">{event.description}</p>
    </div>
  );
}

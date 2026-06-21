import { Hero } from '@/components/hero';
import { ArticleCard } from '@/features/articles/article-card';
import { EventCard } from '@/features/events/event-card';
import { articles } from '@/lib/data/articles';
import { events } from '@/lib/data/events';
import Link from 'next/link';

export default function Home() {
  const destaques = articles.slice(0, 3);
  const proximosEventos = events.slice(0, 2);

  return (
    <>
      <Hero />

      <section className="border-t border-gray-100 py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-900">Destaques do ECA</h2>
            <Link
              href="/direitos"
              className="text-sm font-medium text-blue-700 hover:text-blue-800"
            >
              Ver todos &rarr;
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {destaques.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-900">Próximos Eventos</h2>
            <Link
              href="/eventos"
              className="text-sm font-medium text-blue-700 hover:text-blue-800"
            >
              Ver todos &rarr;
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {proximosEventos.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h2 className="text-2xl font-bold text-gray-900">
            Participe e faça a diferença
          </h2>
          <p className="mt-4 text-gray-600">
            Conhecimento é o primeiro passo para garantir os direitos de todas as
            crianças e adolescentes.
          </p>
          <div className="mt-8 flex items-center justify-center gap-4">
            <Link
              href="/quiz"
              className="rounded-lg bg-blue-700 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-blue-800"
            >
              Fazer o Quiz
            </Link>
            <Link
              href="/contato"
              className="rounded-lg border border-gray-300 bg-white px-6 py-3 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
            >
              Entrar em contato
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

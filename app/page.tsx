import { Hero } from '@/components/hero';
import { ArticleCard } from '@/features/articles/article-card';
import { EventCard } from '@/features/events/event-card';
import { articles } from '@/lib/data/articles';
import { events } from '@/lib/data/events';
import { Container } from '@/components/ui/container';
import { SectionHeader } from '@/components/ui/section-header';
import { Button } from '@/components/ui/button';
import { InView, InViewStagger, InViewItem } from '@/components/in-view';
import { StatsCounter } from '@/components/stats-counter';
import Link from 'next/link';
import { GraduationCap, MessageSquare, BookOpen, Users, Sparkles, Award } from 'lucide-react';
import { quizQuestions } from '@/lib/data/quiz';

export default function Home() {
  const destaques = articles.slice(0, 3);
  const proximosEventos = events.slice(0, 2);

  return (
    <>
      <Hero bgImage="/images/hero.jpg" />

      <section className="relative border-t border-slate-100 bg-gradient-to-b from-white to-slate-50/50 py-16 md:py-20">
        <Container>
          <InView>
            <SectionHeader
              title="Aprenda sobre o Estatuto da Criança e do Adolescente"
              description="Conteúdos educativos para conhecer seus direitos e deveres"
              action={
                <Link
                  href="/direitos"
                  className="text-sm font-medium text-blue-600 hover:text-blue-700"
                >
                  Ver todos &rarr;
                </Link>
              }
            />
          </InView>
          <InViewStagger className="grid gap-6 md:grid-cols-3">
            {destaques.map((article) => (
              <InViewItem key={article.id}>
                <ArticleCard article={article} />
              </InViewItem>
            ))}
          </InViewStagger>
        </Container>
      </section>

      <section className="relative overflow-hidden py-16 md:py-20">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-blue-600/5 via-transparent to-violet-600/5" />
        <Container>
          <InView>
            <SectionHeader
              title="Nosso impacto em números"
              description="Resultados que mostram o poder da informação e da participação"
            />
          </InView>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <StatsCounter
              value={articles.length}
              label="Artigos educativos"
              icon={<BookOpen className="h-6 w-6" />}
              color="blue"
            />
            <StatsCounter
              value={42}
              label="Eventos realizados"
              suffix="+"
              icon={<Sparkles className="h-6 w-6" />}
              color="amber"
            />
            <StatsCounter
              value={quizQuestions.length}
              label="Perguntas no Quiz"
              icon={<Award className="h-6 w-6" />}
              color="violet"
            />
            <StatsCounter
              value={1580}
              label="Pessoas alcançadas"
              suffix="+"
              icon={<Users className="h-6 w-6" />}
              color="emerald"
            />
          </div>
        </Container>
      </section>

      <section className="bg-gradient-to-b from-slate-50 to-white py-16 md:py-20">
        <Container>
          <InView>
            <SectionHeader
              title="Próximos Eventos"
              description="Acompanhe as ações sociais da sua comunidade"
              action={
                <Link
                  href="/eventos"
                  className="text-sm font-medium text-blue-600 hover:text-blue-700"
                >
                  Ver todos &rarr;
                </Link>
              }
            />
          </InView>
          <InViewStagger className="grid gap-6 md:grid-cols-2">
            {proximosEventos.map((event) => (
              <InViewItem key={event.id}>
                <EventCard event={event} />
              </InViewItem>
            ))}
          </InViewStagger>
        </Container>
      </section>

      <section className="relative overflow-hidden py-16 md:py-20">
        <div className="pointer-events-none absolute -right-40 -top-40 h-80 w-80 rounded-full bg-amber-100/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-blue-100/30 blur-3xl" />
        <Container>
          <InView>
            <div className="mx-auto max-w-2xl text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-100 to-amber-50">
                <Sparkles className="h-7 w-7 text-amber-500" />
              </div>
              <h2 className="mt-6 text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
                Participe e faça a diferença
              </h2>
              <p className="mt-3 text-slate-500">
                Conhecimento é o primeiro passo para garantir os direitos
                de todas as crianças e adolescentes.
              </p>
              <div className="mt-3 h-1 w-12 rounded-full bg-amber-400 mx-auto" />
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link href="/quiz">
                  <Button variant="accent">
                    <GraduationCap className="h-4 w-4" />
                    Fazer o Quiz
                  </Button>
                </Link>
                <Link href="/contato">
                  <Button variant="outline">
                    <MessageSquare className="h-4 w-4" />
                    Entrar em contato
                  </Button>
                </Link>
              </div>
            </div>
          </InView>
        </Container>
      </section>
    </>
  );
}

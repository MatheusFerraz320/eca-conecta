import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Container } from '@/components/ui/container';
import { Badge } from '@/components/ui/badge';
import { articles } from '@/lib/data/articles';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) return { title: 'Conteúdo não encontrado' };
  return { title: article.title };
}

export default async function ArticleDetailPage({ params }: Props) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) notFound();

  return (
    <Container className="py-12 md:py-16">
      <article className="mx-auto max-w-3xl">
        <Badge variant="primary">{article.category}</Badge>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
          {article.title}
        </h1>
        <div className="mt-8 leading-relaxed text-slate-700 whitespace-pre-line">
          {article.content}
        </div>
      </article>
    </Container>
  );
}

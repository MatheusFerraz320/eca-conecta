import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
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
    <div className="mx-auto max-w-3xl px-4 py-12">
      <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
        {article.category}
      </span>
      <h1 className="mt-3 text-3xl font-bold text-gray-900">{article.title}</h1>
      <div className="mt-6 text-gray-700 leading-relaxed whitespace-pre-line">
        {article.content}
      </div>
    </div>
  );
}

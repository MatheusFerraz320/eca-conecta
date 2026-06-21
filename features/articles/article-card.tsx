import Link from 'next/link';
import type { ArticleData } from '@/lib/data/articles';

interface ArticleCardProps {
  article: ArticleData;
}

export function ArticleCard({ article }: ArticleCardProps) {
  return (
    <Link
      href={`/direitos/${article.slug}`}
      className="group rounded-lg border border-gray-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
    >
      <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
        {article.category}
      </span>
      <h3 className="mt-3 text-lg font-semibold text-gray-900 group-hover:text-blue-700">
        {article.title}
      </h3>
      <p className="mt-2 text-sm text-gray-600">{article.summary}</p>
    </Link>
  );
}

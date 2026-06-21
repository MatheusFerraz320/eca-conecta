import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { ArticleData } from '@/lib/data/articles';

interface ArticleCardProps {
  article: ArticleData;
}

const categoryVariant: Record<string, 'primary' | 'rose' | 'success' | 'violet'> = {
  'Direitos Fundamentais': 'primary',
  'Proteção': 'rose',
  'Conselho Tutelar': 'success',
};

const categoryColors: Record<string, string> = {
  'Direitos Fundamentais': 'from-blue-500/10 via-transparent to-transparent',
  'Proteção': 'from-rose-500/10 via-transparent to-transparent',
  'Conselho Tutelar': 'from-emerald-500/10 via-transparent to-transparent',
};

export function ArticleCard({ article }: ArticleCardProps) {
  const variant = categoryVariant[article.category] ?? 'primary';
  const gradient = categoryColors[article.category] ?? '';

  return (
    <Link href={`/direitos/${article.slug}`} className="group block">
      <Card padding="lg" className={`relative h-full overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-elevated`}>
        <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 transition-opacity duration-300 group-hover:opacity-100`} />
        <div className="relative">
          <Badge variant={variant}>{article.category}</Badge>
          <h3 className="mt-4 text-lg font-semibold text-slate-900 transition-colors group-hover:text-blue-600">
            {article.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-500">
            {article.summary}
          </p>
          <div className="mt-4 flex items-center gap-1 text-sm font-medium text-blue-600 opacity-0 transition-all group-hover:opacity-100">
            Ler mais <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </div>
        </div>
      </Card>
    </Link>
  );
}

'use client';

import { useState } from 'react';
import { Search, BookOpen, ShieldCheck, Users } from 'lucide-react';
import { articles } from '@/lib/data/articles';
import { ArticleCard } from '@/features/articles/article-card';
import { Container } from '@/components/ui/container';
import { Badge } from '@/components/ui/badge';
import { InViewStagger, InViewItem } from '@/components/in-view';

const categories = [
  'Todas',
  ...Array.from(new Set(articles.map((a) => a.category))),
];

const categoryMeta: Record<string, { icon: React.ReactNode; color: string; activeColor: string }> = {
  'Todas': { icon: <BookOpen className="h-3.5 w-3.5" />, color: 'bg-slate-100 text-slate-600 hover:bg-slate-200', activeColor: 'bg-blue-600 text-white shadow-sm' },
  'Direitos Fundamentais': { icon: <ShieldCheck className="h-3.5 w-3.5" />, color: 'bg-blue-50 text-blue-600 hover:bg-blue-100', activeColor: 'bg-blue-600 text-white shadow-sm' },
  'Proteção': { icon: <ShieldCheck className="h-3.5 w-3.5" />, color: 'bg-rose-50 text-rose-600 hover:bg-rose-100', activeColor: 'bg-rose-500 text-white shadow-sm' },
  'Conselho Tutelar': { icon: <Users className="h-3.5 w-3.5" />, color: 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100', activeColor: 'bg-emerald-600 text-white shadow-sm' },
};

export default function DireitosPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Todas');

  const filtered = articles.filter((article) => {
    const matchesSearch =
      article.title.toLowerCase().includes(search.toLowerCase()) ||
      article.summary.toLowerCase().includes(search.toLowerCase());
    const matchesCategory =
      category === 'Todas' || article.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <Container className="py-12 md:py-16">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-100 to-blue-50">
          <ShieldCheck className="h-5 w-5 text-blue-600" />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Direitos do ECA
          </h1>
          <p className="text-slate-500">
            Conteúdos educativos sobre o Estatuto da Criança e do Adolescente.
          </p>
        </div>
      </div>
      <div className="mt-3 h-1 w-12 rounded-full bg-blue-600" />

      <div className="mt-8 flex flex-col gap-4 sm:flex-row">
        <div className="relative sm:max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Buscar conteúdo..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="block w-full rounded-lg border border-slate-300 py-2.5 pl-10 pr-4 text-sm shadow-sm transition-all focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const meta = categoryMeta[cat] ?? categoryMeta['Todas']!;
            return (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
                  category === cat ? meta.activeColor : meta.color
                }`}
              >
                {meta.icon}
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-8 flex items-center gap-2 text-sm text-slate-400">
        <BookOpen className="h-4 w-4" />
        <span>{filtered.length} {filtered.length === 1 ? 'artigo encontrado' : 'artigos encontrados'}</span>
      </div>

      <InViewStagger className="mt-4 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.length > 0 ? (
          filtered.map((article) => (
            <InViewItem key={article.id}>
              <ArticleCard article={article} />
            </InViewItem>
          ))
        ) : (
          <p className="col-span-full py-20 text-center text-slate-400">
            Nenhum conteúdo encontrado para essa busca.
          </p>
        )}
      </InViewStagger>
    </Container>
  );
}

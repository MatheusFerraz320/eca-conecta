'use client';

import { useState } from 'react';
import { articles } from '@/lib/data/articles';
import { ArticleCard } from '@/features/articles/article-card';

const categories = [
  'Todas',
  ...Array.from(new Set(articles.map((a) => a.category))),
];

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
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900">Direitos do ECA</h1>
      <p className="mt-2 text-gray-600">
        Conteúdos educativos sobre o Estatuto da Criança e do Adolescente.
      </p>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row">
        <input
          type="text"
          placeholder="Buscar conteúdo..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="block w-full rounded-md border border-gray-300 px-4 py-2 text-sm shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 sm:max-w-xs"
        />
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                category === cat
                  ? 'bg-blue-700 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.length > 0 ? (
          filtered.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))
        ) : (
          <p className="col-span-full text-center text-gray-500">
            Nenhum conteúdo encontrado.
          </p>
        )}
      </div>
    </div>
  );
}

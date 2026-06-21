import Link from 'next/link';

export function Hero() {
  return (
    <section className="from-blue-50 to-white py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-4 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 md:text-6xl">
          Conheça seus <span className="text-blue-700">direitos</span> e faça
          a diferença
        </h1>
        <p className="mt-6 text-lg text-gray-600 md:text-xl">
          Uma plataforma para conscientização sobre o Estatuto da Criança e do
          Adolescente, divulgação de ações sociais e aproximação da comunidade
          com os Conselhos Tutelares.
        </p>
        <div className="mt-10 flex items-center justify-center gap-4">
          <Link
            href="/direitos"
            className="rounded-lg bg-blue-700 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-blue-800"
          >
            Conheça o ECA
          </Link>
          <Link
            href="/quiz"
            className="rounded-lg border border-gray-300 bg-white px-6 py-3 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
          >
            Teste seus conhecimentos
          </Link>
        </div>
      </div>
    </section>
  );
}

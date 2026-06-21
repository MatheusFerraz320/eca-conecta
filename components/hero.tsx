import Link from 'next/link';
import Image from 'next/image';
import { BookOpen, GraduationCap, Sparkles } from 'lucide-react';

interface HeroProps {
  bgImage?: string;
}

export function Hero({ bgImage }: HeroProps) {
  return (
    <section className="relative overflow-hidden py-20 md:py-28">
      {bgImage ? (
        <>
          <Image
            src={bgImage}
            alt=""
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
          <div className="absolute inset-0 backdrop-blur-[2px]" />
        </>
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-blue-500 to-violet-600" />
      )}
      <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 animate-float rounded-full bg-white/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 animate-float rounded-full bg-amber-300/20 blur-3xl" style={{ animationDelay: '1s' }} />
      <div className="pointer-events-none absolute left-1/3 top-1/4 h-64 w-64 animate-float rounded-full bg-violet-300/20 blur-3xl" style={{ animationDelay: '2s' }} />

      {!bgImage && <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAyNHYySDI0di0yaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-30" />}

      <div className="relative mx-auto max-w-4xl px-4 text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-sm font-medium text-white/90 backdrop-blur-sm">
          <Sparkles className="h-3.5 w-3.5" />
          Plataforma educativa do ECA
        </div>
        <h1 className="text-4xl font-bold tracking-tight text-white md:text-6xl">
          Conheça os{' '}
          <span className="bg-gradient-to-r from-amber-200 to-yellow-300 bg-clip-text text-transparent">
            direitos das crianças e adolescentes
          </span>{' '}
          e faça a diferença
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-blue-100 md:text-xl">
          Uma plataforma para conscientização sobre o Estatuto da Criança
          e do Adolescente, divulgação de ações sociais e aproximação da
          comunidade com os Conselhos Tutelares.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/direitos"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-medium text-blue-700 shadow-lg transition-all duration-200 hover:bg-blue-50 hover:shadow-xl active:scale-[0.97]"
          >
            <BookOpen className="h-4 w-4" />
            Conheça o ECA
          </Link>
          <Link
            href="/quiz"
            className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-medium text-white shadow-sm backdrop-blur-sm transition-all duration-200 hover:bg-white/20 hover:shadow-md active:scale-[0.97]"
          >
            <GraduationCap className="h-4 w-4" />
            Teste seus conhecimentos
          </Link>
        </div>
      </div>
    </section>
  );
}

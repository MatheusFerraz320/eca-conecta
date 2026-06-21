import { Heart, BookOpen, GraduationCap, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-gradient-to-b from-slate-50 to-white">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link href="/" className="text-lg font-bold tracking-tight">
              <span className="bg-gradient-to-r from-blue-600 to-violet-500 bg-clip-text text-transparent">
                Conecta ECA
              </span>
            </Link>
            <p className="mt-2 text-sm leading-relaxed text-slate-500">
              Projeto acadêmico de uma plataforma de conscientização sobre o Estatuto da Criança e
              do Adolescente. Conhecimento é o primeiro passo para garantir direitos.
            </p>
            <div className="mt-4 flex gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100">
                <ShieldCheck className="h-4 w-4 text-blue-600" />
              </div>
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-100">
                <Heart className="h-4 w-4 text-amber-600" />
              </div>
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100">
                <BookOpen className="h-4 w-4 text-emerald-600" />
              </div>
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-100">
                <GraduationCap className="h-4 w-4 text-violet-600" />
              </div>
            </div>
          </div>

          <div>
            <p className="mb-3 text-sm font-semibold text-slate-900">
              Navegação
            </p>
            <div className="flex flex-col gap-2">
              {[
                { href: '/direitos', label: 'Direitos do ECA' },
                { href: '/eventos', label: 'Eventos' },
                { href: '/quiz', label: 'Quiz' },
                { href: '/contato', label: 'Contato' },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-slate-500 transition-colors hover:text-blue-600"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-3 text-sm font-semibold text-slate-900">
              Valores
            </p>
            <div className="flex flex-col gap-2 text-sm text-slate-500">
              <p className="flex items-center gap-2">
                <Heart className="h-4 w-4 text-rose-400" />
                Conscientização
              </p>
              <p className="flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-blue-500" />
                Educação
              </p>
              <p className="flex items-center gap-2">
                <GraduationCap className="h-4 w-4 text-violet-500" />
                Conhecimento
              </p>
              <p className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-emerald-500" />
                Direitos
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-200 pt-6 text-center text-xs text-slate-400">
          &copy; {new Date().getFullYear()} Conecta ECA. Feito com dedicação à educação e aos direitos.
        </div>
      </div>
    </footer>
  );
}

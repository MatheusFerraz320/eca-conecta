import type { Metadata } from 'next';
import { Container } from '@/components/ui/container';
import { InView } from '@/components/in-view';
import { QuizView } from '@/features/quiz/quiz-view';
import { GraduationCap, Sparkles } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Quiz ECA',
};

export default function QuizPage() {
  return (
    <Container className="py-12 md:py-16">
      <div className="mx-auto max-w-3xl">
        <InView>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-100 to-violet-50">
              <GraduationCap className="h-5 w-5 text-violet-600" />
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                Quiz ECA
              </h1>
              <p className="text-slate-500">
                Teste seus conhecimentos sobre o ECA
              </p>
            </div>
          </div>
          <div className="mt-3 h-1 w-12 rounded-full bg-violet-600" />
        </InView>

        <InView delay={0.15}>
          <div className="mt-6 flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-50 to-fuchsia-50 p-4 text-sm text-violet-700">
            <Sparkles className="h-4 w-4 shrink-0" />
            <span>Desafie-se! Cada pergunta tem uma explicação para você aprender ainda mais.</span>
          </div>
        </InView>

        <InView delay={0.15}>
          <div className="mt-6">
            <QuizView />
          </div>
        </InView>
      </div>
    </Container>
  );
}

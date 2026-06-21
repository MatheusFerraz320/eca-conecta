import type { Metadata } from 'next';
import { QuizView } from '@/features/quiz/quiz-view';

export const metadata: Metadata = {
  title: 'Quiz ECA',
};

export default function QuizPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900">Quiz ECA</h1>
      <p className="mt-2 text-gray-600">
        Teste seus conhecimentos sobre o Estatuto da Criança e do Adolescente.
      </p>
      <div className="mt-8">
        <QuizView />
      </div>
    </div>
  );
}

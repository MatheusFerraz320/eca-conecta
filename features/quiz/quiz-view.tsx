'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RefreshCw, CheckCircle2, XCircle, Trophy, Target } from 'lucide-react';
import { quizQuestions } from '@/lib/data/quiz';
import { Confetti } from '@/components/confetti';

type AnswerMap = Record<string, string>;

export function QuizView() {
  const [answers, setAnswers] = useState<AnswerMap>({});
  const [submitted, setSubmitted] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const current = quizQuestions;
  const total = current.length;
  const answered = Object.keys(answers).length;
  const progress = (answered / total) * 100;

  function handleSelect(questionId: string, optionId: string) {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [questionId]: optionId }));
  }

  function handleSubmit() {
    setSubmitted(true);
    const correctCount = current.filter((q) => {
      const selected = answers[q.id];
      return q.options.some((o) => o.id === selected && o.isCorrect);
    }).length;
    if (correctCount === total) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 2500);
    }
  }

  function handleRestart() {
    setAnswers({});
    setSubmitted(false);
    setShowConfetti(false);
  }

  const allAnswered = current.every((q) => answers[q.id]);
  const correctCount = submitted
    ? current.filter((q) => {
        const selected = answers[q.id];
        return q.options.some((o) => o.id === selected && o.isCorrect);
      }).length
    : 0;

  return (
    <>
      <Confetti active={showConfetti} />
      <div className="space-y-6">
        <div className="rounded-xl bg-gradient-to-r from-blue-50 via-white to-violet-50 p-5 shadow-sm">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium text-slate-700">
              <Target className="mr-1.5 inline h-4 w-4 text-blue-500" />
              Progresso
            </span>
            <span className="text-slate-500">
              {answered}/{total} respondidas
            </span>
          </div>
          <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-slate-200">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-blue-500 to-violet-500"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
            />
          </div>
        </div>

        {current.map((q, index) => {
          const selectedId = answers[q.id];
          const isCorrect = submitted
            ? q.options.some((o) => o.id === selectedId && o.isCorrect)
            : null;

          return (
            <motion.div
              key={q.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              className={`rounded-xl border p-6 transition-all duration-300 ${
                submitted
                  ? isCorrect
                    ? 'border-emerald-200 bg-gradient-to-br from-emerald-50 to-white'
                    : 'border-red-200 bg-gradient-to-br from-red-50 to-white'
                  : 'border-slate-200 bg-white shadow-sm hover:shadow-md'
              }`}
            >
              <p className="font-medium text-slate-900">
                {index + 1}. {q.question}
              </p>

              <div className="mt-4 space-y-2">
                {q.options.map((option) => {
                  const isSelected = selectedId === option.id;
                  const isOptionCorrect = submitted && option.isCorrect;
                  const isOptionWrong =
                    submitted && isSelected && !option.isCorrect;

                  let optionStyle = 'border-slate-200 hover:border-blue-400 hover:bg-blue-50/50';
                  if (submitted) {
                    if (isOptionCorrect)
                      optionStyle = 'border-emerald-500 bg-emerald-50 ring-1 ring-emerald-200';
                    else if (isOptionWrong)
                      optionStyle = 'border-red-400 bg-red-50 ring-1 ring-red-200';
                  } else if (isSelected) {
                    optionStyle = 'border-blue-500 bg-blue-50 ring-1 ring-blue-200';
                  }

                  return (
                    <label
                      key={option.id}
                      className={`flex cursor-pointer items-center gap-3 rounded-lg border px-4 py-3 text-sm transition-all duration-200 ${
                        submitted
                          ? 'cursor-default'
                          : 'hover:shadow-sm'
                      } ${optionStyle}`}
                    >
                      <input
                        type="radio"
                        name={q.id}
                        value={option.id}
                        checked={isSelected}
                        onChange={() => handleSelect(q.id, option.id)}
                        className="h-4 w-4 text-blue-600"
                        disabled={submitted}
                      />
                      <span className="flex-1 text-slate-700">
                        {option.text}
                      </span>
                      {submitted && isOptionCorrect && (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                      )}
                      {submitted && isOptionWrong && (
                        <XCircle className="h-4 w-4 shrink-0 text-red-400" />
                      )}
                    </label>
                  );
                })}
              </div>

              <AnimatePresence>
                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-4 overflow-hidden"
                  >
                    <div className={`rounded-lg border p-4 ${
                      isCorrect
                        ? 'border-emerald-200 bg-emerald-50/50'
                        : 'border-amber-200 bg-amber-50/50'
                    }`}>
                      <p className="text-sm leading-relaxed text-slate-700">
                        <span className="font-semibold text-slate-800">
                          {isCorrect ? '✅ Correto! ' : 'ℹ️ '}
                          Explicação:
                        </span>{' '}
                        {q.explanation}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}

        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center justify-between gap-4 rounded-xl bg-gradient-to-br from-slate-50 to-blue-50 p-6 shadow-sm sm:flex-row"
            >
              <div className="flex items-center gap-4 text-center sm:text-left">
                <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${
                  correctCount === total
                    ? 'bg-amber-100'
                    : correctCount >= total / 2
                      ? 'bg-emerald-100'
                      : 'bg-blue-100'
                }`}>
                  {correctCount === total
                    ? <Trophy className="h-7 w-7 text-amber-500" />
                    : <Target className="h-7 w-7 text-blue-500" />
                  }
                </div>
                <div>
                  <p className="text-lg font-semibold text-slate-900">
                    Você acertou {correctCount} de {total} perguntas!
                  </p>
                  <p className="text-sm text-slate-500">
                    {correctCount === total
                      ? 'Perfeito! Você é um expert no ECA. 🏆'
                      : correctCount >= total / 2
                        ? 'Bom trabalho! Continue estudando para gabaritar.'
                        : 'Que tal estudar mais sobre o ECA?'}
                  </p>
                </div>
              </div>
              <button
                onClick={handleRestart}
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-all hover:bg-blue-700 hover:shadow-md active:scale-[0.97]"
              >
                <RefreshCw className="h-4 w-4" />
                Refazer quiz
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="submit-btn"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center"
            >
              <button
                onClick={handleSubmit}
                disabled={!allAnswered}
                className={`inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-medium transition-all ${
                  allAnswered
                    ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-md hover:shadow-lg hover:from-blue-700 hover:to-violet-700 active:scale-[0.97]'
                    : 'cursor-not-allowed bg-slate-200 text-slate-400'
                }`}
              >
                <CheckCircle2 className="h-4 w-4" />
                {allAnswered ? 'Ver resultado' : 'Responda todas as perguntas'}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}

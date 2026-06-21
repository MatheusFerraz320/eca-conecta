'use client';

import { useState } from 'react';
import { quizQuestions } from '@/lib/data/quiz';

type AnswerMap = Record<string, string>;

export function QuizView() {
  const [answers, setAnswers] = useState<AnswerMap>({});
  const [submitted, setSubmitted] = useState(false);

  const current = quizQuestions;

  function handleSelect(questionId: string, optionId: string) {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [questionId]: optionId }));
  }

  function handleSubmit() {
    setSubmitted(true);
  }

  function handleRestart() {
    setAnswers({});
    setSubmitted(false);
  }

  const allAnswered = current.every((q) => answers[q.id]);
  const correctCount = submitted
    ? current.filter((q) => {
        const selected = answers[q.id];
        return q.options.some((o) => o.id === selected && o.isCorrect);
      }).length
    : 0;

  return (
    <div className="space-y-8">
      {current.map((q, index) => {
        const selectedId = answers[q.id];
        const isCorrect = submitted
          ? q.options.some((o) => o.id === selectedId && o.isCorrect)
          : null;

        return (
          <div
            key={q.id}
            className={`rounded-lg border p-6 ${
              submitted
                ? isCorrect
                  ? 'border-green-200 bg-green-50'
                  : 'border-red-200 bg-red-50'
                : 'border-gray-200 bg-white'
            }`}
          >
            <p className="font-medium text-gray-900">
              {index + 1}. {q.question}
            </p>

            <div className="mt-4 space-y-2">
              {q.options.map((option) => {
                const isSelected = selectedId === option.id;
                const isOptionCorrect = submitted && option.isCorrect;
                const isOptionWrong =
                  submitted && isSelected && !option.isCorrect;

                let optionStyle = 'border-gray-200 hover:border-blue-400';
                if (submitted) {
                  if (isOptionCorrect) optionStyle = 'border-green-500 bg-green-100';
                  else if (isOptionWrong) optionStyle = 'border-red-500 bg-red-100';
                  else if (isSelected) optionStyle = 'border-blue-500 bg-blue-50';
                } else if (isSelected) {
                  optionStyle = 'border-blue-500 bg-blue-50';
                }

                return (
                  <label
                    key={option.id}
                    className={`flex cursor-pointer items-center gap-3 rounded-lg border px-4 py-3 text-sm transition-colors ${optionStyle}`}
                  >
                    <input
                      type="radio"
                      name={q.id}
                      value={option.id}
                      checked={isSelected}
                      onChange={() => handleSelect(q.id, option.id)}
                      className="h-4 w-4 text-blue-600"
                    />
                    {option.text}
                  </label>
                );
              })}
            </div>

            {submitted && (
              <p className="mt-3 text-sm text-gray-600">
                <span className="font-medium">Explicação:</span> {q.explanation}
              </p>
            )}
          </div>
        );
      })}

      <div className="flex items-center justify-between">
        {submitted ? (
          <>
            <p className="text-lg font-medium text-gray-900">
              Você acertou {correctCount} de {current.length} perguntas!
            </p>
            <button
              onClick={handleRestart}
              className="rounded-lg bg-blue-700 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-blue-800"
            >
              Refazer quiz
            </button>
          </>
        ) : (
          <button
            onClick={handleSubmit}
            disabled={!allAnswered}
            className={`rounded-lg px-6 py-3 text-sm font-medium transition-colors ${
              allAnswered
                ? 'bg-blue-700 text-white hover:bg-blue-800'
                : 'cursor-not-allowed bg-gray-300 text-gray-500'
            }`}
          >
            {allAnswered ? 'Ver resultado' : 'Responda todas as perguntas'}
          </button>
        )}
      </div>
    </div>
  );
}

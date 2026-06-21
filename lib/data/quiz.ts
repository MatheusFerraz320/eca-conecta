export interface QuizQuestionData {
  id: string;
  question: string;
  explanation: string;
  options: { id: string; text: string; isCorrect: boolean }[];
}

export const quizQuestions: QuizQuestionData[] = [
  {
    id: '1',
    question: 'Qual lei institui o Estatuto da Criança e do Adolescente?',
    explanation:
      'O ECA foi instituído pela Lei Federal nº 8.069, promulgada em 13 de julho de 1990.',
    options: [
      { id: 'a', text: 'Lei nº 8.069/1990', isCorrect: true },
      { id: 'b', text: 'Lei nº 8.742/1993', isCorrect: false },
      { id: 'c', text: 'Lei nº 9.394/1996', isCorrect: false },
      { id: 'd', text: 'Lei nº 10.406/2002', isCorrect: false },
    ],
  },
  {
    id: '2',
    question: 'Até qual idade uma pessoa é considerada criança pelo ECA?',
    explanation:
      'Segundo o Art. 2º do ECA, criança é a pessoa até 12 anos incompletos, e adolescente de 12 a 18 anos.',
    options: [
      { id: 'a', text: '10 anos incompletos', isCorrect: false },
      { id: 'b', text: '12 anos incompletos', isCorrect: true },
      { id: 'c', text: '14 anos incompletos', isCorrect: false },
      { id: 'd', text: '18 anos incompletos', isCorrect: false },
    ],
  },
  {
    id: '3',
    question:
      'A partir de que idade é permitido o trabalho como aprendiz no Brasil?',
    explanation:
      'O Art. 60 do ECA permite o trabalho na condição de aprendiz a partir dos 14 anos.',
    options: [
      { id: 'a', text: '12 anos', isCorrect: false },
      { id: 'b', text: '13 anos', isCorrect: false },
      { id: 'c', text: '14 anos', isCorrect: true },
      { id: 'd', text: '16 anos', isCorrect: false },
    ],
  },
  {
    id: '4',
    question:
      'Quantos membros compõem o Conselho Tutelar em cada município?',
    explanation:
      'Cada Conselho Tutelar é composto por 5 membros titulares, escolhidos pela comunidade local.',
    options: [
      { id: 'a', text: '3 membros', isCorrect: false },
      { id: 'b', text: '5 membros', isCorrect: true },
      { id: 'c', text: '7 membros', isCorrect: false },
      { id: 'd', text: '9 membros', isCorrect: false },
    ],
  },
  {
    id: '5',
    question: 'Qual direito NÃO está previsto no ECA como fundamental?',
    explanation:
      'O ECA garante direito à vida, saúde, educação, esporte, convivência familiar, entre outros. O direito ao voto é regulado pela Constituição e pela Justiça Eleitoral.',
    options: [
      { id: 'a', text: 'Direito à vida e à saúde', isCorrect: false },
      { id: 'b', text: 'Direito à educação e ao esporte', isCorrect: false },
      { id: 'c', text: 'Direito ao voto obrigatório', isCorrect: true },
      { id: 'd', text: 'Direito à convivência familiar', isCorrect: false },
    ],
  },
];

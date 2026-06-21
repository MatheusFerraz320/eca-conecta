export interface ArticleData {
  id: string;
  title: string;
  slug: string;
  content: string;
  category: string;
  summary: string;
}

export const articles: ArticleData[] = [
  {
    id: '1',
    title: 'Direito à Vida e à Saúde',
    slug: 'direito-a-vida-e-saude',
    category: 'Direitos Fundamentais',
    summary:
      'Toda criança e adolescente tem direito à vida e à saúde, garantido pelo Estado com políticas públicas adequadas.',
    content: `Art. 7º do ECA: A criança e o adolescente têm direito a proteção à vida e à saúde, mediante a efetivação de políticas sociais públicas que permitam o nascimento e o desenvolvimento sadio e harmonioso, em condições dignas de existência.

O direito à saúde inclui atendimento médico integral, desde o nascimento, através do Sistema Único de Saúde (SUS). As gestantes também têm direito a acompanhamento adequado.

Além disso, é dever do Estado fornecer alimentação, vacinação e atendimento especializado para crianças e adolescentes com deficiência.`,
  },
  {
    id: '2',
    title: 'Direito à Educação e ao Esporte',
    slug: 'direito-a-educacao-e-esporte',
    category: 'Direitos Fundamentais',
    summary:
      'A educação é direito de todos, visando o pleno desenvolvimento da criança e do adolescente.',
    content: `Art. 53 do ECA: A criança e o adolescente têm direito à educação, visando ao pleno desenvolvimento de sua pessoa, preparo para o exercício da cidadania e qualificação para o trabalho.

É assegurado:
- Igualdade de condições para o acesso e permanência na escola;
- Direito de ser respeitado por seus educadores;
- Direito de contestar critérios avaliativos;
- Direito de organização e participação em entidades estudantis;
- Acesso à escola pública e gratuita próxima de sua residência.

O esporte e o lazer também são direitos fundamentais, essenciais para o desenvolvimento físico e mental.`,
  },
  {
    id: '3',
    title: 'Direito à Convivência Familiar e Comunitária',
    slug: 'direito-a-convivencia-familiar',
    category: 'Direitos Fundamentais',
    summary:
      'Toda criança e adolescente tem direito de viver em família, seja natural ou substituta.',
    content: `Art. 19 do ECA: Toda criança ou adolescente tem direito a ser criado e educado no seio da sua família e, excepcionalmente, em família substituta, assegurada a convivência familiar e comunitária.

A criança e o adolescente têm direito à convivência familiar e comunitária. Isso significa que o Estado deve garantir condições para que as famílias permaneçam unidas, oferecendo apoio socioeconômico quando necessário.

A colocação em família substituta (guarda, tutela ou adoção) é medida excepcional, aplicada apenas quando esgotados os recursos de manutenção na família natural.`,
  },
  {
    id: '4',
    title: 'Proteção contra o Trabalho Infantil',
    slug: 'protecao-contra-trabalho-infantil',
    category: 'Proteção',
    summary:
      'O trabalho infantil é proibido no Brasil para menores de 16 anos, salvo algumas exceções.',
    content: `Art. 60 do ECA: É proibido qualquer trabalho a menores de quatorze anos de idade, salvo na condição de aprendiz (a partir de 14 anos).

O trabalho noturno, perigoso, insalubre ou penoso é proibido para menores de 18 anos.

O Brasil adota a Convenção 138 da OIT e o Decreto 6.481/2008, que lista as piores formas de trabalho infantil (Lista TIP). Cabe à sociedade e ao poder público denunciar e combater o trabalho infantil.`,
  },
  {
    id: '5',
    title: 'Conselho Tutelar: O que é e como funciona',
    slug: 'conselho-tutelar',
    category: 'Conselho Tutelar',
    summary:
      'O Conselho Tutelar é o órgão responsável por zelar pelos direitos das crianças e adolescentes.',
    content: `O Conselho Tutelar é um órgão permanente e autônomo, não jurisdicional, encarregado pela sociedade de zelar pelo cumprimento dos direitos da criança e do adolescente.

Cada município deve ter no mínimo um Conselho Tutelar, composto por 5 membros escolhidos pela comunidade.

Principais atribuições:
- Atender crianças e adolescentes em situação de risco;
- Aplicar medidas de proteção;
- Aconselhar pais ou responsáveis;
- Requisitar serviços públicos nas áreas de saúde, educação e assistência social;
- Representar autoridades em caso de violação de direitos.`,
  },
];

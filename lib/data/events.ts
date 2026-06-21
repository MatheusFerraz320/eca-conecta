export interface EventData {
  id: string;
  title: string;
  description: string;
  location: string;
  eventDate: string;
  imageUrl?: string;
}

export const events: EventData[] = [
  {
    id: '1',
    title: 'Oficina sobre o ECA para Jovens',
    description:
      'Uma oficina interativa para jovens conhecerem seus direitos e deveres conforme o Estatuto da Criança e do Adolescente. Serão abordados temas como direito à educação, saúde, liberdade e convivência familiar.',
    location: 'Centro Comunitário Jardim das Flores',
    eventDate: '2026-07-15T14:00:00Z',
  },
  {
    id: '2',
    title: 'Palestra: Direitos da Criança na Era Digital',
    description:
      'Palestra sobre proteção de dados, privacidade e segurança online para crianças e adolescentes. Especialistas em direito digital vão discutir os desafios e as leis que protegem os menores na internet.',
    location: 'Auditório da Câmara Municipal',
    eventDate: '2026-08-05T19:00:00Z',
  },
  {
    id: '3',
    title: 'Mutirão de Atendimento aos Conselhos Tutelares',
    description:
      'Evento gratuito com atendimento da população pelos Conselhos Tutelares da região. Haverá orientação jurídica, psicológica e assistência social para famílias em situação de vulnerabilidade.',
    location: 'Praça Central - Tenda de Atendimento',
    eventDate: '2026-09-12T09:00:00Z',
  },
];

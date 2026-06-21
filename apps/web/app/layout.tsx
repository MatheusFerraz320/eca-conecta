import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Conecta ECA',
  description:
    'Plataforma de conscientização sobre o Estatuto da Criança e do Adolescente',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}

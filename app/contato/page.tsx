import type { Metadata } from 'next';
import { ContactForm } from '@/features/contact/contact-form';

export const metadata: Metadata = {
  title: 'Contato',
};

export default function ContatoPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900">Contato</h1>
      <p className="mt-2 text-gray-600">
        Tem dúvidas ou sugestões? Envie uma mensagem para nós.
      </p>
      <div className="mt-8">
        <ContactForm />
      </div>
    </div>
  );
}

'use client';

import { useActionState } from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

interface State {
  errors: FormErrors;
  success: boolean;
  message: string;
}

const initialState: State = {
  errors: {},
  success: false,
  message: '',
};

function validate(formData: FormData): FormErrors {
  const errors: FormErrors = {};
  const name = formData.get('name') as string;
  const email = formData.get('email') as string;
  const subject = formData.get('subject') as string;
  const message = formData.get('message') as string;

  if (!name || name.trim().length < 2) {
    errors.name = 'Nome deve ter no mínimo 2 caracteres';
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Email inválido';
  }
  if (!subject || subject.trim().length < 3) {
    errors.subject = 'Assunto deve ter no mínimo 3 caracteres';
  }
  if (!message || message.trim().length < 10) {
    errors.message = 'Mensagem deve ter no mínimo 10 caracteres';
  }

  return errors;
}

export function ContactForm() {
  const [state, formAction, pending] = useActionState(
    async (_prev: State, formData: FormData): Promise<State> => {
      const errors = validate(formData);
      if (Object.keys(errors).length > 0) {
        return { errors, success: false, message: '' };
      }
      return {
        errors: {},
        success: true,
        message: 'Mensagem enviada com sucesso!',
      };
    },
    initialState,
  );

  if (state.success) {
    return (
      <div className="rounded-lg border border-green-200 bg-green-50 p-6 text-center">
        <p className="text-lg font-medium text-green-800">
          Mensagem enviada com sucesso!
        </p>
        <p className="mt-2 text-sm text-green-700">
          Agradecemos seu contato. Responderemos em breve.
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-5" noValidate>
      <Input
        label="Nome"
        name="name"
        placeholder="Seu nome completo"
        error={state.errors.name}
      />
      <Input
        label="Email"
        name="email"
        type="email"
        placeholder="seu@email.com"
        error={state.errors.email}
      />
      <Input
        label="Assunto"
        name="subject"
        placeholder="Assunto da mensagem"
        error={state.errors.subject}
      />
      <Textarea
        label="Mensagem"
        name="message"
        placeholder="Escreva sua mensagem..."
        rows={5}
        error={state.errors.message}
      />
      {state.message && !state.success && (
        <p className="text-sm text-red-600">{state.message}</p>
      )}
      <Button type="submit" disabled={pending}>
        {pending ? 'Enviando...' : 'Enviar mensagem'}
      </Button>
    </form>
  );
}

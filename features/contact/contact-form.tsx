'use client';

import { useActionState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Mail, User, MessageSquare, CheckCircle2 } from 'lucide-react';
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

  if (!name || name.trim().length < 2)
    errors.name = 'Nome deve ter no mínimo 2 caracteres';
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    errors.email = 'Email inválido';
  if (!subject || subject.trim().length < 3)
    errors.subject = 'Assunto deve ter no mínimo 3 caracteres';
  if (!message || message.trim().length < 10)
    errors.message = 'Mensagem deve ter no mínimo 10 caracteres';

  return errors;
}

export function ContactForm() {
  const [state, formAction, pending] = useActionState(
    async (_prev: State, formData: FormData): Promise<State> => {
      const errors = validate(formData);
      if (Object.keys(errors).length > 0)
        return { errors, success: false, message: '' };
      await new Promise((r) => setTimeout(r, 800));
      return {
        errors: {},
        success: true,
        message: 'Mensagem enviada com sucesso!',
      };
    },
    initialState,
  );

  return (
    <AnimatePresence mode="wait">
      {state.success ? (
        <motion.div
          key="success"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="flex flex-col items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 p-10 text-center"
        >
          <CheckCircle2 className="h-12 w-12 text-emerald-500" />
          <p className="mt-4 text-lg font-semibold text-emerald-800">
            Mensagem enviada com sucesso!
          </p>
          <p className="mt-1 text-sm text-emerald-600">
            Agradecemos seu contato. Responderemos em breve.
          </p>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          action={formAction}
          className="space-y-5"
          noValidate
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <Input
              label="Nome"
              name="name"
              placeholder="Seu nome completo"
              icon={<User className="h-4 w-4" />}
              error={state.errors.name}
            />
            <Input
              label="Email"
              name="email"
              type="email"
              placeholder="seu@email.com"
              icon={<Mail className="h-4 w-4" />}
              error={state.errors.email}
            />
          </div>
          <Input
            label="Assunto"
            name="subject"
            placeholder="Assunto da mensagem"
            icon={<MessageSquare className="h-4 w-4" />}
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
            <p className="text-sm text-red-500">{state.message}</p>
          )}
          <Button type="submit" disabled={pending} className="w-full sm:w-auto">
            <Send className="h-4 w-4" />
            {pending ? 'Enviando...' : 'Enviar mensagem'}
          </Button>
        </motion.form>
      )}
    </AnimatePresence>
  );
}

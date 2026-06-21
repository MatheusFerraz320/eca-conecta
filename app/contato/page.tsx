import type { Metadata } from 'next';
import { Container } from '@/components/ui/container';
import { Card } from '@/components/ui/card';
import { InView } from '@/components/in-view';
import { ContactForm } from '@/features/contact/contact-form';
import { Mail, MapPin, MessageSquare, Sparkles } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contato',
};

export default function ContatoPage() {
  return (
    <Container className="py-12 md:py-16">
      <div className="mx-auto max-w-2xl">
        <InView>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-100 to-emerald-50">
              <MessageSquare className="h-5 w-5 text-emerald-600" />
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                Contato
              </h1>
              <p className="text-slate-500">
                Tem dúvidas ou sugestões? Envie uma mensagem para nós.
              </p>
            </div>
          </div>
          <div className="mt-3 h-1 w-12 rounded-full bg-emerald-500" />
        </InView>

        <InView delay={0.15}>
          <div className="mt-8 rounded-xl bg-gradient-to-br from-slate-50 via-white to-emerald-50 p-1">
            <Card padding="lg">
              <ContactForm />
            </Card>
          </div>

          <div className="mt-8 grid gap-4 text-sm text-slate-500 sm:grid-cols-2">
            <div className="flex items-center gap-3 rounded-xl bg-gradient-to-br from-blue-50 to-blue-50/50 p-4 transition-all hover:shadow-sm">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100">
                <Mail className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="font-medium text-slate-700">Email</p>
                <p className="text-slate-500">contato@conectaeca.org</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-xl bg-gradient-to-br from-amber-50 to-amber-50/50 p-4 transition-all hover:shadow-sm">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-100">
                <MapPin className="h-5 w-5 text-amber-600" />
              </div>
              <div>
                <p className="font-medium text-slate-700">Localização</p>
                <p className="text-slate-500">Brasil</p>
              </div>
            </div>
          </div>

          <div className="mt-8 flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-50 to-violet-50 p-4 text-sm text-slate-600">
            <Sparkles className="h-4 w-4 shrink-0 text-blue-500" />
            <span>Respondemos todas as mensagens em até 48 horas úteis.</span>
          </div>
        </InView>
      </div>
    </Container>
  );
}

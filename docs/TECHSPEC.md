# Conecta ECA - Technical Specification

## Stack

* Next.js 15
* TypeScript
* TailwindCSS v4

## Architecture

```
app/
├── page.tsx             Home
├── layout.tsx           Layout global (Header + Footer)
├── globals.css          TailwindCSS
├── direitos/            Páginas do ECA
├── eventos/             Páginas de eventos
├── contato/             Página de contato
└── quiz/                Quiz interativo

components/
├── header.tsx
├── footer.tsx
├── hero.tsx
└── ui/                  Componentes base
    ├── button.tsx
    ├── input.tsx
    └── textarea.tsx

features/                Componentes de funcionalidades
├── articles/
├── events/
├── contact/
└── quiz/

lib/data/                Dados mock (artigos, eventos, quiz)
public/                  Assets estáticos
```

## Pages

| Rota | Descrição |
|---|---|
| `/` | Home com Hero, Destaques do ECA, Próximos Eventos, CTA |
| `/direitos` | Lista de artigos com busca e filtro |
| `/direitos/[slug]` | Conteúdo do artigo |
| `/eventos` | Lista de eventos |
| `/eventos/[id]` | Detalhe do evento |
| `/contato` | Formulário de contato |
| `/quiz` | Quiz interativo |

## Data

Atualmente usando dados mock em `lib/data/`. Futuramente pode ser substituído por API ou CMS.

## Non Functional Requirements

* Mobile first
* Accessibility
* SEO
* Responsive layout

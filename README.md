# Vista Livre Platform

Plataforma em desenvolvimento da **D.Pedro Soluções Lda**.

> Repositório privado. Todos os direitos reservados. A disponibilização deste código não concede licença de utilização, cópia, modificação ou distribuição.

## Stack inicial
- Next.js (App Router) e React
- TypeScript em modo estrito
- Tailwind CSS
- Vercel AI SDK com Google Gemini (conector inicial)
- Supabase JavaScript Client
- Zod para validação de entradas
- GitHub Actions para lint e build

## Requisitos
- Node.js 20.9 ou superior
- npm 10 ou superior
- Projeto Supabase (apenas quando a persistência for ativada)
- Chave Google AI (para testar o endpoint de consenso)

## Instalação
```bash
git clone https://github.com/dpedrosolucoes-oficial/vista-livre-platform.git
cd vista-livre-platform
npm install
cp .env.example .env.local
npm run dev
```
Abra http://localhost:3000.

Após a primeira instalação, confirme e versione o `package-lock.json`. A partir daí, a automação pode usar `npm ci` para instalações reproduzíveis.

## Variáveis de ambiente
Preencha `.env.local` apenas na sua máquina ou no gestor de segredos do ambiente de deploy. Nunca envie `.env.local` para o GitHub.

- `GOOGLE_GENERATIVE_AI_API_KEY`: chave do provedor Google AI.
- `NEXT_PUBLIC_SUPABASE_URL`: URL do projeto Supabase.
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: chave pública/anon do Supabase. Proteja os dados com Row Level Security (RLS).
- `SUPABASE_SERVICE_ROLE_KEY`: chave privilegiada, apenas para operações estritamente server-side. Nunca usar em componentes/client-side.

O projeto inicia sem Supabase configurado. O endpoint de consenso exige a chave Google AI.

## Estrutura
```text
src/
  app/
    api/consenso/route.ts
    api/health/route.ts
    globals.css
    layout.tsx
    page.tsx
  components/
    site-header.tsx
  lib/
    ai-orchestrator.ts
    env.ts
    supabase.ts
  types/
    api.ts
docs/
  architecture.md
  security.md
  legal-notice.md
.github/
  workflows/ci-validacao.yml
```

## Fluxo de trabalho
- `main`: produção; receber alterações por Pull Request.
- `develop`: integração e homologação.
- `feature/<tarefa>`: trabalho isolado criado a partir de `develop`.

Exemplo:
```bash
git switch develop
git pull
git switch -c feature/tela-inicial
# desenvolver e testar
git add .
git commit -m "feat: adiciona estrutura inicial da plataforma"
git push -u origin feature/tela-inicial
```
Abra um Pull Request de `feature/...` para `develop`. Depois da homologação, abra outro de `develop` para `main`.

## Comandos
```bash
npm run dev
npm run lint
npm run typecheck
npm run build
```

## Estado do projeto
Este pacote constitui apenas a fundação técnica. Não representa funcionalidades de negócio concluídas, autenticação implementada, políticas legais registadas, nem integração Supabase operacional. Esses módulos devem ser especificados, implementados e revistos antes de produção.

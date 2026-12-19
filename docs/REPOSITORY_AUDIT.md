# Auditoria técnica — Vista Livre Platform

**Data:** 19/12/2026  
**Branch:** `docs/auditoria-tecnica-2026-12`  
**Estado:** fundação técnica em desenvolvimento; não é ERP nem produto pronto para produção.

## 1. Finalidade observada

Projeto independente da D.PEDRO SOLUÇÕES. O README identifica uma fundação para uma plataforma de IA/consenso, não uma aplicação de gestão empresarial. Deve permanecer separado do ERP e não receber dados empresariais sem desenho de integração e autorização específicos.

## 2. Stack e estrutura

- Next.js App Router, React e TypeScript strict.
- Tailwind CSS.
- Vercel AI SDK com integração inicial Google Gemini.
- Supabase JS Client preparado.
- Zod para validação.
- GitHub Actions para CI.
- Rotas `/api/consenso` e `/api/health`.
- Componentes de interface, orquestrador de IA, validação de ambiente, cliente Supabase e tipos API.
- Documentação existente: arquitetura, segurança e aviso legal.

## 3. Fluxo documentado

A rota de consenso recebe um pedido JSON, valida o payload com Zod, chama o orquestrador de IA e devolve texto e identificador do modelo. A documentação indica que Gemini é a integração inicial; pacotes OpenAI e Anthropic estão instalados como preparação, mas não são chamados pelo orquestrador.

## 4. Limitações declaradas

O README declara que o projeto é apenas fundação técnica. Não há autenticação de utilizadores implementada, persistência Supabase operacional, nem funcionalidades de negócio concluídas. O endpoint de consenso depende da chave Google AI.

## 5. Segurança e produção

Antes de disponibilizar publicamente:
- Implementar autenticação/autorização se houver dados ou utilizadores privados.
- Rever rate limiting, quotas e controlo de custos da IA.
- Validar políticas RLS antes de ligar dados reais.
- Confirmar que segredos privilegiados permanecem apenas no servidor.
- Definir retenção, consentimento e tratamento de dados pessoais.
- Rever aviso legal e requisitos aplicáveis ao produto.
- Executar lint, typecheck, build e testes dos endpoints.

## 6. Regra de separação

Não misturar a plataforma Vista Livre com o ERP D.PEDRO SOLUÇÕES. Qualquer integração futura deve usar contratos API explícitos, autenticação serviço-a-serviço, escopos mínimos e registos de auditoria.

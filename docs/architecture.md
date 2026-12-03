# Arquitetura inicial — Vista Livre

## Camadas
- `src/app`: interface Next.js e endpoints HTTP.
- `src/components`: componentes visuais reutilizáveis.
- `src/lib`: integrações e lógica de aplicação executada no servidor.
- `src/types`: contratos TypeScript partilhados.
- `docs`: documentação técnica, segurança e avisos legais.

## Fluxo do endpoint de consenso
1. Cliente envia `POST /api/consenso` com `{ "prompt": "..." }`.
2. A rota valida JSON e payload com Zod.
3. `ai-orchestrator.ts` lê a chave Google AI apenas no servidor.
4. O SDK chama o modelo configurado.
5. A API devolve apenas o texto e o identificador do modelo.
6. Erros internos são convertidos em respostas genéricas.

## Estado
A integração inicial usa Google Gemini. Os pacotes OpenAI e Anthropic estão instalados como preparação, mas ainda não são chamados pelo orquestrador. Não existe ainda autenticação de utilizadores nem persistência de dados.

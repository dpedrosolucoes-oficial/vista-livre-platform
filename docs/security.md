# Baseline de segurança

- Nunca versionar `.env`, tokens, passwords ou chaves.
- Guardar segredos no GitHub Actions Secrets e no gestor de segredos do alojamento.
- Chaves privilegiadas Supabase só podem existir em código server-side.
- Ativar Row Level Security (RLS) em todas as tabelas Supabase antes de ligar dados reais.
- Validar todos os payloads recebidos com Zod.
- O endpoint de consenso aceita apenas JSON, limita o corpo a 16 KiB e o prompt a 8.000 caracteres.
- As respostas das APIs de consenso e health utilizam `Cache-Control: no-store`.
- A aplicação envia cabeçalhos HTTP básicos: `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy` e `Permissions-Policy`.
- A chamada ao fornecedor de IA tem um timeout de 30 segundos.
- Não devolver stack traces, mensagens internas ou segredos nas respostas HTTP.
- Aplicar autenticação, autorização por função, rate limiting distribuído e limites de custo antes de disponibilizar APIs publicamente.
- Não registar prompts ou dados pessoais sem política, finalidade e retenção definidas.
- Exigir revisão por Pull Request e verificações automáticas antes de integrar alterações.

## Pendências antes de produção
1. Definir modelo de ameaças e classificação de dados.
2. Implementar autenticação e autorização de acordo com os requisitos funcionais aprovados.
3. Definir retenção, auditoria e gestão de consentimento.
4. Implementar rate limiting distribuído, quotas de IA e monitorização de custos.
5. Rever políticas RLS e testes de acesso.
6. Configurar e validar CSP conforme os recursos efetivamente utilizados pela aplicação.
7. Fazer revisão de segurança independente.
8. Executar CI, testes e build num ambiente com as dependências instaladas.

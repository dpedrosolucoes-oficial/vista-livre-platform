# Baseline de segurança

- Nunca versionar `.env`, `.env.local`, tokens, passwords ou chaves.
- Guardar segredos no GitHub Actions Secrets e no gestor de segredos do alojamento.
- Chaves privilegiadas Supabase só podem existir em código server-side.
- Ativar Row Level Security (RLS) em todas as tabelas Supabase antes de ligar dados reais.
- Validar todos os payloads recebidos com Zod.
- Não devolver stack traces, mensagens internas ou segredos nas respostas HTTP.
- Aplicar autenticação, autorização por função, rate limiting e limites de custo antes de disponibilizar APIs publicamente.
- Não registar prompts ou dados pessoais sem política, finalidade e retenção definidas.
- Exigir revisão por Pull Request e verificações automáticas antes de integrar alterações.

## Pendências antes de produção
1. Definir modelo de ameaças e classificação de dados.
2. Implementar autenticação e autorização.
3. Definir retenção, auditoria e gestão de consentimento.
4. Configurar rate limiting, timeout e quotas de IA.
5. Rever políticas RLS e testes de acesso.
6. Fazer revisão de segurança independente.

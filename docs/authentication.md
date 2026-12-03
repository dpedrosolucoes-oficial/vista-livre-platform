# Autenticação Supabase

## Implementação

A aplicação usa `@supabase/ssr` com sessões armazenadas em cookies e fluxo PKCE.

- `/register`: registo com e-mail e palavra-passe.
- `/login`: início de sessão.
- `/forgot-password`: pedido de recuperação.
- `/auth/callback`: troca do código PKCE por sessão.
- `/auth/update-password`: atualização após recuperação.
- `/dashboard`: página privada de demonstração, protegida por validação de claims.
- `/logout`: não existe endpoint público; o encerramento é feito por Server Action.

O middleware atualiza tokens expirados. A página privada valida a identidade no servidor com `auth.getClaims()`; não confia em dados de sessão fornecidos pelo browser. A autenticação não atribui papéis administrativos nem permissões de negócio.

## Configuração necessária no Supabase

1. Criar um projeto Supabase de desenvolvimento.
2. Copiar a Project URL e a Publishable key para o ambiente da aplicação.
3. Definir `NEXT_PUBLIC_SITE_URL` para a origem exata da aplicação.
4. Em Authentication → URL Configuration, configurar o Site URL e adicionar:
   - `http://localhost:3000/auth/callback`
   - o URL de produção seguido de `/auth/callback`.
5. Confirmar que a confirmação de e-mail está ativada e rever os modelos de confirmação e recuperação.
6. Usar o mesmo domínio e protocolo em `NEXT_PUBLIC_SITE_URL` e nos URLs autorizados.

Para recuperação, o callback troca o código PKCE e encaminha para `/auth/update-password`. Não desativar a validação de e-mail em produção apenas para facilitar testes.

## Limites e próximos passos

- Esta integração ainda não foi testada contra um projeto Supabase real.
- A migração `profiles` está no PR separado `feature/supabase-profile-foundation`; não é aplicada automaticamente por esta funcionalidade.
- Não existem papéis, aprovação de contas, MFA ou autorização por organização.
- Antes de produção, testar confirmação de e-mail, links expirados, recuperação, logout, rotação de sessão e isolamento RLS com pelo menos duas contas.
- Configurar CAPTCHA/rate limits e SMTP próprio de acordo com o risco e volume do serviço.

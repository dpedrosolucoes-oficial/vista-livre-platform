# Modelo de dados — primeira etapa

## Objetivo

Estabelecer a associação mínima entre uma identidade gerida pelo Supabase Auth e o respetivo perfil de aplicação, sem antecipar papéis ou permissões de negócio ainda não aprovados.

## Migração

`supabase/migrations/20261203000100_initial_profiles.sql`

Cria `public.profiles` com:
- `id`: UUID igual a `auth.users.id`, com eliminação em cascata.
- `display_name`: nome de apresentação opcional, limitado a 80 caracteres.
- `created_at` e `updated_at`: datas geridas pela base de dados.

Um trigger cria o perfil mínimo quando é criada uma identidade em `auth.users`.

## Segurança

- RLS está ativado.
- O utilizador autenticado só pode consultar, inserir ou atualizar o próprio perfil.
- A chave `anon` não recebe acesso à tabela.
- O utilizador só recebe permissão de atualização na coluna `display_name`; não pode alterar o identificador ou os carimbos de data.
- O trigger de criação usa função `SECURITY DEFINER` com `search_path` vazio e nomes qualificados.
- Não existe papel `admin`, `operator`, `client` ou equivalente nesta migração.

## Aplicação

1. Confirmar que o projeto Supabase de destino é o correto.
2. Rever a migração.
3. Aplicar no ambiente de desenvolvimento através de Supabase CLI ou SQL Editor.
4. Testar com duas identidades distintas: cada uma deve conseguir ler/alterar apenas o seu próprio perfil.
5. Confirmar que a criação de utilizador gera o perfil.
6. Só depois promover a migração para homologação/produção.

Esta migração foi adicionada ao repositório; não foi executada numa instância Supabase e não cria utilizadores nem ativa autenticação na interface.

## Decisões ainda necessárias

Antes de implementar papéis, permissões e áreas privadas, definir:
- tipos de utilizador e respetivos privilégios;
- se existe aprovação manual de contas;
- recuperação de conta, MFA e regras de sessão;
- dados pessoais a guardar e respetivos prazos de retenção;
- quais as operações que exigem auditoria;
- se existem organizações, equipas ou relações entre contas.

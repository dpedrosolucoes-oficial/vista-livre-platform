import Link from "next/link";
import { signInAction } from "@/app/auth/actions";

const errors: Record<string, string> = {
  "missing-fields": "Preencha o e-mail e a palavra-passe.",
  "invalid-credentials": "Não foi possível iniciar sessão. Verifique os dados e tente novamente.",
  "session-expired": "A sessão expirou. Inicie sessão novamente.",
  "callback-failed": "Não foi possível validar o link. Solicite um novo e-mail.",
};

const messages: Record<string, string> = {
  "confirm-email": "Registo recebido. Confirme o seu e-mail antes de iniciar sessão.",
  "password-updated": "Palavra-passe atualizada. Já pode iniciar sessão.",
  "signed-out": "Sessão terminada com segurança.",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; message?: string }>;
}) {
  const params = await searchParams;

  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-6 py-12">
      <Link href="/" className="mb-8 text-sm font-semibold text-slate-600">← Vista Livre</Link>
      <h1 className="text-3xl font-bold tracking-tight">Iniciar sessão</h1>
      <p className="mt-2 text-sm text-slate-600">Aceda à sua conta Vista Livre.</p>
      {params.error && errors[params.error] ? (
        <p role="alert" className="mt-5 rounded-lg bg-red-50 p-3 text-sm text-red-800">{errors[params.error]}</p>
      ) : null}
      {params.message && messages[params.message] ? (
        <p role="status" className="mt-5 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-800">{messages[params.message]}</p>
      ) : null}
      <form action={signInAction} className="mt-8 space-y-5">
        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-medium">E-mail</label>
          <input id="email" name="email" type="email" autoComplete="email" required className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-slate-700" />
        </div>
        <div>
          <label htmlFor="password" className="mb-2 block text-sm font-medium">Palavra-passe</label>
          <input id="password" name="password" type="password" autoComplete="current-password" required className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-slate-700" />
        </div>
        <button type="submit" className="min-h-11 w-full rounded-lg bg-slate-900 px-4 py-3 font-semibold text-white hover:bg-slate-700">Entrar</button>
      </form>
      <div className="mt-6 flex flex-col gap-3 text-sm">
        <Link href="/forgot-password" className="text-slate-700 underline">Esqueci-me da palavra-passe</Link>
        <p className="text-slate-600">Ainda não tem conta? <Link href="/register" className="font-semibold text-slate-900 underline">Criar conta</Link></p>
      </div>
    </main>
  );
}

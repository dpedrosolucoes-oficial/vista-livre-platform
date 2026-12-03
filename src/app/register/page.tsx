import Link from "next/link";
import { signUpAction } from "@/app/auth/actions";

const errors: Record<string, string> = {
  "missing-fields": "Preencha todos os campos.",
  "weak-password": "A palavra-passe deve ter pelo menos 8 caracteres.",
  "password-mismatch": "As palavras-passe não coincidem.",
  "registration-failed": "Não foi possível concluir o registo. Verifique os dados e tente novamente.",
};

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const params = await searchParams;

  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-6 py-12">
      <Link href="/" className="mb-8 text-sm font-semibold text-slate-600">← Vista Livre</Link>
      <h1 className="text-3xl font-bold tracking-tight">Criar conta</h1>
      <p className="mt-2 text-sm text-slate-600">Registe-se com o seu endereço de e-mail.</p>
      {params.error && errors[params.error] ? (
        <p role="alert" className="mt-5 rounded-lg bg-red-50 p-3 text-sm text-red-800">{errors[params.error]}</p>
      ) : null}
      <form action={signUpAction} className="mt-8 space-y-5">
        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-medium">E-mail</label>
          <input id="email" name="email" type="email" autoComplete="email" required className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-slate-700" />
        </div>
        <div>
          <label htmlFor="password" className="mb-2 block text-sm font-medium">Palavra-passe</label>
          <input id="password" name="password" type="password" autoComplete="new-password" minLength={8} required className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-slate-700" />
        </div>
        <div>
          <label htmlFor="password_confirmation" className="mb-2 block text-sm font-medium">Confirmar palavra-passe</label>
          <input id="password_confirmation" name="password_confirmation" type="password" autoComplete="new-password" minLength={8} required className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-slate-700" />
        </div>
        <button type="submit" className="min-h-11 w-full rounded-lg bg-slate-900 px-4 py-3 font-semibold text-white hover:bg-slate-700">Criar conta</button>
      </form>
      <p className="mt-6 text-sm text-slate-600">Já tem conta? <Link href="/login" className="font-semibold text-slate-900 underline">Iniciar sessão</Link></p>
    </main>
  );
}

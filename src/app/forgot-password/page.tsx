import Link from "next/link";
import { requestPasswordResetAction } from "@/app/auth/actions";

export default async function ForgotPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; message?: string }>;
}) {
  const params = await searchParams;

  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-6 py-12">
      <Link href="/login" className="mb-8 text-sm font-semibold text-slate-600">← Voltar ao início de sessão</Link>
      <h1 className="text-3xl font-bold tracking-tight">Recuperar palavra-passe</h1>
      <p className="mt-2 text-sm text-slate-600">Indique o e-mail associado à sua conta.</p>
      {params.error ? <p role="alert" className="mt-5 rounded-lg bg-red-50 p-3 text-sm text-red-800">Preencha um endereço de e-mail válido.</p> : null}
      {params.message === "if-account-exists" ? (
        <p role="status" className="mt-5 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-800">Se existir uma conta com esse endereço, receberá instruções para recuperar o acesso.</p>
      ) : null}
      <form action={requestPasswordResetAction} className="mt-8 space-y-5">
        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-medium">E-mail</label>
          <input id="email" name="email" type="email" autoComplete="email" required className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-slate-700" />
        </div>
        <button type="submit" className="min-h-11 w-full rounded-lg bg-slate-900 px-4 py-3 font-semibold text-white hover:bg-slate-700">Enviar instruções</button>
      </form>
    </main>
  );
}

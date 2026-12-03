import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { signOutAction } from "@/app/auth/actions";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.getClaims();

  if (error || !data?.claims?.sub) redirect("/login");

  const email = typeof data.claims.email === "string" ? data.claims.email : "Conta autenticada";

  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col px-6 py-12">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-slate-500">Vista Livre</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight">Área reservada</h1>
        </div>
        <form action={signOutAction}>
          <button type="submit" className="min-h-11 rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold hover:bg-slate-100">Terminar sessão</button>
        </form>
      </header>
      <section className="py-10">
        <h2 className="text-xl font-semibold">Sessão autenticada</h2>
        <p className="mt-2 text-slate-600">Conta: {email}</p>
        <p className="mt-6 max-w-2xl text-sm leading-6 text-slate-500">
          Esta área confirma apenas a autenticação. Os módulos, perfis de acesso e permissões de negócio serão adicionados após aprovação dos requisitos funcionais do Vista Livre.
        </p>
      </section>
    </main>
  );
}

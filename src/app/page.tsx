import Link from "next/link";
import { SiteHeader } from "@/components/site-header";

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <SiteHeader />
      <section className="mx-auto flex max-w-5xl flex-col gap-5 px-6 py-24">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
          D.Pedro Soluções Lda
        </p>
        <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">
          Vista Livre
        </h1>
        <p className="max-w-2xl text-lg leading-8 text-slate-600">
          Plataforma em desenvolvimento. A autenticação inicial permite criar uma conta,
          confirmar o e-mail e aceder a uma área privada de demonstração.
        </p>
        <div className="flex flex-wrap gap-3 pt-3">
          <Link href="/register" className="rounded-lg bg-slate-900 px-5 py-3 font-semibold text-white hover:bg-slate-700">Criar conta</Link>
          <Link href="/login" className="rounded-lg border border-slate-300 px-5 py-3 font-semibold text-slate-800 hover:bg-slate-100">Iniciar sessão</Link>
        </div>
        <p className="pt-4 text-sm text-slate-500">
          Versão inicial de desenvolvimento · 0.1.0
        </p>
      </section>
    </main>
  );
}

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
          Fundação técnica da plataforma. Os módulos funcionais serão
          implementados por etapas, com validação, segurança e controlo de versões.
        </p>
        <p className="text-sm text-slate-500">
          Versão inicial de desenvolvimento · 0.1.0
        </p>
      </section>
    </main>
  );
}

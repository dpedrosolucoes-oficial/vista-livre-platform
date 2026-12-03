import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-4">
        <Link href="/" className="font-semibold tracking-tight">Vista Livre</Link>
        <div className="flex items-center gap-4">
          <span className="hidden text-sm text-slate-500 sm:inline">D.Pedro Soluções Lda</span>
          <Link href="/login" className="text-sm font-medium text-slate-700 hover:underline">Entrar</Link>
          <Link href="/register" className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700">Criar conta</Link>
        </div>
      </div>
    </header>
  );
}

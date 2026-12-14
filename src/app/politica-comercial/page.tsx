import Link from "next/link";

export const metadata = {
  title: "Política Comercial | D.PEDRO SOLUÇÕES",
  description:
    "Condições comerciais para serviços, mão de obra e aquisição de materiais da D.PEDRO SOLUÇÕES.",
};

const rules = [
  {
    title: "Compra de materiais na nossa loja + serviço",
    rate: "25% de desconto",
    detail:
      "O desconto é aplicado exclusivamente sobre o valor da mão de obra. Os preços dos produtos e materiais permanecem inalterados.",
  },
  {
    title: "Contratação apenas do serviço",
    rate: "50% de acréscimo",
    detail:
      "O acréscimo é aplicado exclusivamente sobre o valor-base da mão de obra. Os materiais fornecidos pelo cliente não são cobrados pela empresa.",
  },
];

export default function CommercialPolicyPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-5 py-14 text-slate-900 sm:px-8">
      <div className="mx-auto max-w-4xl">
        <Link href="/" className="text-sm font-semibold text-slate-600 hover:text-slate-900">
          ← Voltar à página inicial
        </Link>
        <header className="mt-8">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
            D.PEDRO SOLUÇÕES — Comércio e Prestação de Serviços, Lda.
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl">
            Política comercial de produtos e serviços
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">
            As condições abaixo orientam a apresentação dos orçamentos e a
            discriminação da mão de obra nas propostas comerciais.
          </p>
        </header>

        <section className="mt-10 grid gap-5 sm:grid-cols-2">
          {rules.map((rule) => (
            <article key={rule.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-semibold">{rule.title}</h2>
              <p className="mt-4 text-2xl font-bold text-slate-900">{rule.rate}</p>
              <p className="mt-3 leading-7 text-slate-600">{rule.detail}</p>
            </article>
          ))}
        </section>

        <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold">Como será apresentada a fatura</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-slate-600">
            <li>Produtos e materiais, com quantidades e preços próprios.</li>
            <li>Mão de obra-base, apresentada separadamente.</li>
            <li>Desconto ou acréscimo aplicado apenas à mão de obra.</li>
            <li>Deslocação, impostos e outros encargos, quando aplicáveis, em linhas próprias.</li>
            <li>Total final e condições de pagamento.</li>
          </ul>
        </section>

        <p className="mt-8 text-sm leading-6 text-slate-500">
          Os valores de mão de obra são definidos no orçamento de cada serviço.
          Esta política não substitui a confirmação do orçamento, dos materiais,
          dos impostos aplicáveis ou das condições específicas do serviço.
        </p>
      </div>
    </main>
  );
}

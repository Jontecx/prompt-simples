import Link from "next/link";
import { ArrowRight, CheckCircle2, HelpCircle, XCircle } from "lucide-react";
import type {
  ArticleCtaType,
  BeforeAfterBlock,
  FaqItem,
  PostMeta,
  RealExampleBlock,
  StepItem,
} from "@/lib/posts";

export function BeforeAfterSection({ data }: { data: BeforeAfterBlock }) {
  return (
    <section
      aria-labelledby="antes-depois-titulo"
      className="my-8 rounded-2xl border border-gray-200 bg-white p-5 sm:p-6"
    >
      <h2
        id="antes-depois-titulo"
        className="text-xl font-bold tracking-tight text-gray-900"
      >
        Antes e depois na prática
      </h2>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-red-200 bg-red-50/50 p-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-red-700">
            <XCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Evite enviar assim</span>
          </div>
          <p className="mt-2.5 text-[15px] leading-relaxed text-gray-900">
            &ldquo;{data.antes}&rdquo;
          </p>
        </div>

        <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-800">
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Prefira enviar assim</span>
          </div>
          <p className="mt-2.5 text-[15px] leading-relaxed text-gray-900">
            &ldquo;{data.depois}&rdquo;
          </p>
        </div>
      </div>

      {data.explicacao && (
        <p className="mt-4 text-sm leading-relaxed text-gray-700">
          <strong className="font-semibold text-gray-900">Por que funciona melhor: </strong>
          {data.explicacao}
        </p>
      )}
    </section>
  );
}

export function ShortStepByStepSection({ steps }: { steps: StepItem[] }) {
  if (steps.length === 0) return null;

  return (
    <section
      aria-labelledby="passo-a-passo-titulo"
      className="my-8 rounded-2xl border border-gray-200 bg-slate-50/70 p-5 sm:p-6"
    >
      <h2
        id="passo-a-passo-titulo"
        className="text-xl font-bold tracking-tight text-gray-900"
      >
        Passo a passo rápido para usar
      </h2>
      <ol className="mt-4 space-y-3.5">
        {steps.map((step, index) => (
          <li key={index} className="flex items-start gap-3">
            <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-blue text-xs font-bold text-white">
              {index + 1}
            </span>
            <div className="pt-0.5 text-[15px] leading-relaxed text-gray-800">
              {step.titulo && (
                <strong className="font-semibold text-gray-900">
                  {step.titulo}:{" "}
                </strong>
              )}
              <span>{step.descricao}</span>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function RealExampleSection({ example }: { example: RealExampleBlock }) {
  return (
    <section
      aria-labelledby="exemplo-real-titulo"
      className="my-8 rounded-2xl border border-amber-200 bg-amber-50/40 p-5 sm:p-6"
    >
      <h2
        id="exemplo-real-titulo"
        className="text-lg font-bold tracking-tight text-gray-900"
      >
        Exemplo real de uso
      </h2>
      {example.contexto && (
        <p className="mt-1.5 text-sm font-medium text-gray-700">
          {example.contexto}
        </p>
      )}
      <p className="mt-2.5 whitespace-pre-wrap text-[15px] leading-relaxed text-gray-800">
        {example.texto}
      </p>
    </section>
  );
}

export function FaqSection({ items }: { items: FaqItem[] }) {
  const visibleItems = items.slice(0, 3);
  if (visibleItems.length === 0) return null;

  return (
    <section
      aria-labelledby="faq-titulo"
      className="mt-10 border-t border-gray-200 pt-8"
    >
      <div className="flex items-center gap-2">
        <HelpCircle className="h-5 w-5 text-brand-blue" aria-hidden="true" />
        <h2
          id="faq-titulo"
          className="text-xl font-bold tracking-tight text-gray-900"
        >
          Perguntas frequentes
        </h2>
      </div>

      <dl className="mt-5 space-y-4">
        {visibleItems.map((item, index) => (
          <div
            key={index}
            className="rounded-xl border border-gray-200 bg-white p-4 sm:p-5"
          >
            <dt className="text-base font-bold text-gray-900">
              {item.pergunta}
            </dt>
            <dd className="mt-2 text-[15px] leading-relaxed text-gray-700">
              {item.resposta}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function NextStepSection({ posts }: { posts: PostMeta[] }) {
  const cards = posts.slice(0, 2);
  if (cards.length === 0) return null;

  return (
    <section
      aria-labelledby="proximo-passo-titulo"
      className="mt-10 border-t border-gray-200 pt-8"
    >
      <h2
        id="proximo-passo-titulo"
        className="text-xl font-bold tracking-tight text-gray-900"
      >
        Próximo passo
      </h2>
      <p className="mt-1 text-sm text-gray-600">
        Continue organizando a rotina com o próximo guia prático:
      </p>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {cards.map((related, index) => (
          <Link
            key={related.slug}
            href={`/blog/${related.slug}`}
            prefetch={false}
            className="group flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-5 transition hover:border-blue-300 hover:shadow-sm"
          >
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-brand-blue">
                {index === 0 ? "Recomendado agora" : "Também ajuda"}
              </span>
              <h3 className="mt-2 text-base font-bold leading-snug text-gray-900 group-hover:text-brand-blue">
                {related.title}
              </h3>
              <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-gray-600">
                {related.description}
              </p>
            </div>

            <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue">
              <span>Abrir modelo</span>
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function FinalCtaSection({ cta }: { cta: ArticleCtaType }) {
  if (!cta || cta === "nenhum") return null;

  if (cta === "diagnostico-tecx") {
    return (
      <section
        aria-label="Diagnóstico para pequenas empresas"
        className="mt-10 rounded-2xl border border-blue-200 bg-blue-50/50 p-5 sm:p-6"
      >
        <h2 className="text-lg font-bold text-gray-900">
          Quer automatizar essa rotina na sua empresa?
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-gray-700">
          Se você já tem movimento diário no WhatsApp e quer organizar atendimento, cobrança e follow-up sem depender de tudo manual, fale com a Tecx para um diagnóstico objetivo.
        </p>
        <Link
          href="/contato"
          className="mt-4 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-brand-blue px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-blueDark"
        >
          Pedir contato pelo site
        </Link>
      </section>
    );
  }

  return null;
}

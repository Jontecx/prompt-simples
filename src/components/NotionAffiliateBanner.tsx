import { ArrowUpRight } from "lucide-react";

const NOTION_AFFILIATE_URL = "https://affiliate.notion.so/itwialf6bth";

interface NotionAffiliateBannerProps {
  variant?: "inline" | "compact";
}

function NotionLogo({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M6.017 4.313l55.333 -4.087c6.797 -0.583 8.543 -0.19 12.817 2.917l17.663 12.443c2.913 2.14 3.883 2.723 3.883 5.053v68.243c0 4.277 -1.553 6.807 -6.99 7.193L24.467 99.967c-4.08 0.193 -6.023 -0.39 -8.16 -3.113L3.3 79.94c-2.333 -3.113 -3.3 -5.443 -3.3 -8.167V11.113c0 -3.497 1.553 -6.413 6.017 -6.8z"
        fill="#FFFFFF"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M61.35 0.227l-55.333 4.087C1.553 4.7 0 7.617 0 11.113v60.66c0 2.723 0.967 5.053 3.3 8.167l13.007 16.913c2.137 2.723 4.08 3.307 8.16 3.113l64.257 -3.89c5.433 -0.387 6.99 -2.917 6.99 -7.193V20.64c0 -2.21 -0.873 -2.847 -3.443 -4.733L74.167 3.143c-4.273 -3.107 -6.02 -3.5 -12.817 -2.917zM25.92 19.523c-5.247 0.353 -6.437 0.433 -9.417 -1.99L8.927 11.507c-0.77 -0.78 -0.383 -1.753 1.557 -1.947l53.193 -3.887c4.467 -0.39 6.793 1.167 8.54 2.527l9.123 6.61c0.39 0.197 1.36 1.36 0.193 1.36l-54.933 3.307 -0.68 0.047zM19.803 88.3V30.367c0 -2.53 0.777 -3.697 3.103 -3.893L86 22.78c2.14 -0.193 3.107 1.167 3.107 3.693v57.547c0 2.53 -0.39 4.67 -3.883 4.863l-60.377 3.5c-3.493 0.193 -5.043 -0.97 -5.043 -4.083zm59.6 -54.827c0.387 1.75 0 3.5 -1.75 3.7l-2.91 0.577v42.773c-2.527 1.36 -4.853 2.137 -6.797 2.137 -3.107 0 -3.883 -0.973 -6.21 -3.887l-19.03 -29.94v28.967l6.02 1.363s0 3.5 -4.857 3.5l-13.39 0.777c-0.39 -0.78 0 -2.723 1.357 -3.11l3.497 -0.97v-38.3L30.48 40.667c-0.39 -1.75 0.58 -4.277 3.3 -4.473l14.367 -0.967 19.8 30.327v-26.83l-5.047 -0.58c-0.39 -2.143 1.163 -3.7 3.103 -3.89l13.4 -0.78z"
        fill="#111827"
      />
    </svg>
  );
}

export function NotionAffiliateBanner({
  variant = "inline",
}: NotionAffiliateBannerProps) {
  if (variant === "compact") {
    return (
      <aside
        aria-label="Ferramenta recomendada para organizar prompts"
        className="my-9 rounded-2xl border border-gray-200 bg-slate-50/90 p-4 shadow-sm sm:p-5"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gray-200 bg-white p-2 shadow-sm">
              <NotionLogo className="h-6 w-6" />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-brand-blue">
                Espaço de Trabalho Recomendado
              </span>
              <p className="mt-0.5 text-sm font-bold text-gray-900">
                Salve e organize todos os seus prompts de IA em um só lugar com o Notion.
              </p>
              <p className="mt-1 text-[11px] text-gray-500">
                Link de parceiro — podemos receber comissão sem custo adicional para você.
              </p>
            </div>
          </div>

          <a
            href={NOTION_AFFILIATE_URL}
            target="_blank"
            rel="sponsored noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-gray-900 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-brand-blue"
          >
            <span>Testar Notion Grátis</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </aside>
    );
  }

  return (
    <aside
      aria-label="Organize sua biblioteca de prompts no Notion"
      className="my-10 overflow-hidden rounded-2xl border border-gray-200 bg-gradient-to-br from-slate-50 via-white to-blue-50/40 p-6 shadow-sm sm:p-7"
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2.5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 bg-white p-2 shadow-sm">
              <NotionLogo className="h-6 w-6" />
            </div>
            <span className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-brand-blue">
              Ferramenta Recomendada
            </span>
          </div>

          <h3 className="text-xl font-bold text-gray-900">
            Transforme estes prompts na sua biblioteca pessoal no Notion
          </h3>

          <p className="max-w-xl text-sm leading-relaxed text-gray-600">
            Pare de perder seus melhores comandos em conversas antigas do chat. Centralize prompts, processos da empresa, atas de reunião e projetos em um painel gratuito e pesquisável.
          </p>

          <p className="text-[11px] text-gray-500">
            Transparência: este é um link de parceiro afiliado. O Prompt Simples pode receber uma comissão caso você se cadastre, sem nenhum custo extra para você.
          </p>
        </div>

        <div className="shrink-0">
          <a
            href={NOTION_AFFILIATE_URL}
            target="_blank"
            rel="sponsored noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-blue px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-blueDark sm:w-auto"
          >
            <span>Começar grátis no Notion</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </aside>
  );
}

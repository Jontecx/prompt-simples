export interface CategoryConfig {
  name: string;
  slug: string;
  description: string;
  badgeClass: string;
}

export const CATEGORIES: CategoryConfig[] = [
  {
    name: "Produtividade",
    slug: "produtividade",
    description:
      "Atalhos práticos com IA para automatizar tarefas repetitivas, resumir reuniões e ganhar horas na semana.",
    badgeClass: "bg-blue-50 text-blue-700 border-blue-200",
  },
  {
    name: "Carreira e Negócios",
    slug: "carreira-e-negocios",
    description:
      "Prompts para melhorar currículo, LinkedIn, atendimento no WhatsApp, propostas comerciais e vendas.",
    badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  {
    name: "Criação de Conteúdo",
    slug: "criacao-de-conteudo",
    description:
      "Estruturas para criar calendários editoriais, roteiros de Reels, posts e textos naturais sem soar robótico.",
    badgeClass: "bg-indigo-50 text-indigo-700 border-indigo-200",
  },
  {
    name: "Ferramentas de IA",
    slug: "ferramentas-de-ia",
    description:
      "Guias comparativos e tutoriais práticos sobre ChatGPT, Claude, Gemini, Perplexity e automações.",
    badgeClass: "bg-slate-100 text-slate-700 border-slate-200",
  },
];

export const SITE_CONFIG = {
  name: "Prompt Simples",
  tagline: "Inteligência Artificial prática, sem complicação.",
  description:
    "Tutoriais objetivos, guias comparativos e prompts prontos para copiar e usar no ChatGPT, Claude e Gemini no dia a dia de trabalho e negócios.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.promptsimples.com.br").replace(
    /\/+$/,
    ""
  ),
  contactEmail:
    process.env.NEXT_PUBLIC_CONTACT_EMAIL || "jonatastecx@gmail.com",
  locale: "pt_BR",
  language: "pt-BR",
  twitterHandle: "@promptsimples",
};

export function slugify(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export interface TopicConfig {
  slug: string;
  name: string;
  situationTitle: string;
  pageTitle: string;
  description: string;
  badgeClass: string;
  orderedSlugs: string[];
}

export const TOPICS: TopicConfig[] = [
  {
    slug: "cobranca",
    name: "Cobrança",
    situationTitle: "Cobrar sem constranger",
    pageTitle: "Cobrar cliente pelo WhatsApp sem constranger",
    description:
      "Modelos prontos e gerador para lembrar vencimentos, cobrar atrasos pelo WhatsApp e propor parcelamento sem desgastar o relacionamento.",
    badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
    orderedSlugs: [
      "produtividade-cobranca-amigavel-whatsapp-ia",
      "carreira-e-negocios-fluxo-de-caixa-pequenas-empresas-ia",
      "carreira-e-negocios-atendimento-vendas-whatsapp-pequenas-empresas",
    ],
  },
  {
    slug: "whatsapp",
    name: "WhatsApp",
    situationTitle: "Vender pelo WhatsApp",
    pageTitle: "Vender e atender pelo WhatsApp",
    description:
      "Mensagens prontas para responder rápido, confirmar horários, montar catálogo/Status e recuperar orçamentos parados no WhatsApp.",
    badgeClass: "bg-blue-50 text-blue-700 border-blue-200",
    orderedSlugs: [
      "carreira-e-negocios-atendimento-vendas-whatsapp-pequenas-empresas",
      "produtividade-agendamentos-confirmacao-horarios-whatsapp-ia",
      "criacao-de-conteudo-whatsapp-status-catalogo-transmissao-ia",
      "produtividade-cobranca-amigavel-whatsapp-ia",
    ],
  },
  {
    slug: "financeiro",
    name: "Financeiro",
    situationTitle: "Organizar o caixa",
    pageTitle: "Organizar o caixa da pequena empresa",
    description:
      "Prompts práticos para classificar extratos, prever furos de caixa, precificar melhor e manter recebimentos em dia.",
    badgeClass: "bg-amber-50 text-amber-800 border-amber-200",
    orderedSlugs: [
      "carreira-e-negocios-fluxo-de-caixa-pequenas-empresas-ia",
      "organizacao-financeira-descomplicada-prompts-de-ia-para-pequenas-empresas-brasileiras",
      "carreira-e-negocios-precificacao-combos-ticket-medio-ia",
      "produtividade-cobranca-amigavel-whatsapp-ia",
    ],
  },
  {
    slug: "conteudo",
    name: "Conteúdo",
    situationTitle: "Criar conteúdo",
    pageTitle: "Criar conteúdo para redes sociais e Google",
    description:
      "Estruturas curtas para responder avaliações no Google, montar calendário editorial, roteiros de Reels e textos para redes sociais.",
    badgeClass: "bg-indigo-50 text-indigo-700 border-indigo-200",
    orderedSlugs: [
      "criacao-de-conteudo-respostas-google-meu-negocio-ia",
      "criacao-de-conteudo-calendario-editorial-roteiros-reels",
      "crie-conteudo-de-impacto-em-minutos-prompts-de-ia-para-redes-sociais-e-blogs-de-pequenas-empresas",
      "criacao-de-conteudo-whatsapp-status-catalogo-transmissao-ia",
    ],
  },
  {
    slug: "planilhas",
    name: "Planilhas e Rotina",
    situationTitle: "Planilhas e rotina",
    pageTitle: "Planilhas, fórmulas e rotina com IA",
    description:
      "Atalhos práticos para criar fórmulas no Excel/Sheets, organizar reuniões, propostas, e-mails e ferramentas de IA no dia a dia.",
    badgeClass: "bg-slate-100 text-slate-700 border-slate-200",
    orderedSlugs: [
      "ferramentas-de-ia-excel-google-sheets-formulas-pequenas-empresas",
      "produtividade-rotina-ia-prompts-diarios",
      "produtividade-reunioes-emails-relatorios-ia",
      "carreira-e-negocios-propostas-comerciais-orcamentos-ia",
    ],
  },
];

export function getTopicBySlug(slug?: string): TopicConfig | undefined {
  if (!slug) return undefined;
  const normalized = slugify(slug);
  return TOPICS.find((topic) => topic.slug === normalized);
}

export function getCategoryBySlug(slug: string): CategoryConfig | undefined {
  return CATEGORIES.find((cat) => cat.slug === slug);
}

export function getCategoryByName(name: string): CategoryConfig | undefined {
  const normalized = slugify(name);
  return CATEGORIES.find(
    (cat) => cat.slug === normalized || slugify(cat.name) === normalized
  );
}

export function formatDateBR(isoDate: string): string {
  if (!isoDate) return "";
  const [year, month, day] = isoDate.split("T")[0].split("-");
  if (!year || !month || !day) return isoDate;
  const date = new Date(Date.UTC(Number(year), Number(month) - 1, Number(day)));
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

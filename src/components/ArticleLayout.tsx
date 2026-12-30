import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  ChevronRight,
  Clock,
  ListTree,
  RefreshCw,
  User,
} from "lucide-react";
import type { Post, PostMeta } from "@/lib/posts";
import {
  formatDateBR,
  getCategoryBySlug,
  getTopicBySlug,
  SITE_CONFIG,
} from "@/lib/site-config";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { CopyPromptBox } from "@/components/CopyPromptBox";
import { CobrancaGenerator } from "@/components/CobrancaGenerator";
import {
  BeforeAfterSection,
  FaqSection,
  FinalCtaSection,
  NextStepSection,
  RealExampleSection,
  ShortStepByStepSection,
} from "@/components/ArticleBlocks";
import { AdSlot } from "@/components/AdSlot";
import { NotionAffiliateBanner } from "@/components/NotionAffiliateBanner";

interface ArticleLayoutProps {
  post: Post;
  nextStepPosts: PostMeta[];
  canonicalUrl: string;
  isPreviewPage?: boolean;
}

export function ArticleLayout({
  post,
  nextStepPosts,
  canonicalUrl,
  isPreviewPage = false,
}: ArticleLayoutProps) {
  const topicConfig = getTopicBySlug(post.topic);
  const categoryConfig = getCategoryBySlug(post.categorySlug);
  const hasTopModels = post.modeloTopo.length > 0;
  const visibleFaq = post.faq.slice(0, 3);

  const badgeLabel = topicConfig ? topicConfig.name : post.category;
  const badgeHref = topicConfig ? `/tema/${topicConfig.slug}` : "/blog";
  const badgeClass =
    topicConfig?.badgeClass ||
    categoryConfig?.badgeClass ||
    "border-blue-200 bg-blue-50 text-blue-700";

  const ogImageUrl = post.ogImage
    ? post.ogImage.startsWith("http")
      ? post.ogImage
      : `${SITE_CONFIG.url}${post.ogImage}`
    : `${SITE_CONFIG.url}/blog/${post.slug}/opengraph-image`;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    image: ogImageUrl,
    datePublished: post.date,
    dateModified: post.updatedAt || post.date,
    inLanguage: "pt-BR",
    wordCount: post.wordCount,
    articleSection: badgeLabel,
    keywords: post.tags.join(", "),
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
    author: {
      "@type": "Person",
      name: post.author.name,
      jobTitle: post.author.role,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Início",
        item: SITE_CONFIG.url,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: badgeLabel,
        item: topicConfig
          ? `${SITE_CONFIG.url}/tema/${topicConfig.slug}`
          : `${SITE_CONFIG.url}/blog`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: canonicalUrl,
      },
    ],
  };

  const faqSchema =
    visibleFaq.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: visibleFaq.map((item) => ({
            "@type": "Question",
            name: item.pergunta,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.resposta,
            },
          })),
        }
      : null;

  return (
    <>
      {!isPreviewPage && (
        <>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
          />
          {faqSchema && (
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />
          )}
        </>
      )}

      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
        {isPreviewPage && (
          <div
            role="status"
            className="mb-6 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900"
          >
            <strong>Página de teste (prévia interna):</strong> não indexada pelo Google e fora do sitemap. Use esta tela para validar layout, cópia no celular e gerador antes de aprovar para produção.
          </div>
        )}

        {/* Breadcrumbs */}
        <nav
          aria-label="Caminho estrutural"
          className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-gray-500"
        >
          <Link href="/" className="hover:text-brand-blue">
            Início
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <Link href={badgeHref} prefetch={false} className="hover:text-brand-blue">
            {badgeLabel}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="line-clamp-1 font-medium text-gray-800">
            {post.title}
          </span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Coluna Principal do Artigo */}
          <article className="min-w-0 lg:col-span-8">
            <header className="border-b border-gray-200 pb-6">
              {/* 1. Tema, data de atualização e tempo de leitura */}
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <Link
                  href={badgeHref}
                  prefetch={false}
                  className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold transition hover:opacity-85 ${badgeClass}`}
                >
                  {badgeLabel}
                </Link>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-600">
                  <RefreshCw
                    className="h-3.5 w-3.5 text-brand-emerald"
                    aria-hidden="true"
                  />
                  Atualizado em{" "}
                  <time dateTime={post.updatedAt || post.date}>
                    {formatDateBR(post.updatedAt || post.date)}
                  </time>
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-500">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {post.readingTime} min de leitura
                </span>
              </div>

              {/* 2. Título curto */}
              <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-gray-900 sm:text-4xl sm:leading-[1.15]">
                {post.title}
              </h1>

              {/* 3. Introdução de 2 ou 3 linhas */}
              <p className="mt-3 text-base leading-relaxed text-gray-700 sm:text-lg">
                {post.description}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-gray-600">
                <div className="flex items-center gap-1.5">
                  <User className="h-3.5 w-3.5 text-gray-400" aria-hidden="true" />
                  <span>
                    Por{" "}
                    <strong className="font-semibold text-gray-900">
                      {post.author.name}
                    </strong>
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <Calendar
                    className="h-3.5 w-3.5 text-gray-400"
                    aria-hidden="true"
                  />
                  <span>
                    Publicado em{" "}
                    <time dateTime={post.date}>{formatDateBR(post.date)}</time>
                  </span>
                </div>
              </div>
            </header>

            {/* 4. Modelo pronto no topo (logo após a introdução curta) */}
            {hasTopModels && (
              <section aria-label="Modelo pronto para copiar" className="mt-6">
                {post.modeloTopo.map((item, idx) => (
                  <CopyPromptBox
                    key={idx}
                    variant="featured"
                    title={
                      item.title ||
                      (post.modeloTopo.length > 1
                        ? `Modelo pronto ${idx + 1}`
                        : "Modelo pronto para copiar")
                    }
                    prompt={item.text}
                    buttonLabel="Copiar modelo"
                  />
                ))}
              </section>
            )}

            {/* 5. Gerador interativo (apenas quando declarado no artigo) */}
            {post.generator?.type === "cobranca" && <CobrancaGenerator />}

            {/* 6. Antes e depois */}
            {post.antesDepois && <BeforeAfterSection data={post.antesDepois} />}

            {/* 7. Passo a passo curto (sempre depois do modelo) */}
            {post.passoAPasso.length > 0 && (
              <ShortStepByStepSection steps={post.passoAPasso} />
            )}

            {/* Sumário automático mantido apenas para artigos antigos sem modelo no topo */}
            {!hasTopModels && post.headings.length > 0 && (
              <nav
                aria-label="Sumário do artigo"
                className="my-7 rounded-2xl border border-gray-200 bg-slate-50/80 p-5"
              >
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-900">
                  <ListTree className="h-4 w-4 text-brand-blue" aria-hidden="true" />
                  <span>Neste guia você vai ver</span>
                </div>
                <ol className="mt-3 space-y-2 text-sm">
                  {post.headings.map((heading) => (
                    <li
                      key={heading.id}
                      className={heading.level === 3 ? "pl-4" : ""}
                    >
                      <a
                        href={`#${heading.id}`}
                        className="text-gray-700 transition hover:text-brand-blue hover:underline"
                      >
                        {heading.text}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}

            {/* Corpo do Artigo + Prompts Copiáveis + AdSlot In-Article */}
            <div className="mt-6">
              <MarkdownRenderer content={post.content} />
            </div>

            {/* 8. Exemplo real (somente quando preenchido por Jonatas) */}
            {post.exemploReal && <RealExampleSection example={post.exemploReal} />}

            {/* 9. Perguntas frequentes (máximo 3) */}
            {visibleFaq.length > 0 && <FaqSection items={visibleFaq} />}

            {/* 10. Próximo passo (2 artigos relacionados) */}
            <NextStepSection posts={nextStepPosts} />

            {/* 11. Chamada final (somente quando configurada) */}
            <FinalCtaSection cta={post.cta} />

            {/* Tags */}
            {post.tags.length > 0 && (
              <div className="mt-10 flex flex-wrap items-center gap-2 border-t border-gray-100 pt-6">
                <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Tópicos:
                </span>
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-700"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            {/* Box do Autor */}
            <section
              aria-label="Sobre o autor"
              className="mt-8 rounded-2xl border border-gray-200 bg-white p-5 sm:p-6"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-50 text-base font-bold text-brand-blue">
                  {post.author.name.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">
                    {post.author.name}
                  </p>
                  <p className="text-xs font-medium text-brand-blue">
                    {post.author.role}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">
                    {post.author.bio}
                  </p>
                </div>
              </div>
            </section>

            {/* Banner Afiliado Notion no fechamento do artigo (isolado da sidebar e do AdSlot in-article) */}
            {!isPreviewPage && <NotionAffiliateBanner variant="inline" />}

            <div className="mt-8">
              <Link
                href={topicConfig ? `/tema/${topicConfig.slug}` : "/blog"}
                prefetch={false}
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-gray-700 hover:text-brand-blue"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>
                  {topicConfig
                    ? `Ver todos os guias de ${topicConfig.name}`
                    : "Voltar para todos os artigos"}
                </span>
              </Link>
            </div>
          </article>

          {/* Barra Lateral Sticky */}
          <aside
            aria-label="Barra lateral do artigo"
            className="space-y-6 lg:col-span-4"
          >
            <div className="space-y-6 lg:sticky lg:top-24">
              {post.headings.length > 0 && (
                <div className="hidden rounded-2xl border border-gray-200 bg-white p-5 lg:block">
                  <h2 className="text-xs font-bold uppercase tracking-wider text-gray-900">
                    Neste artigo
                  </h2>
                  <ul className="mt-3 space-y-2 text-xs">
                    {post.headings
                      .filter((h) => h.level === 2)
                      .map((heading) => (
                        <li key={heading.id}>
                          <a
                            href={`#${heading.id}`}
                            className="block leading-relaxed text-gray-600 transition hover:text-brand-blue"
                          >
                            {heading.text}
                          </a>
                        </li>
                      ))}
                  </ul>
                </div>
              )}

              <AdSlot position="sidebar" />
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}

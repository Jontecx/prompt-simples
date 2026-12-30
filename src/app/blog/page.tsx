import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ChevronRight, Clock, RefreshCw } from "lucide-react";
import { getAllPosts } from "@/lib/posts";
import {
  formatDateBR,
  getTopicBySlug,
  SITE_CONFIG,
  TOPICS,
} from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Todos os Artigos e Modelos Prontos",
  description:
    "Índice completo de guias práticos e modelos prontos de Inteligência Artificial para pequenas empresas brasileiras.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    type: "website",
    locale: SITE_CONFIG.locale,
    url: `${SITE_CONFIG.url}/blog`,
    siteName: SITE_CONFIG.name,
    title: `Todos os Artigos e Modelos Prontos | ${SITE_CONFIG.name}`,
    description:
      "Índice completo de guias práticos e modelos prontos de Inteligência Artificial para pequenas empresas brasileiras.",
  },
  twitter: {
    card: "summary_large_image",
    title: `Todos os Artigos e Modelos Prontos | ${SITE_CONFIG.name}`,
    description:
      "Índice completo de guias práticos e modelos prontos de Inteligência Artificial para pequenas empresas brasileiras.",
  },
};

export default function BlogIndexPage() {
  const posts = getAllPosts();
  const canonicalUrl = `${SITE_CONFIG.url}/blog`;

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `Todos os Artigos e Modelos Prontos — ${SITE_CONFIG.name}`,
    url: canonicalUrl,
    description:
      "Índice completo de guias práticos e modelos prontos de Inteligência Artificial para pequenas empresas brasileiras.",
    inLanguage: "pt-BR",
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: posts.length,
      itemListElement: posts.map((post, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `${SITE_CONFIG.url}/blog/${post.slug}`,
        name: post.title,
      })),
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
        name: "Todos os Artigos",
        item: canonicalUrl,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <nav
          aria-label="Caminho estrutural"
          className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-gray-500"
        >
          <Link href="/" prefetch={false} className="hover:text-brand-blue">
            Início
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="font-medium text-gray-800">Todos os Artigos</span>
        </nav>

        <header className="border-b border-gray-200 pb-6">
          <p className="text-xs font-bold uppercase tracking-wider text-brand-blue">
            Acervo completo • {posts.length} publicações
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Todos os Artigos e Modelos Prontos
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-gray-600 sm:text-lg">
            Navegue por todos os guias práticos do {SITE_CONFIG.name} ou escolha
            uma trilha por situação para ir direto ao que precisa resolver hoje.
          </p>

          <div
            aria-label="Filtrar por trilha temática"
            className="mt-5 flex flex-wrap items-center gap-2"
          >
            {TOPICS.map((topic) => (
              <Link
                key={topic.slug}
                href={`/tema/${topic.slug}`}
                prefetch={false}
                className={`inline-flex items-center rounded-full border px-3.5 py-1.5 text-xs font-semibold transition hover:opacity-85 ${topic.badgeClass}`}
              >
                {topic.name}
              </Link>
            ))}
          </div>
        </header>

        <section aria-label="Lista completa de artigos" className="mt-8">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => {
              const topicConfig = getTopicBySlug(post.topic);
              const badgeClass =
                topicConfig?.badgeClass ||
                "bg-gray-100 text-gray-700 border-gray-200";
              const badgeLabel = topicConfig?.name || post.category;
              const displayDate = post.updatedAt || post.date;

              return (
                <article
                  key={post.slug}
                  className="group flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-5 transition duration-150 hover:border-blue-300 hover:shadow-md sm:p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <Link
                        href={
                          topicConfig ? `/tema/${topicConfig.slug}` : "/blog"
                        }
                        prefetch={false}
                        className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold transition hover:opacity-85 ${badgeClass}`}
                      >
                        {badgeLabel}
                      </Link>
                      <span className="inline-flex items-center gap-1 text-xs text-gray-500">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        {post.readingTime} min
                      </span>
                    </div>

                    <h2 className="mt-3.5 text-lg font-bold leading-snug text-gray-900 transition group-hover:text-brand-blue">
                      <Link
                        href={`/blog/${post.slug}`}
                        prefetch={false}
                        className="block"
                      >
                        {post.title}
                      </Link>
                    </h2>

                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-gray-600">
                      {post.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-2 border-t border-gray-100 pt-4 text-xs text-gray-500">
                    <div className="flex items-center gap-1.5">
                      <RefreshCw
                        className="h-3.5 w-3.5 shrink-0 text-brand-emerald"
                        aria-hidden="true"
                      />
                      <span>
                        <time dateTime={displayDate}>
                          {formatDateBR(displayDate)}
                        </time>
                      </span>
                    </div>

                    <Link
                      href={`/blog/${post.slug}`}
                      prefetch={false}
                      aria-label={`Abrir modelo: ${post.title}`}
                      className="inline-flex shrink-0 items-center gap-1 font-semibold text-brand-blue transition group-hover:translate-x-0.5"
                    >
                      <span>Abrir</span>
                      <ArrowRight
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </>
  );
}

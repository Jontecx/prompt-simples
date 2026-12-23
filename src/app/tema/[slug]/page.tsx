import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import { getPostsByTopic } from "@/lib/posts";
import { getTopicBySlug, SITE_CONFIG, TOPICS } from "@/lib/site-config";

interface TopicPageProps {
  params: { slug: string };
}

export const dynamicParams = false;

export function generateStaticParams() {
  return TOPICS.map((topic) => ({ slug: topic.slug }));
}

export function generateMetadata({ params }: TopicPageProps): Metadata {
  const topic = getTopicBySlug(params.slug);
  if (!topic) {
    return { title: "Tema não encontrado" };
  }

  const title = `${topic.name}: modelos prontos e guias práticos`;
  const canonicalUrl = `${SITE_CONFIG.url}/tema/${topic.slug}`;

  return {
    title,
    description: topic.description,
    alternates: {
      canonical: `/tema/${topic.slug}`,
    },
    openGraph: {
      type: "website",
      locale: SITE_CONFIG.locale,
      url: canonicalUrl,
      siteName: SITE_CONFIG.name,
      title,
      description: topic.description,
    },
  };
}

export default function TopicPage({ params }: TopicPageProps) {
  const topic = getTopicBySlug(params.slug);
  if (!topic) {
    notFound();
  }

  const posts = getPostsByTopic(topic.slug);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <Link
        href="/"
        className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-gray-600 hover:text-brand-blue"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Voltar para a página inicial</span>
      </Link>

      <header className="mt-4 border-b border-gray-200 pb-6">
        <span
          className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${topic.badgeClass}`}
        >
          Tema principal
        </span>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
          {topic.name}: modelos prontos para pequena empresa
        </h1>
        <p className="mt-3 text-base leading-relaxed text-gray-600 sm:text-lg">
          {topic.description}
        </p>
      </header>

      <section aria-label={`Artigos sobre ${topic.name}`} className="mt-8">
        <h2 className="text-lg font-bold text-gray-900">
          Comece nesta ordem de uso
        </h2>

        {posts.length === 0 ? (
          <p className="mt-4 text-sm text-gray-600">
            Novos modelos para este tema estão sendo preparados.
          </p>
        ) : (
          <ol className="mt-5 space-y-4">
            {posts.map((post, index) => (
              <li key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group block rounded-2xl border border-gray-200 bg-white p-5 transition hover:border-blue-300 hover:shadow-sm"
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs text-gray-500">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-blue-50 font-bold text-brand-blue">
                      {index + 1}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {post.readingTime} min de leitura
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-lg font-bold leading-snug text-gray-900 group-hover:text-brand-blue">
                    {post.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-gray-600">
                    {post.description}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue">
                    <span>Abrir modelo pronto</span>
                    <ArrowRight
                      className="h-4 w-4 transition group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        )}
      </section>
    </div>
  );
}

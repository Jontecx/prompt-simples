import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { getAllPosts } from "@/lib/posts";
import { SITE_CONFIG, TOPICS } from "@/lib/site-config";
import { HomeExplorer } from "@/components/HomeExplorer";
import { AdSlot } from "@/components/AdSlot";

export default function HomePage() {
  const posts = getAllPosts();

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    description: SITE_CONFIG.description,
    inLanguage: "pt-BR",
  };

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
  };

  const featuredTrails = TOPICS.slice(0, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />

      {/* Hero Editorial Direto */}
      <section className="border-b border-gray-100 bg-gradient-to-b from-slate-50/70 to-white py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-5xl sm:leading-[1.12]">
              Modelos prontos de{" "}
              <span className="text-brand-blue">IA prática</span> para pequena
              empresa vender, cobrar e organizar a rotina.
            </h1>

            <p className="mt-4 text-base leading-relaxed text-gray-600 sm:text-lg">
              Sem teoria longa nem jargão técnico. Escolha a situação que você precisa resolver hoje, copie o modelo pronto no topo da página e adapte para o seu negócio.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-gray-700">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-brand-emerald" aria-hidden="true" />
                Modelo pronto logo no topo
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-brand-emerald" aria-hidden="true" />
                Adaptado à rotina brasileira
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-brand-emerald" aria-hidden="true" />
                Sem cadastro obrigatório
              </span>
            </div>
          </div>

          {/* Trilhas Principais por Situação (com página própria) */}
          <div className="mt-8">
            <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
              Comece pela situação que você quer resolver hoje
            </p>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              {featuredTrails.map((topic) => (
                <Link
                  key={topic.slug}
                  href={`/tema/${topic.slug}`}
                  className="group flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-4 transition hover:border-blue-300 hover:shadow-sm sm:p-5"
                >
                  <div>
                    <span
                      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${topic.badgeClass}`}
                    >
                      {topic.name}
                    </span>
                    <h2 className="mt-2.5 text-base font-bold text-gray-900 group-hover:text-brand-blue">
                      {topic.situationTitle}
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-gray-600">
                      {topic.description}
                    </p>
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand-blue">
                    <span>Abrir trilha</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Conteúdo Principal + Sidebar */}
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-8">
            <div className="mb-6 flex items-baseline justify-between gap-2">
              <h2 className="text-2xl font-bold text-gray-900">
                Modelos e Guias Recentes
              </h2>
              <span className="text-xs font-medium text-gray-500">
                {posts.length} publicações
              </span>
            </div>

            <HomeExplorer posts={posts} />
          </div>

          <aside
            aria-label="Barra lateral da página inicial"
            className="space-y-6 lg:col-span-4"
          >
            <div className="rounded-2xl border border-gray-200 bg-white p-5">
              <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900">
                Todas as Trilhas por Situação
              </h3>
              <ul className="mt-3.5 space-y-2.5">
                {TOPICS.map((topic) => (
                  <li key={topic.slug}>
                    <Link
                      href={`/tema/${topic.slug}`}
                      prefetch={false}
                      className="group block rounded-xl border border-gray-100 bg-gray-50/70 p-3.5 transition hover:border-blue-200 hover:bg-blue-50/40"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-bold text-gray-900 group-hover:text-brand-blue">
                          {topic.situationTitle}
                        </span>
                        <ArrowRight
                          className="h-3.5 w-3.5 shrink-0 text-gray-400 transition group-hover:translate-x-0.5 group-hover:text-brand-blue"
                          aria-hidden="true"
                        />
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-gray-600">
                        {topic.description}
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Autor com credibilidade real */}
            <div className="rounded-2xl border border-gray-200 bg-white p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-50 text-base font-bold text-brand-blue">
                  JA
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">
                    Jonatas Alcântara
                  </p>
                  <p className="text-xs text-gray-500">
                    Editor do Prompt Simples
                  </p>
                </div>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-gray-600">
                Especialista em automação e IA prática para pequenas empresas brasileiras. Cada modelo é revisado para funcionar no WhatsApp e na rotina real sem complicação.
              </p>
              <Link
                href="/sobre"
                prefetch={false}
                className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand-blue hover:underline"
              >
                <span>Conhecer o autor</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <AdSlot position="sidebar" />
          </aside>
        </div>
      </div>
    </>
  );
}

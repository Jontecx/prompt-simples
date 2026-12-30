"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock, RefreshCw, Search, X } from "lucide-react";
import type { PostMeta } from "@/lib/posts";
import { formatDateBR, getTopicBySlug, TOPICS } from "@/lib/site-config";

interface HomeExplorerProps {
  posts: PostMeta[];
}

export function HomeExplorer({ posts }: HomeExplorerProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTopic, setSelectedTopic] = useState<string>("todos");

  useEffect(() => {
    const syncFromUrl = () => {
      const params = new URLSearchParams(window.location.search);
      const tema = params.get("tema");
      if (tema && TOPICS.some((t) => t.slug === tema)) {
        setSelectedTopic(tema);
      } else {
        setSelectedTopic("todos");
      }
    };

    syncFromUrl();
    window.addEventListener("popstate", syncFromUrl);
    return () => window.removeEventListener("popstate", syncFromUrl);
  }, []);

  const handleTopicChange = (slug: string) => {
    setSelectedTopic(slug);
    const url = new URL(window.location.href);
    url.searchParams.delete("categoria");
    if (slug === "todos") {
      url.searchParams.delete("tema");
    } else {
      url.searchParams.set("tema", slug);
    }
    window.history.replaceState({}, "", url.toString());
  };

  const filteredPosts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return posts.filter((post) => {
      const matchesTopic =
        selectedTopic === "todos" || post.topic === selectedTopic;

      if (!matchesTopic) return false;
      if (!query) return true;

      const topicConfig = getTopicBySlug(post.topic);
      const searchable = [
        post.title,
        post.description,
        topicConfig?.name || "",
        topicConfig?.situationTitle || "",
        post.tags.join(" "),
      ]
        .join(" ")
        .toLowerCase();

      return searchable.includes(query);
    });
  }, [posts, searchQuery, selectedTopic]);

  return (
    <section id="artigos" aria-label="Explorar artigos" className="scroll-mt-20">
      {/* Barra de busca + Filtros por tema */}
      <div className="mb-8 space-y-4">
        <div className="relative">
          <label htmlFor="search-articles" className="sr-only">
            Buscar modelos, mensagens ou planilhas
          </label>
          <Search
            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
            aria-hidden="true"
          />
          <input
            id="search-articles"
            name="search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar por cobrança, WhatsApp, fluxo de caixa, planilha..."
            className="min-h-[46px] w-full rounded-xl border border-gray-300 bg-white py-3 pl-11 pr-10 text-base text-gray-900 shadow-sm placeholder:text-gray-400 focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-blue-500/20 sm:text-sm"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Limpar busca"
              className="absolute right-2.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-md text-gray-400 hover:bg-gray-100 hover:text-gray-700"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <div
          role="tablist"
          aria-label="Filtrar artigos por tema"
          className="flex flex-wrap items-center gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedTopic === "todos"}
            onClick={() => handleTopicChange("todos")}
            className={`min-h-[38px] rounded-full px-4 py-1.5 text-xs font-semibold transition ${
              selectedTopic === "todos"
                ? "bg-gray-900 text-white shadow-sm"
                : "border border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:bg-gray-50"
            }`}
          >
            Todos ({posts.length})
          </button>

          {TOPICS.map((topic) => {
            const count = posts.filter((p) => p.topic === topic.slug).length;
            const isSelected = selectedTopic === topic.slug;
            return (
              <button
                key={topic.slug}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleTopicChange(topic.slug)}
                className={`min-h-[38px] rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  isSelected
                    ? "bg-brand-blue text-white shadow-sm"
                    : "border border-gray-200 bg-white text-gray-700 hover:border-blue-200 hover:bg-blue-50/40"
                }`}
              >
                {topic.name} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid de Artigos */}
      {filteredPosts.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-300 bg-gray-50/60 p-8 text-center">
          <p className="text-base font-semibold text-gray-900">
            Nenhum artigo encontrado para essa busca.
          </p>
          <p className="mt-1 text-sm text-gray-600">
            Tente outro termo ou limpe os filtros para ver todos os modelos publicados.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              handleTopicChange("todos");
            }}
            className="mt-4 min-h-[44px] rounded-xl bg-brand-blue px-4 py-2 text-xs font-semibold text-white hover:bg-brand-blueDark"
          >
            Mostrar todos os artigos
          </button>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2">
          {filteredPosts.map((post) => {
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
                      href={`/tema/${topicConfig?.slug || "planilhas"}`}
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

                  <h3 className="mt-3.5 text-lg font-bold leading-snug text-gray-900 transition group-hover:text-brand-blue">
                    <Link
                      href={`/blog/${post.slug}`}
                      prefetch={false}
                      className="block"
                    >
                      {post.title}
                    </Link>
                  </h3>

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
                      Atualizado em{" "}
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
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

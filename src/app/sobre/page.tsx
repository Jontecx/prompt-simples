import fs from "fs";
import path from "path";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { SITE_CONFIG, TOPICS } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Sobre",
  description:
    "Conheça Jonatas Alcântara, criador do Prompt Simples: modelos prontos de IA prática para pequenas empresas brasileiras venderem, cobrarem e organizarem a rotina.",
  alternates: {
    canonical: "/sobre",
  },
};

export default function SobrePage() {
  const authorPhotoExists = fs.existsSync(
    path.join(process.cwd(), "public", "images", "jonatas.jpg")
  );

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <header className="border-b border-gray-200 pb-8">
        <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-brand-blue">
          Sobre o projeto
        </span>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
          Sobre o {SITE_CONFIG.name}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-gray-600 sm:text-lg">
          O {SITE_CONFIG.name} é um guia prático de Inteligência Artificial para
          quem toca uma pequena empresa ou trabalha por conta própria no Brasil
          e precisa de modelos prontos para usar no mesmo dia.
        </p>
      </header>

      {/* Bloco do Autor Real */}
      <section
        aria-label="Quem escreve e mantém o Prompt Simples"
        className="mt-8 rounded-2xl border border-gray-200 bg-slate-50/70 p-6 sm:p-8"
      >
        <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
          {authorPhotoExists ? (
            <img
              src="/images/jonatas.jpg"
              alt="Foto de Jonatas Alcântara, criador do Prompt Simples"
              width={88}
              height={88}
              className="h-20 w-20 shrink-0 rounded-full border border-gray-200 object-cover sm:h-22 sm:w-22"
            />
          ) : (
            <div
              aria-hidden="true"
              className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border border-blue-200 bg-blue-50 text-2xl font-extrabold text-brand-blue"
            >
              JA
            </div>
          )}

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-brand-blue">
              Autor e editor responsável
            </p>
            <h2 className="mt-1 text-2xl font-bold text-gray-900">
              Jonatas Alcântara
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-gray-700 sm:text-base">
              Trabalho com automação e Inteligência Artificial aplicada na
              rotina de pequenas empresas brasileiras — atendimento no WhatsApp,
              cobrança de clientes, organização financeira e criação de conteúdo
              prático. Criei o {SITE_CONFIG.name} para reunir modelos diretos
              que funcionam no dia a dia sem jargão técnico nem promessa vazia.
            </p>
          </div>
        </div>
      </section>

      <div className="mt-10 space-y-10 text-[16px] leading-[1.8] text-gray-700">
        <section>
          <h2 className="text-2xl font-bold text-gray-900">
            Como cada página é montada
          </h2>
          <p className="mt-3">
            Quem chega aqui do Google ou do Facebook geralmente está no meio do
            expediente querendo resolver um problema específico: cobrar um
            cliente atrasado sem climão, responder um orçamento no WhatsApp ou
            organizar o extrato da semana. Por isso, o site segue regras simples:
          </p>
          <ul className="mt-4 space-y-3">
            <li className="flex items-start gap-2.5">
              <CheckCircle2
                className="mt-1 h-4 w-4 shrink-0 text-brand-emerald"
                aria-hidden="true"
              />
              <span>
                <strong>Resposta primeiro, explicação depois:</strong> o modelo
                pronto para copiar fica logo no topo, sem precisar atravessar
                vários parágrafos antes.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2
                className="mt-1 h-4 w-4 shrink-0 text-brand-emerald"
                aria-hidden="true"
              />
              <span>
                <strong>Linguagem real do Brasil:</strong> mensagens pensadas
                para leitura rápida no celular, Pix, boleto e rotina de quem
                atende cliente todo dia.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2
                className="mt-1 h-4 w-4 shrink-0 text-brand-emerald"
                aria-hidden="true"
              />
              <span>
                <strong>Sem números ou casos inventados:</strong> não publico
                depoimentos falsos, porcentagens sem fonte ou promessas de
                ganho automático.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <ShieldCheck
                className="mt-1 h-4 w-4 shrink-0 text-brand-blue"
                aria-hidden="true"
              />
              <span>
                <strong>Privacidade de verdade:</strong> ferramentas interativas
                como o gerador de cobrança rodam apenas no seu navegador, sem
                enviar ou guardar dados de clientes em servidor.
              </span>
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900">
            Trilhas principais do site
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Escolha a situação que você quer destravar agora:
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {TOPICS.map((topic) => (
              <Link
                key={topic.slug}
                href={`/tema/${topic.slug}`}
                className="group flex items-center justify-between rounded-xl border border-gray-200 bg-white p-4 transition hover:border-blue-300 hover:bg-blue-50/30"
              >
                <div>
                  <p className="text-sm font-bold text-gray-900 group-hover:text-brand-blue">
                    {topic.situationTitle}
                  </p>
                  <p className="mt-0.5 text-xs text-gray-600">{topic.name}</p>
                </div>
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-gray-400 transition group-hover:translate-x-0.5 group-hover:text-brand-blue"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-blue-100 bg-blue-50/50 p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900">
            Sugestão de modelo ou correção?
          </h2>
          <p className="mt-2 text-sm text-gray-700">
            Se algum modelo puder ficar mais claro ou se você quiser sugerir uma
            situação do dia a dia da sua empresa, envie uma mensagem direta.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/contato"
              className="inline-flex min-h-[44px] items-center rounded-xl bg-brand-blue px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-blueDark"
            >
              Falar com Jonatas
            </Link>
            <Link
              href="/privacidade"
              className="inline-flex min-h-[44px] items-center rounded-xl border border-gray-300 bg-white px-5 py-2.5 text-sm font-semibold text-gray-800 transition hover:bg-gray-50"
            >
              Política de Privacidade
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}

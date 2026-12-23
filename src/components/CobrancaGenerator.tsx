"use client";

import { useState } from "react";
import { Check, Copy, ExternalLink, ShieldCheck } from "lucide-react";
import {
  buildCobrancaMessage,
  buildWhatsAppShareUrl,
  COBRANCA_TONES,
  type CobrancaTone,
} from "@/lib/cobranca-generator";

export function CobrancaGenerator() {
  const [nome, setNome] = useState("");
  const [valor, setValor] = useState("");
  const [vencimento, setVencimento] = useState("");
  const [tom, setTom] = useState<CobrancaTone>("amigavel");
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  const message = buildCobrancaMessage({ nome, valor, vencimento, tom });
  const whatsappUrl = buildWhatsAppShareUrl(message);
  const selectedToneObj =
    COBRANCA_TONES.find((item) => item.value === tom) || COBRANCA_TONES[0];

  const handleCopy = async () => {
    setCopyError(false);
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(message);
      } else {
        const textArea = document.createElement("textarea");
        textArea.value = message;
        textArea.setAttribute("readonly", "");
        textArea.style.position = "fixed";
        textArea.style.left = "-999999px";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        const ok = document.execCommand("copy");
        document.body.removeChild(textArea);
        if (!ok) {
          throw new Error("Fallback copy failed");
        }
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
      setCopyError(true);
      setTimeout(() => setCopyError(false), 4000);
    }
  };

  return (
    <section
      aria-labelledby="gerador-cobranca-titulo"
      className="my-8 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6"
    >
      <div className="border-b border-gray-100 pb-4">
        <span className="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
          Ferramenta interativa
        </span>
        <h2
          id="gerador-cobranca-titulo"
          className="mt-2 text-xl font-bold tracking-tight text-gray-900 sm:text-2xl"
        >
          Monte sua mensagem de cobrança agora
        </h2>
        <p className="mt-1 text-sm leading-relaxed text-gray-600">
          Preencha os campos abaixo para montar a mensagem na hora, copiar ou abrir direto no WhatsApp.
        </p>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label
            htmlFor="cobranca-nome"
            className="block text-sm font-semibold text-gray-800"
          >
            Nome do cliente
          </label>
          <input
            id="cobranca-nome"
            name="nome"
            type="text"
            autoComplete="off"
            placeholder="Ex.: Maria"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-base text-gray-900 placeholder:text-gray-400 focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          />
        </div>

        <div>
          <label
            htmlFor="cobranca-valor"
            className="block text-sm font-semibold text-gray-800"
          >
            Valor
          </label>
          <input
            id="cobranca-valor"
            name="valor"
            type="text"
            inputMode="decimal"
            autoComplete="off"
            placeholder="Ex.: 350,00"
            value={valor}
            onChange={(e) => setValor(e.target.value)}
            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-base text-gray-900 placeholder:text-gray-400 focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          />
        </div>

        <div>
          <label
            htmlFor="cobranca-vencimento"
            className="block text-sm font-semibold text-gray-800"
          >
            Vencimento
          </label>
          <input
            id="cobranca-vencimento"
            name="vencimento"
            type="text"
            autoComplete="off"
            placeholder="Ex.: dia 10 ou 10/12"
            value={vencimento}
            onChange={(e) => setVencimento(e.target.value)}
            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-base text-gray-900 placeholder:text-gray-400 focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          />
        </div>
      </div>

      <fieldset className="mt-5">
        <legend className="text-sm font-semibold text-gray-800">
          Tom da mensagem
        </legend>
        <div
          role="radiogroup"
          aria-label="Escolha o tom da mensagem"
          className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3"
        >
          {COBRANCA_TONES.map((option) => {
            const isSelected = tom === option.value;
            return (
              <button
                key={option.value}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => setTom(option.value)}
                className={`min-h-[44px] rounded-xl border px-3.5 py-2.5 text-left text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 ${
                  isSelected
                    ? "border-brand-blue bg-blue-50 text-brand-blue"
                    : "border-gray-200 bg-gray-50/70 text-gray-700 hover:border-gray-300 hover:bg-gray-100/70"
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
        <p className="mt-2 text-xs text-gray-600">{selectedToneObj.helper}</p>
      </fieldset>

      {/* Prévia da mensagem em tempo real */}
      <div className="mt-5 rounded-xl border border-blue-200 bg-slate-50 p-4">
        <span className="text-[11px] font-bold uppercase tracking-wider text-gray-600">
          Mensagem pronta ({selectedToneObj.label})
        </span>
        <p
          aria-live="polite"
          className="mt-2 select-text whitespace-pre-wrap break-words text-[16px] leading-relaxed text-gray-900"
        >
          {message}
        </p>
      </div>

      {copyError && (
        <p className="mt-2 text-xs font-medium text-amber-800">
          Não foi possível copiar automaticamente. Selecione o texto da mensagem acima para copiar manualmente.
        </p>
      )}

      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={handleCopy}
          className={`inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
            copied
              ? "bg-brand-emerald text-white"
              : "bg-brand-blue text-white hover:bg-brand-blueDark"
          }`}
        >
          {copied ? (
            <>
              <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Mensagem copiada!</span>
            </>
          ) : (
            <>
              <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Copiar mensagem</span>
            </>
          )}
        </button>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl border border-emerald-600 bg-emerald-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:ring-offset-2"
        >
          <span>Abrir no WhatsApp</span>
          <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
        </a>
      </div>

      <p className="mt-4 flex items-center gap-1.5 text-xs text-gray-500">
        <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
        <span>
          Roda só no seu navegador. Nenhum nome, valor ou data é enviado ou salvo em servidor.
        </span>
      </p>
    </section>
  );
}

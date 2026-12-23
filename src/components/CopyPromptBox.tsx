"use client";

import { useState } from "react";
import { Check, Copy, Sparkles } from "lucide-react";

interface CopyPromptBoxProps {
  prompt: string;
  title?: string;
  variant?: "default" | "featured";
  buttonLabel?: string;
}

export function CopyPromptBox({
  prompt,
  title = "Prompt pronto para usar",
  variant = "default",
  buttonLabel = "Copiar modelo",
}: CopyPromptBoxProps) {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  const handleCopy = async () => {
    setCopyError(false);
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(prompt);
      } else {
        const textArea = document.createElement("textarea");
        textArea.value = prompt;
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

  const isFeatured = variant === "featured";

  return (
    <div
      className={`overflow-hidden rounded-2xl border shadow-sm ${
        isFeatured
          ? "my-6 border-blue-300 bg-blue-50/40"
          : "my-7 border-blue-200 bg-slate-50/80"
      }`}
    >
      <div className="flex flex-col gap-3 border-b border-blue-100 bg-white px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-brand-blue">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="text-xs font-bold uppercase tracking-wider text-gray-900">
            {title}
          </span>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          aria-label={copied ? "Texto copiado" : `${buttonLabel} com 1 clique`}
          className={`inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-150 sm:w-auto ${
            copied
              ? "bg-brand-emerald text-white shadow-sm"
              : "bg-brand-blue text-white hover:bg-brand-blueDark focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          }`}
        >
          {copied ? (
            <>
              <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Copiado!</span>
            </>
          ) : (
            <>
              <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{buttonLabel}</span>
            </>
          )}
        </button>
      </div>

      <div className="p-4 sm:p-5">
        <div className="select-text whitespace-pre-wrap break-words font-sans text-[16px] leading-relaxed text-gray-900">
          {prompt}
        </div>
        <div aria-live="polite" className="sr-only">
          {copied ? "Modelo copiado para a área de transferência." : ""}
        </div>
        {copyError && (
          <p className="mt-3 text-xs font-medium text-amber-800">
            Não foi possível copiar automaticamente neste navegador. Selecione o texto acima para copiar manualmente.
          </p>
        )}
      </div>
    </div>
  );
}

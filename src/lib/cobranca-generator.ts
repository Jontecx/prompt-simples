export type CobrancaTone = "amigavel" | "firme" | "parcelamento";

export interface CobrancaInput {
  nome: string;
  valor: string;
  vencimento: string;
  tom: CobrancaTone;
}

export interface CobrancaToneOption {
  value: CobrancaTone;
  label: string;
  helper: string;
}

export const COBRANCA_TONES: CobrancaToneOption[] = [
  {
    value: "amigavel",
    label: "Amigável",
    helper: "Ideal para lembrar vencimento ou atraso recente sem constranger.",
  },
  {
    value: "firme",
    label: "Firme",
    helper: "Direta e respeitosa quando o prazo já passou há alguns dias.",
  },
  {
    value: "parcelamento",
    label: "Parcelamento",
    helper: "Abre espaço para combinar nova data ou dividir o valor.",
  },
];

function formatValorDisplay(rawValor: string): string {
  const trimmed = rawValor.trim();
  if (!trimmed) return "R$ [valor]";
  if (/^r\$/i.test(trimmed)) return trimmed;
  return `R$ ${trimmed}`;
}

export function buildCobrancaMessage(input: CobrancaInput): string {
  const nome = input.nome.trim() || "[nome]";
  const valor = formatValorDisplay(input.valor);
  const vencimento = input.vencimento.trim() || "[vencimento]";

  switch (input.tom) {
    case "firme":
      return `Olá, ${nome}. Tudo bem? Consta em aberto o pagamento de ${valor}, com vencimento em ${vencimento}. Se já realizou a transferência, por favor envie o comprovante por aqui para darmos baixa. Caso ainda esteja pendente, me avise quando consegue regularizar.`;

    case "parcelamento":
      return `Oi, ${nome}, tudo bem? Sobre o valor de ${valor} que venceu em ${vencimento}, queria ver como podemos resolver da melhor forma para você. Se ficar mais fácil, podemos combinar uma nova data ou parcelar esse valor. Me fala o que funciona melhor que a gente acerta por aqui.`;

    case "amigavel":
    default:
      return `Oi, ${nome}, tudo bem? Passando só para lembrar do valor de ${valor}, que venceu em ${vencimento}. Se já pagou, desconsidere, por favor. Se precisar de um novo prazo ou quiser combinar outra forma, me fala por aqui. Obrigado.`;
  }
}

export function buildWhatsAppShareUrl(message: string): string {
  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}

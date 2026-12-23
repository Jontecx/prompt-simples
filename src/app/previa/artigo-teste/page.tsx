import type { Metadata } from "next";
import { ArticleLayout } from "@/components/ArticleLayout";
import { getNextStepPosts, type Post } from "@/lib/posts";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Prévia de Artigo: Cobrança pelo WhatsApp",
  description:
    "Página de teste interna para validar o novo layout de artigo com modelo no topo, gerador de cobrança, antes e depois, FAQ e próximo passo.",
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function ArtigoTestePreviaPage() {
  const samplePost: Post = {
    slug: "artigo-teste",
    title:
      "Mensagem de cobrança pelo WhatsApp: modelo pronto para copiar e adaptar",
    description:
      "Copie uma mensagem pronta de cobrança pelo WhatsApp, preencha nome, valor e vencimento no gerador abaixo e envie sem constranger o cliente.",
    date: "2026-12-23",
    updatedAt: "2026-12-23",
    category: "Produtividade",
    categorySlug: "produtividade",
    topic: "cobranca",
    kind: "negocio",
    author: {
      name: "Jonatas Alcântara",
      role: "Fundador e Editor do Prompt Simples",
      bio: "Especialista em automação e IA prática para pequenas empresas brasileiras.",
    },
    readingTime: 3,
    wordCount: 380,
    tags: ["cobranca", "whatsapp", "pequenas empresas"],
    featured: false,
    firstPrompt: "",
    firstPromptTitle: "Modelo pronto para copiar",
    promptCount: 1,
    modeloTopo: [
      {
        title: "Modelo pronto para copiar e enviar no WhatsApp",
        text: "Oi, [nome], tudo bem? Passando só para lembrar do valor de R$ [valor], que venceu em [vencimento]. Se já pagou, desconsidere, por favor. Se precisar de um novo prazo ou quiser parcelar, me fala que a gente combina. Obrigado.",
      },
    ],
    generator: { type: "cobranca" },
    antesDepois: {
      antes: "Você ainda não pagou. Preciso do dinheiro hoje.",
      depois:
        "Oi, Maria, tudo bem? O valor de R$ 350 venceu dia 10. Se já pagou, desconsidere. Se precisar parcelar, me fala que combinamos.",
      explicacao:
        "A segunda cobra a mesma coisa, mas dá saída para o cliente responder sem vergonha.",
    },
    passoAPasso: [
      {
        titulo: "Escolha o tom certo",
        descricao:
          "Use o tom amigável para esquecimentos recentes, firme para atrasos mais longos e parcelamento quando o cliente precisar dividir.",
      },
      {
        titulo: "Preencha apenas nome, valor e vencimento",
        descricao:
          "Confira se a data e o valor batem com o combinado antes de abrir o WhatsApp.",
      },
      {
        titulo: "Envie em horário comercial",
        descricao:
          "Prefira mandar entre 9h e 18h junto com a chave Pix ou link do boleto para facilitar o pagamento na hora.",
      },
    ],
    faq: [
      {
        pergunta: "Posso cobrar cliente atrasado pelo WhatsApp?",
        resposta:
          "Pode, desde que a cobrança seja privada, respeitosa e sem ameaça ou exposição do cliente.",
      },
      {
        pergunta: "Qual o melhor horário para enviar mensagem de cobrança?",
        resposta:
          "Horário comercial, de segunda a sexta entre 9h e 18h, quando a pessoa consegue abrir o aplicativo do banco e resolver rápido.",
      },
      {
        pergunta: "O que fazer se o cliente visualizar e não responder?",
        resposta:
          "Aguarde cerca de 48 horas e envie uma mensagem curta perguntando se precisa da chave Pix novamente ou de outra data para acerto.",
      },
    ],
    related: [
      "carreira-e-negocios-atendimento-vendas-whatsapp-pequenas-empresas",
      "carreira-e-negocios-fluxo-de-caixa-pequenas-empresas-ia",
    ],
    nextStep:
      "carreira-e-negocios-atendimento-vendas-whatsapp-pequenas-empresas",
    cta: "nenhum",
    content: `## Quando usar esta página de cobrança

Se você precisa cobrar clientes recorrentes sem desgaste, consulte também todos os guias na [página principal de cobrança pelo WhatsApp](/tema/cobranca).

Para evitar que clientes sumam antes mesmo do pagamento, veja o guia de [atendimento e vendas pelo WhatsApp para pequenas empresas](/blog/carreira-e-negocios-atendimento-vendas-whatsapp-pequenas-empresas) e mantenha os recebimentos sob controle com os [prompts para organizar o fluxo de caixa da pequena empresa](/blog/carreira-e-negocios-fluxo-de-caixa-pequenas-empresas-ia).`,
    headings: [
      {
        id: "quando-usar-esta-pagina-de-cobranca",
        text: "Quando usar esta página de cobrança",
        level: 2,
      },
    ],
  };

  const nextStepPosts = getNextStepPosts(samplePost, 2);

  return (
    <ArticleLayout
      post={samplePost}
      nextStepPosts={nextStepPosts}
      canonicalUrl={`${SITE_CONFIG.url}/previa/artigo-teste`}
      isPreviewPage
    />
  );
}

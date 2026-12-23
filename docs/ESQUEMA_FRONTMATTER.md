# Esquema de Frontmatter — Prompt Simples

Todos os campos novos são **opcionais** para manter compatibilidade total com os artigos antigos em `content/posts/*.mdx`. Quando um campo está ausente ou vazio, o bloco correspondente não é renderizado e a página continua funcionando sem erro.

## Campos suportados

| Campo | Tipo | Obrigatório | Função |
| --- | --- | :---: | --- |
| `title` | `string` | Sim | Título curto do artigo (com a busca principal no começo). |
| `description` | `string` | Sim | Resumo de 2 a 3 linhas exibido logo abaixo do título e nas meta tags SEO/Open Graph. |
| `date` | `string` (`YYYY-MM-DD`) | Sim | Data de publicação original. |
| `updatedAt` | `string` (`YYYY-MM-DD`) | Recomendado | Data da última atualização (exibida no topo e no JSON-LD `dateModified`). |
| `category` | `string` | Compatibilidade | Categoria existente no portal (`Produtividade`, `Carreira e Negócios`, `Criação de Conteúdo`, `Ferramentas de IA`). |
| `topic` | `string` | Recomendado | Tema principal do artigo (`cobranca`, `whatsapp`, `financeiro`, `conteudo`, `planilhas`). Liga o artigo à página `/tema/[topic]`. |
| `kind` | `string` | Opcional | Tipo de artigo (`negocio`, `trabalho`, `ferramenta`). |
| `modeloTopo` | `string[]` ou `Array<{ title?: string; text: string }>` | Recomendado em artigos de modelo | Modelo pronto exibido imediatamente após a introdução curta, com botão de copiar. |
| `generator` | `{ type: "cobranca" }` | Opcional | Ativa gerador interativo client-side abaixo do modelo do topo (atualmente apenas `"cobranca"`). |
| `antesDepois` | `{ antes: string; depois: string; explicacao: string }` | Opcional | Bloco curto comparando mensagem ruim vs. mensagem recomendada e 1 frase explicando a diferença. |
| `passoAPasso` | `Array<string \| { titulo?: string; descricao: string }>` | Opcional | Passo a passo curto exibido sempre **depois** do modelo pronto, nunca antes. |
| `exemploReal` | `string` ou `{ contexto?: string; texto: string }` | Opcional | Exemplo real fornecido por Jonatas. Nunca inventar; se vazio, permanece oculto. |
| `faq` | `Array<{ pergunta: string; resposta: string }>` | Opcional | Até 3 perguntas frequentes exibidas no fim do artigo. Gera JSON-LD `FAQPage` somente com as perguntas visíveis. |
| `related` | `string[]` | Recomendado | Lista manual de slugs de artigos relacionados (escolhidos por curadoria, não por sorteio). Slugs quebrados reprovam nos testes. |
| `nextStep` | `string` | Recomendado | Slug do principal artigo de próximo passo (priorizado como 1º cartão no bloco "Próximo passo"). |
| `cta` | `"nenhum" \| "pack" \| "curso" \| "diagnostico-tecx"` | Opcional | Chamada final conforme o tema. `"nenhum"` ou omitido oculta o bloco. |
| `ogImage` | `string` | Opcional | Caminho ou URL de imagem Open Graph específica do artigo (quando ausente, usa a imagem social gerada automaticamente). |

## Exemplo completo

```yaml
---
title: "Mensagem de cobrança pelo WhatsApp: modelos prontos para copiar"
description: "Modelos prontos de cobrança pelo WhatsApp para copiar, trocar nome, valor e vencimento e enviar sem constranger o cliente."
date: "2026-12-02"
updatedAt: "2026-12-23"
category: "Produtividade"
topic: "cobranca"
kind: "negocio"
modeloTopo:
  - title: "Mensagem pronta para copiar e enviar"
    text: "Oi, [nome], tudo bem? Passando só para lembrar do valor de R$ [valor], que venceu em [vencimento]. Se já pagou, desconsidere, por favor. Se precisar de um novo prazo ou quiser parcelar, me fala que a gente combina. Obrigado."
generator:
  type: "cobranca"
antesDepois:
  antes: "Você ainda não pagou. Preciso do dinheiro hoje."
  depois: "Oi, Maria, tudo bem? O valor de R$ 350 venceu dia 10. Se já pagou, desconsidere. Se precisar parcelar, me fala que combinamos."
  explicacao: "A segunda cobra a mesma coisa, mas dá saída para o cliente responder sem vergonha."
passoAPasso:
  - titulo: "Copie o modelo ou preencha o gerador"
    descricao: "Troque apenas nome, valor e vencimento antes de enviar."
faq:
  - pergunta: "Posso cobrar cliente atrasado pelo WhatsApp?"
    resposta: "Pode, desde que a cobrança seja privada, respeitosa e sem ameaça ou exposição do cliente."
related:
  - "carreira-e-negocios-atendimento-vendas-whatsapp-pequenas-empresas"
  - "carreira-e-negocios-fluxo-de-caixa-pequenas-empresas-ia"
nextStep: "carreira-e-negocios-atendimento-vendas-whatsapp-pequenas-empresas"
cta: "nenhum"
---
```

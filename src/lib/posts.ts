import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { getCategoryByName, getTopicBySlug, slugify } from "./site-config";

const POSTS_DIRECTORY = path.join(process.cwd(), "content", "posts");

export interface PostAuthor {
  name: string;
  role: string;
  bio: string;
}

export interface PostHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface TopModelItem {
  title?: string;
  text: string;
}

export interface BeforeAfterBlock {
  antes: string;
  depois: string;
  explicacao: string;
}

export interface FaqItem {
  pergunta: string;
  resposta: string;
}

export interface StepItem {
  titulo?: string;
  descricao: string;
}

export interface RealExampleBlock {
  contexto?: string;
  texto: string;
}

export interface GeneratorConfig {
  type: "cobranca";
}

export type ArticleCtaType = "nenhum" | "pack" | "curso" | "diagnostico-tecx";

export interface PostMeta {
  slug: string;
  title: string;
  description: string;
  date: string;
  updatedAt: string;
  category: string;
  categorySlug: string;
  topic?: string;
  kind?: string;
  author: PostAuthor;
  readingTime: number;
  wordCount: number;
  tags: string[];
  featured: boolean;
  firstPrompt: string;
  firstPromptTitle: string;
  promptCount: number;
  modeloTopo: TopModelItem[];
  antesDepois?: BeforeAfterBlock;
  passoAPasso: StepItem[];
  exemploReal?: RealExampleBlock;
  faq: FaqItem[];
  related: string[];
  nextStep?: string;
  generator?: GeneratorConfig;
  cta: ArticleCtaType;
  ogImage?: string;
}

export interface Post extends PostMeta {
  content: string;
  headings: PostHeading[];
}

const DEFAULT_AUTHOR: PostAuthor = {
  name: "Jonatas Alcântara",
  role: "Fundador e Editor do Prompt Simples",
  bio: "Especialista em automação, Inteligência Artificial aplicada e engenharia de prompts traduzindo a IA para o dia a dia de profissionais e empresas no Brasil.",
};

function countWords(markdown: string): number {
  const cleaned = markdown
    .replace(/```[\s\S]*?```/g, (match) =>
      match.replace(/```[a-zA-Z]*\n?/g, "").replace(/```/g, "")
    )
    .replace(/[#>*_`~\[\]()|-]/g, " ")
    .trim();
  if (!cleaned) return 0;
  return cleaned.split(/\s+/).filter(Boolean).length;
}

export function extractHeadings(markdown: string): PostHeading[] {
  const lines = markdown.split(/\r?\n/);
  const headings: PostHeading[] = [];
  const usedIds = new Map<string, number>();
  let inCodeBlock = false;

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (line.startsWith("```")) {
      inCodeBlock = !inCodeBlock;
      continue;
    }
    if (inCodeBlock) continue;

    const match = /^(#{2,3})\s+(.+)$/.exec(line);
    if (!match) continue;

    const level = match[1].length as 2 | 3;
    const text = match[2]
      .replace(/\*\*(.*?)\*\*/g, "$1")
      .replace(/`([^`]+)`/g, "$1")
      .trim();

    const baseId = slugify(text);
    const count = usedIds.get(baseId) || 0;
    usedIds.set(baseId, count + 1);
    const id = count === 0 ? baseId : `${baseId}-${count}`;

    headings.push({ id, text, level });
  }

  return headings;
}

interface ExtractedPrompt {
  title: string;
  content: string;
}

export function extractPromptsFromMarkdown(markdown: string): ExtractedPrompt[] {
  const lines = markdown.split(/\r?\n/);
  const prompts: ExtractedPrompt[] = [];

  let i = 0;
  while (i < lines.length) {
    const trimmed = lines[i].trim();
    if (trimmed.startsWith("```")) {
      const info = trimmed.slice(3).trim();
      const lang = info.split(/\s+/)[0].toLowerCase();
      const titleMatch = /title="([^"]+)"/.exec(info);
      const blockLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        blockLines.push(lines[i]);
        i++;
      }
      i++; // skip closing ```

      if (lang === "prompt") {
        const content = blockLines.join("\n").trim();
        if (content) {
          prompts.push({
            title: titleMatch ? titleMatch[1] : "Prompt Prático",
            content,
          });
        }
      }
      continue;
    }
    i++;
  }

  return prompts;
}

function parseModeloTopo(raw: unknown): TopModelItem[] {
  if (!raw) return [];
  if (typeof raw === "string") {
    const text = raw.trim();
    return text ? [{ text }] : [];
  }
  if (Array.isArray(raw)) {
    const items: TopModelItem[] = [];
    for (const entry of raw) {
      if (typeof entry === "string" && entry.trim()) {
        items.push({ text: entry.trim() });
      } else if (entry && typeof entry === "object") {
        const record = entry as Record<string, unknown>;
        const text = String(record.text || record.texto || "").trim();
        const title = record.title || record.titulo;
        if (text) {
          items.push({
            title: title ? String(title).trim() : undefined,
            text,
          });
        }
      }
    }
    return items;
  }
  return [];
}

function parseAntesDepois(raw: unknown): BeforeAfterBlock | undefined {
  if (!raw || typeof raw !== "object") return undefined;
  const record = raw as Record<string, unknown>;
  const antes = String(record.antes || "").trim();
  const depois = String(record.depois || "").trim();
  const explicacao = String(record.explicacao || "").trim();
  if (!antes || !depois) return undefined;
  return { antes, depois, explicacao };
}

function parsePassoAPasso(raw: unknown): StepItem[] {
  if (!Array.isArray(raw)) return [];
  const items: StepItem[] = [];
  for (const entry of raw) {
    if (typeof entry === "string" && entry.trim()) {
      items.push({ descricao: entry.trim() });
    } else if (entry && typeof entry === "object") {
      const record = entry as Record<string, unknown>;
      const descricao = String(record.descricao || record.texto || "").trim();
      const titulo = record.titulo ? String(record.titulo).trim() : undefined;
      if (descricao) {
        items.push({ titulo, descricao });
      }
    }
  }
  return items;
}

function parseExemploReal(raw: unknown): RealExampleBlock | undefined {
  if (!raw) return undefined;
  if (typeof raw === "string") {
    const texto = raw.trim();
    return texto ? { texto } : undefined;
  }
  if (typeof raw === "object") {
    const record = raw as Record<string, unknown>;
    const texto = String(record.texto || "").trim();
    const contexto = record.contexto ? String(record.contexto).trim() : undefined;
    return texto ? { contexto, texto } : undefined;
  }
  return undefined;
}

function parseFaq(raw: unknown): FaqItem[] {
  if (!Array.isArray(raw)) return [];
  const items: FaqItem[] = [];
  for (const entry of raw) {
    if (!entry || typeof entry !== "object") continue;
    const record = entry as Record<string, unknown>;
    const pergunta = String(record.pergunta || "").trim();
    const resposta = String(record.resposta || "").trim();
    if (pergunta && resposta) {
      items.push({ pergunta, resposta });
    }
    if (items.length >= 3) break;
  }
  return items;
}

function parseGenerator(raw: unknown): GeneratorConfig | undefined {
  if (!raw) return undefined;
  const typeValue =
    typeof raw === "string"
      ? raw.trim().toLowerCase()
      : typeof raw === "object"
        ? String((raw as Record<string, unknown>).type || "")
            .trim()
            .toLowerCase()
        : "";

  if (typeValue === "cobranca") {
    return { type: "cobranca" };
  }
  return undefined;
}

function parseCta(raw: unknown): ArticleCtaType {
  const value = String(raw || "nenhum")
    .trim()
    .toLowerCase();
  if (value === "pack" || value === "curso" || value === "diagnostico-tecx") {
    return value;
  }
  return "nenhum";
}

function inferTopicSlug(
  slug: string,
  categorySlug: string,
  tags: string[],
  explicitTopic?: string
): string {
  if (explicitTopic) {
    const normalized = slugify(explicitTopic);
    if (getTopicBySlug(normalized)) return normalized;
  }

  const haystack = `${slug} ${tags.join(" ")}`.toLowerCase();
  if (haystack.includes("cobranca") || haystack.includes("cobran")) {
    return "cobranca";
  }
  if (haystack.includes("whatsapp")) {
    return "whatsapp";
  }
  if (
    haystack.includes("fluxo-de-caixa") ||
    haystack.includes("financeir") ||
    haystack.includes("precificacao")
  ) {
    return "financeiro";
  }
  if (
    categorySlug === "criacao-de-conteudo" ||
    haystack.includes("reels") ||
    haystack.includes("google-meu-negocio") ||
    haystack.includes("redes-sociais")
  ) {
    return "conteudo";
  }
  return "planilhas";
}

function getPostFileNames(): string[] {
  if (!fs.existsSync(POSTS_DIRECTORY)) {
    return [];
  }
  return fs
    .readdirSync(POSTS_DIRECTORY)
    .filter((file) => file.endsWith(".mdx") || file.endsWith(".md"));
}

function parsePostFile(fileName: string): Post {
  const slug = fileName.replace(/\.(mdx|md)$/, "");
  const fullPath = path.join(POSTS_DIRECTORY, fileName);
  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);

  const categoryName = String(data.category || "Produtividade");
  const matchedCategory = getCategoryByName(categoryName);

  const wordCount = countWords(content);
  const readingTime = Math.max(1, Math.ceil(wordCount / 200));
  const headings = extractHeadings(content);
  const extractedPrompts = extractPromptsFromMarkdown(content);
  const firstPromptObj = extractedPrompts[0];

  const modeloTopo = parseModeloTopo(data.modeloTopo);
  const topModelPreview = modeloTopo[0]?.text || "";

  const authorData: PostAuthor = {
    name:
      data.author && typeof data.author === "object" && data.author.name
        ? String(data.author.name)
        : DEFAULT_AUTHOR.name,
    role:
      data.author && typeof data.author === "object" && data.author.role
        ? String(data.author.role)
        : DEFAULT_AUTHOR.role,
    bio:
      data.author && typeof data.author === "object" && data.author.bio
        ? String(data.author.bio)
        : DEFAULT_AUTHOR.bio,
  };

  const tags = Array.isArray(data.tags) ? data.tags.map(String) : [];
  const categorySlug = matchedCategory
    ? matchedCategory.slug
    : slugify(categoryName);
  const topic = inferTopicSlug(
    slug,
    categorySlug,
    tags,
    data.topic ? String(data.topic) : undefined
  );
  const kind = data.kind ? String(data.kind).trim().toLowerCase() : undefined;
  const related = Array.isArray(data.related)
    ? data.related.map((item) => String(item).trim()).filter(Boolean)
    : [];
  const nextStep = data.nextStep ? String(data.nextStep).trim() : undefined;
  const ogImage = data.ogImage ? String(data.ogImage).trim() : undefined;

  return {
    slug,
    title: String(data.title || slug),
    description: String(data.description || ""),
    date: String(data.date || "2026-11-01"),
    updatedAt: String(data.updatedAt || data.date || "2026-11-01"),
    category: matchedCategory ? matchedCategory.name : categoryName,
    categorySlug,
    topic,
    kind,
    author: authorData,
    readingTime,
    wordCount,
    tags,
    featured: Boolean(data.featured),
    firstPrompt: topModelPreview || (firstPromptObj ? firstPromptObj.content : ""),
    firstPromptTitle:
      modeloTopo[0]?.title ||
      (firstPromptObj ? firstPromptObj.title : "Modelo Pronto"),
    promptCount: extractedPrompts.length + modeloTopo.length,
    modeloTopo,
    antesDepois: parseAntesDepois(data.antesDepois),
    passoAPasso: parsePassoAPasso(data.passoAPasso),
    exemploReal: parseExemploReal(data.exemploReal),
    faq: parseFaq(data.faq),
    related,
    nextStep,
    generator: parseGenerator(data.generator),
    cta: parseCta(data.cta),
    ogImage,
    content,
    headings,
  };
}

export function getAllPosts(): PostMeta[] {
  const files = getPostFileNames();
  const posts = files.map((file) => {
    const { content: _content, headings: _headings, ...meta } =
      parsePostFile(file);
    return meta;
  });

  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getAllPostSlugs(): string[] {
  return getPostFileNames().map((file) => file.replace(/\.(mdx|md)$/, ""));
}

export function getPostBySlug(slug: string): Post | null {
  const mdxPath = path.join(POSTS_DIRECTORY, `${slug}.mdx`);
  const mdPath = path.join(POSTS_DIRECTORY, `${slug}.md`);

  if (fs.existsSync(mdxPath)) {
    return parsePostFile(`${slug}.mdx`);
  }
  if (fs.existsSync(mdPath)) {
    return parsePostFile(`${slug}.md`);
  }
  return null;
}

export function getPostsByCategory(categorySlug: string): PostMeta[] {
  return getAllPosts().filter((post) => post.categorySlug === categorySlug);
}

export function getPostsByTopic(topicSlug: string): PostMeta[] {
  const all = getAllPosts();
  const topicConfig = getTopicBySlug(topicSlug);
  const bySlug = new Map(all.map((p) => [p.slug, p]));
  const result: PostMeta[] = [];
  const seen = new Set<string>();

  if (topicConfig) {
    for (const slug of topicConfig.orderedSlugs) {
      const found = bySlug.get(slug);
      if (found && !seen.has(found.slug)) {
        result.push(found);
        seen.add(found.slug);
      }
    }
  }

  for (const post of all) {
    if (post.topic === topicSlug && !seen.has(post.slug)) {
      result.push(post);
      seen.add(post.slug);
    }
  }

  return result;
}

export function getNextStepPosts(post: PostMeta, limit = 2): PostMeta[] {
  const all = getAllPosts().filter((item) => item.slug !== post.slug);
  const bySlug = new Map(all.map((item) => [item.slug, item]));

  const manualSlugs: string[] = [];
  if (post.nextStep) manualSlugs.push(post.nextStep);
  for (const slug of post.related) {
    if (!manualSlugs.includes(slug)) {
      manualSlugs.push(slug);
    }
  }

  const chosen: PostMeta[] = [];
  const seen = new Set<string>();

  for (const slug of manualSlugs) {
    const found = bySlug.get(slug);
    if (found && !seen.has(found.slug)) {
      chosen.push(found);
      seen.add(found.slug);
    }
    if (chosen.length >= limit) return chosen;
  }

  const sameTopic = post.topic
    ? all.filter((item) => item.topic === post.topic && !seen.has(item.slug))
    : [];
  const sameCategory = all.filter(
    (item) => item.categorySlug === post.categorySlug && !seen.has(item.slug)
  );
  const others = all.filter((item) => !seen.has(item.slug));

  for (const candidate of [...sameTopic, ...sameCategory, ...others]) {
    if (!seen.has(candidate.slug)) {
      chosen.push(candidate);
      seen.add(candidate.slug);
    }
    if (chosen.length >= limit) break;
  }

  return chosen;
}

export function getRelatedPosts(
  currentSlug: string,
  categorySlug: string,
  limit = 3
): PostMeta[] {
  const all = getAllPosts().filter((post) => post.slug !== currentSlug);
  const sameCategory = all.filter((post) => post.categorySlug === categorySlug);
  const others = all.filter((post) => post.categorySlug !== categorySlug);
  return [...sameCategory, ...others].slice(0, limit);
}

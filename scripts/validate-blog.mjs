import fs from "fs";
import path from "path";
import assert from "assert";
import matter from "gray-matter";

const ROOT = process.cwd();
const POSTS_DIR = path.join(ROOT, "content", "posts");

let passed = 0;
function test(name, fn) {
  try {
    fn();
    console.log(`PASS: ${name}`);
    passed++;
  } catch (err) {
    console.error(`FAIL: ${name}`);
    console.error(err);
    process.exitCode = 1;
  }
}

const postFiles = fs
  .readdirSync(POSTS_DIR)
  .filter((f) => f.endsWith(".mdx") || f.endsWith(".md"));

const parsedPosts = postFiles.map((file) => {
  const slug = file.replace(/\.(mdx|md)$/, "");
  const raw = fs.readFileSync(path.join(POSTS_DIR, file), "utf8");
  const { data, content } = matter(raw);
  return { file, slug, data, content };
});

const slugSet = new Set(parsedPosts.map((p) => p.slug));

test("Todos os artigos em content/posts possuem título, descrição e slugs únicos", () => {
  assert.ok(parsedPosts.length > 0, "Deve haver pelo menos 1 artigo");
  const titles = new Set();
  for (const post of parsedPosts) {
    assert.ok(post.data.title, `Artigo ${post.file} sem title`);
    assert.ok(post.data.description, `Artigo ${post.file} sem description`);
    const normalizedTitle = String(post.data.title).trim().toLowerCase();
    assert.ok(
      !titles.has(normalizedTitle),
      `Título duplicado encontrado: ${post.data.title}`
    );
    titles.add(normalizedTitle);
  }
});

test("Campos related e nextStep apontam apenas para artigos existentes", () => {
  for (const post of parsedPosts) {
    if (Array.isArray(post.data.related)) {
      for (const relSlug of post.data.related) {
        assert.ok(
          slugSet.has(String(relSlug)),
          `Artigo ${post.slug} referencia related inexistente: ${relSlug}`
        );
      }
    }
    if (post.data.nextStep) {
      assert.ok(
        slugSet.has(String(post.data.nextStep)),
        `Artigo ${post.slug} referencia nextStep inexistente: ${post.data.nextStep}`
      );
    }
  }
});

test("Artigo de cobrança mantém slug original e traz campos estruturados + gerador", () => {
  const cobranca = parsedPosts.find(
    (p) => p.slug === "produtividade-cobranca-amigavel-whatsapp-ia"
  );
  assert.ok(cobranca, "Artigo de cobrança não encontrado");
  assert.ok(
    Array.isArray(cobranca.data.modeloTopo) && cobranca.data.modeloTopo.length > 0,
    "Artigo de cobrança deve ter modeloTopo"
  );
  assert.strictEqual(
    cobranca.data.generator?.type,
    "cobranca",
    "Artigo de cobrança deve ativar generator.type = cobranca"
  );
  assert.ok(cobranca.data.antesDepois?.antes, "antesDepois.antes obrigatório");
  assert.ok(cobranca.data.antesDepois?.depois, "antesDepois.depois obrigatório");
  assert.ok(
    Array.isArray(cobranca.data.faq) &&
      cobranca.data.faq.length > 0 &&
      cobranca.data.faq.length <= 3,
    "FAQ deve ter de 1 a 3 itens"
  );
  assert.ok(
    cobranca.content.includes("/tema/cobranca"),
    "Artigo de cobrança deve linkar para /tema/cobranca"
  );
});

test("Artigos antigos sem campos novos continuam válidos", () => {
  const legacyPosts = parsedPosts.filter((p) => !p.data.modeloTopo);
  assert.ok(legacyPosts.length > 0, "Deve haver artigos antigos para regressão");
  for (const post of legacyPosts) {
    assert.ok(post.data.title && post.data.date);
  }
});

test("Gerador de cobrança não envia dados para rede e cobre 3 tons", () => {
  const genSource = fs.readFileSync(
    path.join(ROOT, "src", "components", "CobrancaGenerator.tsx"),
    "utf8"
  );
  assert.ok(!genSource.includes("fetch("), "Gerador não pode usar fetch");
  assert.ok(
    !genSource.includes("localStorage"),
    "Gerador não deve persistir dados pessoais em localStorage"
  );

  const logicSource = fs.readFileSync(
    path.join(ROOT, "src", "lib", "cobranca-generator.ts"),
    "utf8"
  );
  assert.ok(logicSource.includes('"amigavel"'), "Deve conter tom amigavel");
  assert.ok(logicSource.includes('"firme"'), "Deve conter tom firme");
  assert.ok(
    logicSource.includes('"parcelamento"'),
    "Deve conter tom parcelamento"
  );
  assert.ok(
    logicSource.includes("https://wa.me/?text="),
    "Deve gerar link de compartilhamento do WhatsApp sem número fixo"
  );
});

test("public/ads.txt fictício removido e rota /ads.txt bloqueia pub-0000000000000000", () => {
  assert.ok(
    !fs.existsSync(path.join(ROOT, "public", "ads.txt")),
    "public/ads.txt com ID fictício não deve existir"
  );
  const routeSource = fs.readFileSync(
    path.join(ROOT, "src", "app", "ads.txt", "route.ts"),
    "utf8"
  );
  assert.ok(
    routeSource.includes("pub-0000000000000000"),
    "Rota /ads.txt deve rejeitar explicitamente o placeholder"
  );
});

test("Sitemap não inclui /previa e robots bloqueia /previa/", () => {
  const sitemapSource = fs.readFileSync(
    path.join(ROOT, "src", "app", "sitemap.ts"),
    "utf8"
  );
  assert.ok(
    !sitemapSource.includes("/previa"),
    "sitemap.ts não pode listar páginas de /previa"
  );

  const robotsSource = fs.readFileSync(
    path.join(ROOT, "src", "app", "robots.ts"),
    "utf8"
  );
  assert.ok(
    robotsSource.includes('"/previa/"'),
    "robots.ts deve bloquear /previa/"
  );
});

test("CookieBanner nasce com análise e publicidade desmarcados (opt-in LGPD)", () => {
  const cookieSource = fs.readFileSync(
    path.join(ROOT, "src", "components", "CookieBanner.tsx"),
    "utf8"
  );
  assert.ok(
    cookieSource.includes("const [analytics, setAnalytics] = useState(false);"),
    "analytics deve iniciar como false"
  );
  assert.ok(
    cookieSource.includes("const [advertising, setAdvertising] = useState(false);"),
    "advertising deve iniciar como false"
  );
});

test("Página /sobre traz Jonatas Alcântara como autor real sem texto genérico de equipe", () => {
  const sobreSource = fs.readFileSync(
    path.join(ROOT, "src", "app", "sobre", "page.tsx"),
    "utf8"
  );
  assert.ok(
    sobreSource.includes("Jonatas Alcântara"),
    "Página /sobre deve identificar Jonatas Alcântara"
  );
  assert.ok(
    !sobreSource.toLowerCase().includes("equipe de entusiastas"),
    "Página /sobre não deve falar em equipe de entusiastas"
  );
});

if (!process.exitCode) {
  console.log(`\nOK: ${passed} verificações passaram sem erro.`);
}

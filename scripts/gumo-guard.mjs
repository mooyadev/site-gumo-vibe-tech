#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const errors = [];

function fail(message) {
  errors.push(message);
}

function readJson(relPath) {
  const fullPath = path.join(ROOT, relPath);
  if (!fs.existsSync(fullPath)) {
    fail(`Arquivo obrigatório ausente: ${relPath}`);
    return null;
  }
  try {
    return JSON.parse(fs.readFileSync(fullPath, "utf8"));
  } catch (err) {
    fail(`JSON inválido em ${relPath}: ${err.message}`);
    return null;
  }
}

// 1. Validar gumo.manifest.json
const manifest = readJson("gumo.manifest.json");
if (manifest) {
  const requiredFields = [
    "schemaVersion",
    "id",
    "name",
    "category",
    "visibility",
    "version",
    "status",
    "accentHex",
    "productionUrl",
    "healthUrl",
    "repository",
    "supportEmail",
    "docs",
  ];
  for (const field of requiredFields) {
    if (!manifest[field]) {
      fail(`gumo.manifest.json: campo obrigatório ausente ou vazio: "${field}"`);
    }
  }

  if (manifest.schemaVersion !== "1.0") {
    fail(`gumo.manifest.json: schemaVersion esperado "1.0", recebido "${manifest.schemaVersion}"`);
  }

  if (typeof manifest.supportEmail === "string" && !manifest.supportEmail.endsWith("@gumovibetech.com.br")) {
    fail(`gumo.manifest.json: supportEmail deve usar domínio @gumovibetech.com.br (recebido "${manifest.supportEmail}")`);
  }

  if (typeof manifest.productionUrl === "string" && manifest.productionUrl.includes(".workers.dev")) {
    fail(`gumo.manifest.json: productionUrl não pode apontar para .workers.dev`);
  }

  if (typeof manifest.healthUrl === "string" && manifest.healthUrl.includes(".workers.dev")) {
    fail(`gumo.manifest.json: healthUrl não pode apontar para .workers.dev`);
  }

  if (manifest.docs && typeof manifest.docs === "object") {
    for (const [docKey, docRelPath] of Object.entries(manifest.docs)) {
      const fullDocPath = path.join(ROOT, String(docRelPath));
      if (!fs.existsSync(fullDocPath)) {
        fail(`gumo.manifest.json: docs.${docKey} aponta para arquivo inexistente: ${docRelPath}`);
      }
    }
  }
}

// 2. Validar gumo.manifest.json vs package.json (se existir)
const pkgPath = path.join(ROOT, "package.json");
if (fs.existsSync(pkgPath)) {
  const pkg = readJson("package.json");
  if (pkg && manifest && pkg.version !== manifest.version) {
    fail(
      `Divergência de versão: gumo.manifest.json (${manifest.version}) != package.json (${pkg.version})`
    );
  }
}

// 3. Validar sincronização de versão com src/worker.js (se existir)
const workerPath = path.join(ROOT, "src/worker.js");
if (fs.existsSync(workerPath) && manifest) {
  const workerSrc = fs.readFileSync(workerPath, "utf8");
  const versionMatch = workerSrc.match(/version:\s*["']([^"']+)["']/);
  if (!versionMatch) {
    fail("src/worker.js: não foi possível localizar a versão retornada por /api/health");
  } else if (versionMatch[1] !== manifest.version) {
    fail(
      `Divergência de versão: gumo.manifest.json (${manifest.version}) != src/worker.js (${versionMatch[1]})`
    );
  }
}

// 4. Varrer arquivos do repositório para regras de bloqueio
const IGNORE_DIRS = new Set([".git", "node_modules", ".wrangler", "dist", "build"]);
const TEXT_EXTENSIONS = new Set([
  ".html",
  ".htm",
  ".js",
  ".mjs",
  ".cjs",
  ".ts",
  ".tsx",
  ".jsx",
  ".css",
  ".json",
  ".jsonc",
  ".toml",
  ".yml",
  ".yaml",
  ".sql",
  ".md",
  ".txt",
]);

function walk(dir, results = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (IGNORE_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full, results);
    } else if (entry.isFile()) {
      const ext = path.extname(entry.name).toLowerCase();
      if (TEXT_EXTENSIONS.has(ext) || entry.name.startsWith(".")) {
        results.push(path.relative(ROOT, full).replace(/\\/g, "/"));
      }
    }
  }
  return results;
}

const isTestOrDocOrGuard = (rel) =>
  rel.startsWith("tests/") ||
  rel.startsWith("docs/") ||
  rel === "AGENTS.md" ||
  rel === "scripts/gumo-guard.mjs" ||
  rel === ".github/workflows/gumo-guard.yml" ||
  /\.(test|spec)\.[cm]?[jt]sx?$/.test(rel);

const allFiles = walk(ROOT);

for (const rel of allFiles) {
  if (isTestOrDocOrGuard(rel)) continue;

  const content = fs.readFileSync(path.join(ROOT, rel), "utf8");
  const lines = content.split(/\r?\n/);

  lines.forEach((line, idx) => {
    const lineNo = idx + 1;

    // Bloquear PRAGMA
    if (/\bPRAGMA\s+/i.test(line)) {
      fail(`${rel}:${lineNo}: instrução bloqueada "PRAGMA " detectada`);
    }

    // Bloquear .workers.dev fora de comentários legacy-fallback
    if (/\.workers\.dev\b/i.test(line) && !/legacy-fallback/i.test(line)) {
      fail(
        `${rel}:${lineNo}: referência hardcoded a ".workers.dev" bloqueada (use domínio oficial ou marque comentário legacy-fallback)`
      );
    }

    // Bloquear dangerouslySetInnerHTML
    if (line.includes("dangerouslySetInnerHTML")) {
      fail(`${rel}:${lineNo}: uso proibido de "dangerouslySetInnerHTML"`);
    }
  });
}

// 5. Regras específicas do site público (HTMLs públicos e src/)
const publicHtmlFiles = ["index.html", "privacidade.html", "termos.html"].filter((f) =>
  fs.existsSync(path.join(ROOT, f))
);
const publicSiteFiles = [...publicHtmlFiles, "src/worker.js"].filter((f) =>
  fs.existsSync(path.join(ROOT, f))
);

for (const rel of publicSiteFiles) {
  const content = fs.readFileSync(path.join(ROOT, rel), "utf8");

  if (/gumovibetech@gmail\.com/i.test(content)) {
    fail(`${rel}: e-mail legado "gumovibetech@gmail.com" encontrado; use e-mail @gumovibetech.com.br`);
  }

  if (/n[úu]cleo/i.test(content)) {
    fail(`${rel}: referência indevida a sistema interno encontrada no site público`);
  }
}

// 6. Verificar integridade dos 4 paths oficiais do símbolo 04A nas páginas HTML públicas
const required04APaths = [
  "M 0 45.50 A 45.50 45.50 0 0 1 45.50 0 L 45.50 18.50 A 27.00 27.00 0 0 0 18.50 45.50 Z",
  "M 100 0 A 45.50 45.50 0 0 1 54.50 45.50 L 54.50 27.00 A 27.00 27.00 0 0 0 81.50 0 Z",
  "M 0 54.50 A 45.50 45.50 0 0 1 45.50 100 L 27.00 100 A 27.00 27.00 0 0 0 0 73.00 Z",
  "M 81.50 54.50 L 100 54.50 L 100 100 L 54.50 100 L 54.50 81.50 L 81.50 81.50 Z",
];
for (const rel of publicHtmlFiles) {
  const html = fs.readFileSync(path.join(ROOT, rel), "utf8");
  for (const [i, d] of required04APaths.entries()) {
    if (!html.includes(d)) {
      fail(`${rel}: path ${i + 1} do símbolo oficial 04A não encontrado exatamente`);
    }
  }
}

if (errors.length > 0) {
  console.error("❌ Gumô Guard falhou com os seguintes erros:");
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log("✅ Gumô Guard aprovado: manifesto, versões, domínios, segurança e símbolo 04A validados.");

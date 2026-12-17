import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
const privacidadeHtml = fs.readFileSync(path.join(ROOT, "privacidade.html"), "utf8");
const termosHtml = fs.readFileSync(path.join(ROOT, "termos.html"), "utf8");
const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, "gumo.manifest.json"), "utf8"));
const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));

const PATHS_04A = [
  "M 0 45.50 A 45.50 45.50 0 0 1 45.50 0 L 45.50 18.50 A 27.00 27.00 0 0 0 18.50 45.50 Z",
  "M 100 0 A 45.50 45.50 0 0 1 54.50 45.50 L 54.50 27.00 A 27.00 27.00 0 0 0 81.50 0 Z",
  "M 0 54.50 A 45.50 45.50 0 0 1 45.50 100 L 27.00 100 A 27.00 27.00 0 0 0 0 73.00 Z",
  "M 81.50 54.50 L 100 54.50 L 100 100 L 54.50 100 L 54.50 81.50 L 81.50 81.50 Z",
];

describe("Site institucional Gumô Vibe Tech (index.html)", () => {
  it("preserva os 4 paths exatos do símbolo oficial 04A", () => {
    for (const d of PATHS_04A) {
      assert.ok(html.includes(d), `Path 04A ausente: ${d}`);
    }
  });

  it("usa domínios e e-mail oficiais sem .workers.dev ou gmail", () => {
    assert.ok(html.includes("https://gumovibetech.com.br"));
    assert.ok(html.includes("https://flow.gumovibetech.com.br"));
    assert.ok(html.includes("contato@gumovibetech.com.br"));
    assert.doesNotMatch(html, /gumovibetech@gmail\.com/i);
    assert.doesNotMatch(html, /\.workers\.dev/i);
  });

  it("reflete nomenclatura atual sem exibir texto técnico GumoIaMark", () => {
    assert.ok(html.includes("Gumô Bid"));
    assert.ok(html.includes("Automação e IA para Licitações"));
    assert.ok(html.includes("Gumô IA"));
    assert.ok(html.includes("Gumô IA integrada"));
    assert.doesNotMatch(html, /Gum[ôo]\s+Lances/i);
    assert.doesNotMatch(html, /C[óo]rtex/i);
    assert.doesNotMatch(html, /N[úu]cleo/i);

    // Garante que GumoIaMark não apareça como texto visível nem em strings do switcher
    assert.doesNotMatch(html, />[^<]*GumoIaMark[^<]*</);
    assert.doesNotMatch(html, /["']GumoIaMark["']\s*,/);
  });

  it("exibe links clicáveis no rodapé para /privacidade e /termos", () => {
    assert.match(html, /<a\s+href="\/privacidade">Política de Privacidade<\/a>/);
    assert.match(html, /<a\s+href="\/termos">Termos de Uso<\/a>/);
  });

  it("não usa dangerouslySetInnerHTML nem PRAGMA", () => {
    assert.ok(!html.includes("dangerouslySetInnerHTML"));
    assert.doesNotMatch(html, /\bPRAGMA\s+/i);
  });

  it("mantém gumo.manifest.json e package.json sincronizados em 2.8.1", () => {
    assert.equal(manifest.version, "2.8.1");
    assert.equal(pkg.version, manifest.version);
    assert.equal(manifest.id, "site-gumo-vibe-tech");
    assert.equal(manifest.productionUrl, "https://gumovibetech.com.br");
    assert.equal(manifest.healthUrl, "https://gumovibetech.com.br/api/health");
    assert.equal(manifest.supportEmail, "contato@gumovibetech.com.br");
  });
});

describe("Páginas legais públicas (/privacidade e /termos)", () => {
  it("privacidade.html cobre LGPD, Google OAuth 2.0, Cloudflare/HTTPS, suporte@gumovibetech.com.br e 04A", () => {
    assert.ok(privacidadeHtml.includes("<title>Política de Privacidade — Gumô Vibe Tech</title>"));
    assert.ok(privacidadeHtml.includes("https://gumovibetech.com.br/privacidade"));
    assert.ok(privacidadeHtml.includes("suporte@gumovibetech.com.br"));
    assert.ok(privacidadeHtml.includes("Cuiabá-MT"));
    assert.ok(privacidadeHtml.includes("Google OAuth 2.0"));
    assert.ok(privacidadeHtml.includes("LGPD"));
    assert.ok(privacidadeHtml.includes("Cloudflare"));
    assert.ok(privacidadeHtml.includes("HTTPS"));
    assert.match(privacidadeHtml, /não vende/i);
    assert.match(privacidadeHtml, /publicit/i);
    assert.doesNotMatch(privacidadeHtml, /dangerouslySetInnerHTML|gumovibetech@gmail\.com|\.workers\.dev|n[úu]cleo/i);
    for (const d of PATHS_04A) {
      assert.ok(privacidadeHtml.includes(d), `Path 04A ausente em privacidade.html: ${d}`);
    }
  });

  it("termos.html cobre uso SaaS, responsabilidades, disponibilidade, foro de Cuiabá-MT e 04A", () => {
    assert.ok(termosHtml.includes("<title>Termos de Uso — Gumô Vibe Tech</title>"));
    assert.ok(termosHtml.includes("https://gumovibetech.com.br/termos"));
    assert.ok(termosHtml.includes("suporte@gumovibetech.com.br"));
    assert.ok(termosHtml.includes("Cuiabá-MT"));
    assert.ok(termosHtml.includes('href="/privacidade"'));
    assert.match(termosHtml, /SaaS/);
    assert.match(termosHtml, /disponibilidade/i);
    assert.doesNotMatch(termosHtml, /dangerouslySetInnerHTML|gumovibetech@gmail\.com|\.workers\.dev|n[úu]cleo/i);
    for (const d of PATHS_04A) {
      assert.ok(termosHtml.includes(d), `Path 04A ausente em termos.html: ${d}`);
    }
  });
});

# Arquitetura — Site Institucional Gumô Vibe Tech

Este documento descreve a arquitetura real do repositório **`mooyadev/site-gumo-vibe-tech`**, responsável pelo site público oficial em **`https://gumovibetech.com.br`**.

---

## 1. Visão Geral

O projeto utiliza a arquitetura **Cloudflare Workers + Static Assets**:

- **Front-end estático na borda:** `index.html` é uma página autocontida (HTML5 + CSS3 + JavaScript vanilla em arquivo único, sem etapa de build ou bundler) servida diretamente pela rede global da Cloudflare (`assets.directory: "."`).
- **API de saúde no Worker:** `src/worker.js` implementa `GET /api/health` (e `HEAD`/`OPTIONS`), retornando status operacional, identificador do produto, versão sincronizada, domínio oficial e timestamp ISO em tempo real.
- **Isolamento de arquivos internos:** `.assetsignore` impede que arquivos de governança, documentação, scripts, testes e código-fonte do Worker sejam publicados como arquivos estáticos acessíveis publicamente.

```text
Requisição HTTPS (gumovibetech.com.br)
        │
        ├── Corresponde a arquivo estático (/, /index.html, /assets/...)
        │        └─► Cloudflare Static Assets (zero invocação de Worker)
        │
        └── Não corresponde a arquivo estático (ex.: /api/health)
                 └─► Cloudflare Worker (src/worker.js)
                          ├── GET|HEAD /api/health ─► 200 OK JSON (status, version, timestamp)
                          ├── OPTIONS /api/health  ─► 204 No Content (CORS)
                          └── Outras rotas         ─► 404 Not Found
```

---

## 2. Estrutura Real do Repositório

| Caminho | Responsabilidade |
| --- | --- |
| `index.html` | Site institucional completo (Brand Kit v2.7, símbolo 04A, `GumoIaMark`, canvas cinético 60fps, processo interativo 01–04, Bento Grid da Família Gumô, CTA em 3 atos, rodapé com links legais e modal de contato) |
| `privacidade.html` | Página pública `/privacidade` — Política de Privacidade (LGPD + Google OAuth 2.0) |
| `termos.html` | Página pública `/termos` — Termos de Uso dos softwares SaaS e serviços digitais (foro Cuiabá-MT) |
| `src/worker.js` | Cloudflare Worker mínimo para o endpoint `GET /api/health` |
| `wrangler.jsonc` | Configuração do Worker `gumo-vibe-tech` (`main`, `assets.directory`, `observability`, `compatibility_date`) |
| `.assetsignore` | Lista de exclusões que bloqueia publicação estática de `src/`, `docs/`, `scripts/`, `tests/`, `.github/`, `gumo.manifest.json`, `AGENTS.md`, `package.json`, etc. |
| `gumo.manifest.json` | Manifesto oficial de governança do produto (schema `1.0`, versão `2.8.1`) |
| `AGENTS.md` | Regras permanentes de arquitetura, identidade visual v2.7, 04A, segurança e Git |
| `docs/` | Documentação viva (`ARCHITECTURE.md`, `CHANGELOG.md`, `DECISIONS.md`) |
| `package.json` | Metadados de versão (`2.8.1`) e scripts `guard` e `test` usando Node.js nativo (zero dependências externas) |
| `scripts/gumo-guard.mjs` | Validador de governança (manifesto vs `package.json` vs Worker, bloqueio de `PRAGMA `, `.workers.dev`, `dangerouslySetInnerHTML`, e-mails fora do padrão e integridade dos 4 paths 04A) |
| `tests/` | Testes automatizados nativos (`node --test`) cobrindo `src/worker.js` e `index.html` |
| `.github/workflows/gumo-guard.yml` | Pipeline CI executada em `pull_request` e `push` para `main` |
| `assets/logos/`, `prints/`, `app.js` | Ativos de mídia e script legado mantidos no histórico do repositório (não carregados diretamente pelo `index.html` v2.7 autocontido) |

---

## 3. Arquitetura do Front-end (`index.html`)

1. **Navegação flutuante (`nav-pill`):** barra fixa translúcida com logotipo SVG completo (símbolo 04A + wordmark "Gumô Vibe Tech"), links de âncora (`#processo`, `#ecossistema`, `#contato`) com scrollspy via `IntersectionObserver` e CTA de abertura do modal.
2. **Hero Cinético (`#topo`):**
   - Campo de partículas em `<canvas>` 60fps (`createKineticField`) com transição suave de cor RGB, pausa automática fora da viewport (`IntersectionObserver`) e suporte integral a `prefers-reduced-motion`.
   - **Family Switcher:** alterna dinamicamente a paleta de acento (`--accent`), o campo cinético, o logotipo e o palco modular 04A entre:
     - **Gumô Vibe Tech** (`#7C3AED`)
     - **Gumô Flow** (`#2563EB`) — com destaque de **Gumô IA integrada**
     - **Gumô Bid** (`#10B981`) — Automação e IA para Licitações
     - **Gumô IA** (`#06B6D4`) — Inteligência Artificial & Agentes (`GumoIaMark`)
     - **Gumô Radar** (`#D97706`) — Oportunidades & Editais
   - **Palco 04A:** animação de montagem das 4 peças exatas do símbolo 04A com replay por clique ou teclado (`Enter`/`Space`).
3. **Processo Interativo 01–04 (`#processo`):** faixa em contraste claro (`#F7F8FC`) com navegação WAI-ARIA por teclado e ilustrações SVG renderizadas com `DOMParser` (sem `innerHTML` bruto ou `dangerouslySetInnerHTML`).
4. **Bento Grid da Família Gumô (`#ecossistema`):** grade responsiva 2×2 (`span 6`) com spotlight reativo ao ponteiro (`--mx`, `--my`):
   - **Gumô Flow** (link direto para `https://flow.gumovibetech.com.br`, selo `GumoIaMark` destacando **Gumô IA integrada**)
   - **Gumô Bid** (Automação e IA para Licitações)
   - **Gumô IA** (consolidação de IA e Agentes sob `GumoIaMark`)
   - **Gumô Radar** (captura contínua de editais e alertas antecipados)
5. **CTA Cinematográfico (`#contato`) e Modal Acessível (`#contactModal`):** coreografia em 3 atos da assinatura Gumô Vibe Tech, seletor de escopo rápido e formulário com validação inline direcionando para WhatsApp comercial e fallback para `contato@gumovibetech.com.br`.

---

## 4. Endpoint de Observabilidade (`GET /api/health`)

Implementado em `src/worker.js`:

- **URL de produção:** `https://gumovibetech.com.br/api/health`
- **Resposta HTTP `200 OK`** (`Content-Type: application/json; charset=utf-8`, `Cache-Control: no-store`):
  ```json
  {
    "status": "ok",
    "product": "site-gumo-vibe-tech",
    "version": "2.8.0",
    "domain": "gumovibetech.com.br",
    "timestamp": "2026-12-17T11:30:00.000Z"
  }
  ```

---

## 5. Governança e Qualidade Contínua

- Toda alteração passa pelo script `scripts/gumo-guard.mjs` e pela suíte `tests/*.test.mjs` via `.github/workflows/gumo-guard.yml`.
- Nenhuma dependência npm externa é necessária para validação ou testes, mantendo o ciclo de CI rápido, determinístico e auditável.

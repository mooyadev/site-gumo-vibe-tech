# Decisões Arquiteturais (ADRs) — Site Institucional Gumô Vibe Tech

Registro das principais decisões técnicas e de produto tomadas neste repositório.

---

## ADR-001 — Front-end institucional autocontido em `index.html` (zero bundler)

- **Status:** Aceita (vigente desde v2.7.0)
- **Contexto:** O site institucional precisa abrir instantaneamente em redes móveis 4G, sem overhead de framework SPA nem pipeline complexo de build.
- **Decisão:** Manter o site público em um único `index.html` com CSS3 nativo, SVGs inline (preservando os 4 paths exatos do símbolo 04A) e JavaScript vanilla modularizado em IIFE.
- **Consequências:**
  - Tempo de carregamento mínimo diretamente da borda da Cloudflare.
  - Zero dependência de empacotadores para publicar o site.
  - Arquivos legados (`app.js`, `prints/`) permanecem sem impacto no bundle entregue ao navegador.

---

## ADR-002 — Endpoint `GET /api/health` via Worker enxuto (`src/worker.js`) com Static Assets na frente

- **Status:** Aceita (v2.8.0)
- **Contexto:** A governança da Gumô exige que todo serviço em produção exponha `GET /api/health` retornando HTTP 200 JSON com `timestamp` ISO dinâmico, preservando `wrangler.jsonc` sem alterar bindings nem `keep_vars`.
- **Decisão:** Adicionar `"main": "src/worker.js"` ao `wrangler.jsonc` mantendo intactos `name`, `compatibility_date`, `observability` e `assets.directory: "."` (sem adicionar nem alterar bindings). Pelo comportamento padrão de roteamento do Cloudflare Workers Static Assets, todos os arquivos estáticos continuam sendo servidos antes do Worker, enquanto `/api/health` cai automaticamente no handler `fetch` de `src/worker.js`.
- **Consequências:**
  - Custo zero de invocação de Worker para visitas normais ao site.
  - Resposta JSON real com timestamp dinâmico em `https://gumovibetech.com.br/api/health`.
  - Proteção de `src/`, `docs/`, `scripts/`, `tests/` e arquivos de governança garantida via `.assetsignore`.

---

## ADR-003 — Consolidação da marca pública: Gumô Bid, Gumô IA (`GumoIaMark`) e Gumô Flow com Gumô IA integrada

- **Status:** Aceita (v2.8.0)
- **Contexto:** A família de produtos evoluiu para uma comunicação mais clara para PMEs: o produto de licitações passou a se chamar **Gumô Bid**, os recursos de IA e agentes foram consolidados sob **Gumô IA**, e o **Gumô Flow** passou a contar com **Gumô IA integrada**. Ferramentas estritamente internas não devem aparecer no site público.
- **Decisão:**
  - Renomear toda menção pública de "Gumô Lances" para **Gumô Bid** (*Automação e IA para Licitações*).
  - Consolidar IA e agentes sob **Gumô IA** com a marca `GumoIaMark` (sem listar Córtex ou add-ons de IA como produtos separados).
  - Destacar explicitamente no card e no switcher que o **Gumô Flow** possui **Gumô IA integrada**, com acesso direto via `https://flow.gumovibetech.com.br`.
  - Organizar o Bento Grid em 4 cards simétricos (`span 6` em 2×2): Gumô Flow, Gumô Bid, Gumô IA e Gumô Radar.
- **Consequências:**
  - Narrativa comercial mais direta, sem fragmentação de marcas de IA.
  - Preservação integral da paleta v2.7 e dos 4 paths exatos do símbolo 04A.

---

## ADR-004 — Padronização de domínios, e-mails e governança automatizada (`gumo-guard`)

- **Status:** Aceita (v2.8.0)
- **Contexto:** Era necessário eliminar e-mails gratuitos (`gumovibetech@gmail.com`) e garantir que URLs `*.workers.dev`, instruções `PRAGMA `, `dangerouslySetInnerHTML` ou divergências de versão nunca cheguem à `main`.
- **Decisão:**
  - Adotar `https://gumovibetech.com.br`, `https://flow.gumovibetech.com.br` e `contato@gumovibetech.com.br` como referências oficiais.
  - Introduzir `gumo.manifest.json`, `package.json` (`2.8.0`), `scripts/gumo-guard.mjs`, testes nativos (`node --test`) e o workflow `.github/workflows/gumo-guard.yml` em `pull_request` e `push` para `main`.
- **Consequências:**
  - Validação automática em todo PR sem dependências externas.
  - Política de revisão humana obrigatória (zero auto-merge) reforçada em `AGENTS.md`.

---

## ADR-005 — Renderização segura de SVG dinâmico sem `innerHTML` / `dangerouslySetInnerHTML`

- **Status:** Aceita (v2.8.0)
- **Contexto:** A política de segurança proíbe `dangerouslySetInnerHTML` e recomenda evitar sinks de HTML bruto no DOM.
- **Decisão:** Substituir `pvStage.innerHTML = s.svg` na etapa interativa 01–04 por parsing seguro via `DOMParser` (`image/svg+xml`) com `replaceChildren()`.
- **Consequências:**
  - Elimina atribuições diretas de `innerHTML` em todo o repositório mantendo a mesma experiência visual e animações SVG.

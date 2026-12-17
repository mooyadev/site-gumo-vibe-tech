# AGENTS.md — Regras Permanentes da Gumô Vibe Tech

Este arquivo define as diretrizes permanentes e inegociáveis para qualquer pessoa ou agente de IA que trabalhe no repositório **`mooyadev/site-gumo-vibe-tech`** (e nos padrões compartilhados da família **Gumô Vibe Tech**).

---

## 1. Arquitetura Híbrida Gumô Vibe Tech

- A Gumô Vibe Tech opera em **arquitetura híbrida**:
  - **Borda / Nuvem (Cloudflare Workers + Static Assets):** sites institucionais, aplicativos web, APIs leves e integrações com latência mínima global, sem servidores tradicionais.
  - **Local-First / Desktop (quando aplicável ao produto):** operação resiliente no equipamento do cliente para rotinas sensíveis ou de alta criticidade.
- Neste repositório (`site-gumo-vibe-tech`):
  - O site público é entregue em **`index.html` autocontido** (zero bundler, carregamento imediato) servido via Cloudflare Static Assets (`assets.directory: "."`).
  - O Worker enxuto **`src/worker.js`** atende exclusivamente rotas de API (como `GET /api/health`), deixando 100% dos arquivos estáticos na borda sem custo de invocação de Worker.
  - Arquivos de governança, código-fonte do Worker, testes e documentação **devem permanecer listados em `.assetsignore`** para não serem expostos como assets públicos.

---

## 2. Identidade Visual — Paleta Oficial v2.7

Preserve rigorosamente os tokens oficiais da paleta **v2.7** (Dark H2 + contraste editorial claro):

| Token | Hex | Uso |
| --- | --- | --- |
| `--noite` | `#09090F` | Fundo principal escuro (Hero, Bento Grid, CTA) |
| `--noite-card` | `#12131F` | Superfície de cards e modais escuros |
| `--noite-elev` / superfície | `#171828` / `#232436` | Superfícies elevadas e detalhes sutis |
| `--noite-texto` | `#FFFFFF` | Títulos e texto principal sobre fundo escuro |
| `--noite-muted` | `#9CA3AF` | Textos secundários e descrições sobre escuro |
| `--claro` | `#F7F8FC` | Fundo da faixa editorial clara (Processo 01–04) |
| `--claro-card` | `#FFFFFF` | Cards sobre fundo claro |
| `--tinta` / `--tinta-muted` | `#09090F` / `#52526B` | Textos sobre fundo claro |
| `--violeta` | `#7C3AED` (`#C4B5FD` light) | **Gumô Vibe Tech** (Estúdio Mãe) |
| `--azul-flow` | `#2563EB` (`#93C5FD` light) | **Gumô Flow** (Vendas & Estoque com Gumô IA integrada) |
| `--esmeralda` | `#10B981` (`#6EE7B7` light) | **Gumô Bid** (Automação e IA para Licitações) |
| `--ciano` | `#06B6D4` (`#67E8F9` light) | **Gumô IA** (Inteligência Artificial & Agentes) |
| `--ambar` | `#D97706` (`#FCD34D` light) | **Gumô Radar** (Oportunidades & Editais) |
| `--fucsia` | `#DB2777` | Token reservado da paleta v2.7 |

- **Tipografia oficial:** `Plus Jakarta Sans` (display/UI) e `JetBrains Mono` (códigos, hex, badges e métricas tabulares).

---

## 3. Símbolo Oficial 04A — 4 Paths Exatos (Intocáveis)

O símbolo modular **04A** (`viewBox="0 0 100 100"`) possui **exatamente 4 `<path>`**. Nunca simplifique, arredonde, substitua ou altere sua geometria:

1. **Quadrante superior esquerdo (`#FFFFFF`):**
   ```text
   M 0 45.50 A 45.50 45.50 0 0 1 45.50 0 L 45.50 18.50 A 27.00 27.00 0 0 0 18.50 45.50 Z
   ```
2. **Quadrante superior direito (`#FFFFFF`):**
   ```text
   M 100 0 A 45.50 45.50 0 0 1 54.50 45.50 L 54.50 27.00 A 27.00 27.00 0 0 0 81.50 0 Z
   ```
3. **Quadrante inferior esquerdo (`#FFFFFF`):**
   ```text
   M 0 54.50 A 45.50 45.50 0 0 1 45.50 100 L 27.00 100 A 27.00 27.00 0 0 0 0 73.00 Z
   ```
4. **Peça "L" inferior direita (cor de acento dinâmica do produto, padrão `#7C3AED`):**
   ```text
   M 81.50 54.50 L 100 54.50 L 100 100 L 54.50 100 L 54.50 81.50 L 81.50 81.50 Z
   ```

*(Valores numéricos equivalentes sem zeros à direita, como `45.5` / `18.5` / `27`, preservam a mesma geometria exata em SVGs compactos e favicon, mas a forma e os 4 paths permanecem inalterados.)*

---

## 4. `GumoIaMark` e Posicionamento de Produtos Públicos

- **`GumoIaMark`:** assinatura visual oficial para todos os recursos de inteligência artificial e agentes da Gumô Vibe Tech (baseada no símbolo 04A com acento Ciano `#06B6D4` e selo de IA).
- **Consolidação sob Gumô IA:** todas as capacidades de IA, leitura inteligente e agentes devem ser apresentadas sob **Gumô IA** — nunca fragmentar ou listar submódulos internos como produtos independentes no site público.
- **Nomenclatura oficial pública:**
  - **Gumô Vibe Tech** — Estúdio de MVPs & Software sob medida para PMEs (`https://gumovibetech.com.br`).
  - **Gumô Flow** — Vendas, catálogo e estoque com **Gumô IA integrada** (`https://flow.gumovibetech.com.br`).
  - **Gumô Bid** — Automação e IA para Licitações (substitui o nome antigo "Gumô Lances").
  - **Gumô IA** — Inteligência Artificial e Agentes integrados ao ecossistema Gumô.
  - **Gumô Radar** — Oportunidades e monitoramento de editais.
- **Confidencialidade estrita:** ferramentas e sistemas estritamente internos da operação Gumô **NUNCA** podem ser mencionados, descritos ou linkados em páginas, textos ou metadados públicos.

---

## 5. Domínios e E-mails Oficiais

- **Domínios oficiais:** use exclusivamente `*.gumovibetech.com.br` (ex.: `https://gumovibetech.com.br`, `https://flow.gumovibetech.com.br`).
- **Bloqueio de `.workers.dev`:** é **proibido** manter URLs hardcoded `*.workers.dev` no código de produção ou configuração. Referências a `.workers.dev` só são toleradas em testes ou em linhas explicitamente anotadas com o comentário `legacy-fallback`.
- **E-mails oficiais:** use exclusivamente `*@gumovibetech.com.br` (contato oficial: `contato@gumovibetech.com.br`). É **proibido** expor contas pessoais ou gratuitas (`@gmail.com`) no site ou nos manifestos.

---

## 6. Segurança e Boas Práticas de Código

- **Zero `PRAGMA `:** é **proibido** executar comandos SQL `PRAGMA ` em qualquer repositório Gumô (incompatível com Cloudflare D1 e bloqueado no CI `gumo-guard`).
- **Zero `dangerouslySetInnerHTML`:** nunca utilize `dangerouslySetInnerHTML` (ou injeção de HTML bruto com dados não confiáveis). Prefira APIs seguras de DOM (`textContent`, `DOMParser` para SVGs estáticos, elementos tipados).
- **Comunicação clara em Português do Brasil (pt-BR):** todo texto voltado ao usuário final deve ser claro, direto e livre de jargão técnico desnecessário.

---

## 7. Proteção de `wrangler.jsonc` / `wrangler.toml`

- **NUNCA** altere, renomeie ou remova `bindings` existentes (`d1_databases`, `kv_namespaces`, `r2_buckets`, `vars`, etc.) nem `keep_vars: true` no `wrangler.jsonc` ou `wrangler.toml`.
- Preserve `name`, `compatibility_date`, `observability` e `assets.directory` intactos. Qualquer mudança de infraestrutura exige revisão humana explícita no Pull Request.

---

## 8. Governança de Git, Versões e CI

- **Fluxo obrigatório:** crie sempre uma branch descritiva a partir de `main` e abra **1 Pull Request** direcionado a `main`.
- **Zero auto-merge:** **NUNCA** faça auto-merge, merge direto em `main` ou `force-push` em `main`. Todo PR precisa de revisão e aprovação humana.
- **Sincronização de versão:** `gumo.manifest.json` (`version`), `package.json` (`version`) e o endpoint `GET /api/health` (`version`) devem estar sempre na mesma versão semântica.
- **Documentação viva:** atualize `docs/ARCHITECTURE.md`, `docs/CHANGELOG.md` e `docs/DECISIONS.md` sempre que houver alteração estrutural ou de produto.
- **CI Guard obrigatório:** toda mudança deve passar no workflow `.github/workflows/gumo-guard.yml` (`npm run guard` e `npm test`).

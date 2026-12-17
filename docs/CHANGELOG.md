# Changelog — Site Institucional Gumô Vibe Tech

Todas as mudanças relevantes deste repositório são documentadas neste arquivo, seguindo versionamento semântico ([SemVer](https://semver.org/)).

---

## [2.8.1] — 2026-12-17

### Adicionado
- Página pública [`/privacidade`](../privacidade.html) (*Política de Privacidade — Gumô Vibe Tech*) em conformidade com a LGPD (Lei nº 13.709/2018) e requisitos de Uso Limitado do Google OAuth 2.0, com identificação da Gumô Vibe Tech (`gumovibetech.com.br`, Cuiabá-MT), canal oficial `suporte@gumovibetech.com.br`, detalhamento dos dados coletados, não venda/não compartilhamento publicitário, armazenamento seguro na Cloudflare (HTTPS), direitos do titular e canal de exclusão.
- Página pública [`/termos`](../termos.html) (*Termos de Uso — Gumô Vibe Tech*) cobrindo softwares SaaS e serviços digitais, responsabilidades, disponibilidade, uso assistido de IA e foro de Cuiabá-MT.
- Links visíveis e clicáveis no rodapé da Home (`/`) para `/privacidade` (*Política de Privacidade*) e `/termos` (*Termos de Uso*).
- Validações automatizadas no `gumo-guard` e na suíte `tests/site.test.mjs` cobrindo `/privacidade`, `/termos`, links legais no rodapé e ausência de texto visível `GumoIaMark` na Home.

### Alterado
- Substituído texto visível `GumoIaMark` nos cards de preview da **Gumô IA** na Home por texto comercial limpo (`Gumô IA integrada`).
- Versão sincronizada para `2.8.1` em `gumo.manifest.json`, `package.json` e `GET /api/health`.

---

## [2.8.0] — 2026-12-17

### Adicionado
- Manifesto oficial de governança [`gumo.manifest.json`](../gumo.manifest.json) (`schemaVersion: "1.0"`, `version: "2.8.0"`).
- Documento de regras permanentes [`AGENTS.md`](../AGENTS.md) cobrindo arquitetura híbrida, paleta v2.7, 4 paths exatos do símbolo 04A, `GumoIaMark`, domínios/e-mails oficiais, segurança e proteção do `wrangler.jsonc`.
- Documentação viva em [`docs/ARCHITECTURE.md`](./ARCHITECTURE.md), [`docs/CHANGELOG.md`](./CHANGELOG.md) e [`docs/DECISIONS.md`](./DECISIONS.md).
- Endpoint dinâmico `GET /api/health` em `src/worker.js` retornando HTTP 200 JSON com `status`, `product`, `version`, `domain` e `timestamp` ISO-8601.
- `package.json` (`version: "2.8.0"`), validador `scripts/gumo-guard.mjs`, suíte de testes automatizados (`tests/worker.test.mjs` e `tests/site.test.mjs`) e workflow CI `.github/workflows/gumo-guard.yml`.
- Exclusões de arquivos internos/governança em `.assetsignore` (`src`, `docs`, `scripts`, `tests`, `.github`, `gumo.manifest.json`, `package.json`, `package-lock.json`).

### Alterado
- E-mail oficial atualizado de `gumovibetech@gmail.com` para `contato@gumovibetech.com.br` em todo o site (rodapé, modal de contato e script de envio).
- Domínios oficiais configurados no site: `https://gumovibetech.com.br` (canonical/OG) e `https://flow.gumovibetech.com.br` (acesso direto ao **Gumô Flow**).
- Produto **Gumô Lances** atualizado para **Gumô Bid** (*Automação e IA para Licitações*) no Hero Switcher, Marquee, Bento Grid e seletor de escopo.
- Capacidades de IA e Agentes consolidadas sob **Gumô IA** com assinatura visual `GumoIaMark` (removida a listagem separada de Córtex e unificada a camada de IA no ecossistema).
- Card e destaque do **Gumô Flow** atualizados para evidenciar que o produto possui **Gumô IA integrada**.
- Renderização das ilustrações SVG do bloco Processo 01–04 migrada para `DOMParser` + `replaceChildren` (eliminando uso de `innerHTML`).
- `README.md` atualizado para refletir a arquitetura real v2.8.0.

---

## [2.7.0] — 2026-12-15

### Alterado
- Redesign completo do site institucional para o conceito **Motion-First (Brand Kit v2.7)** em `index.html` autocontido (`78fa3e3`), com paleta Dark H2 (`#09090F` / `#12131F`) + contraste editorial claro (`#F7F8FC`), símbolo modular 04A, campo cinético `<canvas>`, Bento Grid reativo e coreografia de marca em 3 atos.

### Removido
- Remoção do arquivo legado `styles.css` (`8cf9b12`), consolidando os estilos diretamente em `index.html`.

---

## [1.1.0] — 2026-12-08

### Alterado
- Atualização institucional anterior com vitrine de telas, modo escuro, modo vitrine e seções dedicadas ao sistema de licitações (`fd5c856`).

---

## [1.0.0] — 2026-12-07

### Adicionado
- Primeira publicação do site institucional oficial da Gumô Vibe Tech (`7e1a84a`).
- Configuração inicial de deploy na Cloudflare com `wrangler.jsonc` e `.assetsignore` (`35cbc89`).

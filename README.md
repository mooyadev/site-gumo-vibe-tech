# Site Institucional — Gumô Vibe Tech

Site oficial da **Gumô Vibe Tech** ([gumovibetech.com.br](https://gumovibetech.com.br)), estúdio de MVPs e software sob medida para PMEs que integra toda a família de produtos Gumô:

- **Gumô Vibe Tech** (`#7C3AED`) — Estúdio de MVPs & Software sob medida
- **Gumô Flow** (`#2563EB`) — Vendas, catálogo e estoque com **Gumô IA integrada** ([flow.gumovibetech.com.br](https://flow.gumovibetech.com.br))
- **Gumô Bid** (`#10B981`) — Automação e IA para Licitações
- **Gumô IA** (`#06B6D4`) — Inteligência Artificial e Agentes integrados (`GumoIaMark`)
- **Gumô Radar** (`#D97706`) — Captação de editais e sinais de mercado

## Arquitetura e Deploy

- **Hospedagem:** Cloudflare Workers + Static Assets (`wrangler.jsonc`)
- **Front-end:** `index.html` autocontido (Brand Kit v2.7, símbolo modular oficial `04A`, campo cinético `<canvas>`, Bento Grid reativo e modal de contato com WhatsApp e `contato@gumovibetech.com.br`)
- **Health Check:** `GET /api/health` implementado em `src/worker.js` retornando HTTP 200 JSON com `status`, `product`, `version`, `domain` e `timestamp` ISO-8601

## Validação e Testes

Requer apenas Node.js 20+ (sem dependências externas):

```bash
npm run guard
npm test
```

## Governança e Documentação

- Manifesto oficial: [`gumo.manifest.json`](./gumo.manifest.json)
- Regras permanentes: [`AGENTS.md`](./AGENTS.md)
- Arquitetura: [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md)
- Histórico de versões: [`docs/CHANGELOG.md`](./docs/CHANGELOG.md)
- Decisões arquiteturais: [`docs/DECISIONS.md`](./docs/DECISIONS.md)
- Contato oficial: `contato@gumovibetech.com.br`

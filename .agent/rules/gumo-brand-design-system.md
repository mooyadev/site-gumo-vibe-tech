---
trigger: always_on
description: Identidade visual oficial (Design System) e regras de comunicação em português do Brasil da Gumô Vibe Tech para o Robô de Lances Gumô.
---

# Gumô Vibe Tech — Identidade Visual e Comunicação (Design System)

Estas regras são obrigatórias para todas as telas, componentes visuais, mensagens do sistema e comunicações do **Robô de Lances Gumô**.

---

## 1. Paleta de Cores Oficial — Gumô Vibe Tech

Use sempre os tokens abaixo para manter consistência visual em toda a aplicação:

| Uso | Nome | Código Hex / CSS |
| --- | --- | --- |
| **Fundo principal da página** | Off-white | `#F7F2EB` |
| **Cartões, painéis e modais** | Branco | `#FFFFFF` |
| **Bordas e divisórias sutis** | Areia / Borda | `#E8E0D6` |
| **Títulos e texto principal** | Grafite | `#2E3A46` |
| **Textos de leitura, rótulos e descrições** | Cinza leitura | `#5B6B7A` |
| **Acento Coral (principal / hover ou ênfase)** | Coral | `#F8836B` / `#E85D4D` |
| **Acento Violeta (principal / hover ou ênfase)** | Violeta | `#A893FF` / `#7C6CE6` |
| **Botão primário (uso exclusivo)** | Gradiente Gumô | `linear-gradient(90deg, #F8836B, #D67DB0, #A893FF)` |

### Diretrizes de Aplicação Visual
- **Gradiente exclusivo para ação principal:** o gradiente `linear-gradient(90deg, #F8836B, #D67DB0, #A893FF)` deve ser reservado exclusivamente para o **botão primário** (ação principal da tela ou formulário), garantindo hierarquia visual clara e sem poluição.
- **Contraste e conforto visual:** mantenha o fundo geral em `#F7F2EB`, destacando áreas de conteúdo em cartões `#FFFFFF` com borda `#E8E0D6`.
- **Tipografia legível:** títulos e números importantes em grafite (`#2E3A46`); textos explicativos e subtítulos em cinza leitura (`#5B6B7A`).
- **Estados e destaques:** utilize os tons coral (`#F8836B` / `#E85D4D`) e violeta (`#A893FF` / `#7C6CE6`) para badges, links, ícones, estados ativos e alertas importantes sem exagerar na saturação.

### Variáveis CSS Recomendadas
```css
:root {
  --gumo-bg: #F7F2EB;
  --gumo-card: #FFFFFF;
  --gumo-border: #E8E0D6;
  --gumo-text-primary: #2E3A46;
  --gumo-text-secondary: #5B6B7A;
  --gumo-coral: #F8836B;
  --gumo-coral-strong: #E85D4D;
  --gumo-violet: #A893FF;
  --gumo-violet-strong: #7C6CE6;
  --gumo-btn-primary-gradient: linear-gradient(90deg, #F8836B, #D67DB0, #A893FF);
}
```

---

## 2. Regra de Comunicação — Português do Brasil para PMEs

Toda interface, mensagem de erro, alerta, documentação e resposta ao cliente deve seguir estas diretrizes:

1. **Sempre em Português do Brasil (pt-BR):** nunca misture termos em inglês na interface ou nas orientações quando houver equivalente natural em português.
2. **Linguagem simples, direta e prática para PMEs:** escreva pensando em donos, gestores e analistas de licitação de pequenas e médias empresas, não em programadores.
3. **Sem jargões técnicos sem explicação:** evite termos técnicos de TI (como "endpoint", "payload", "webhook", "stack trace", "variável de ambiente"). Quando for indispensável mencionar algum termo técnico, explique logo em seguida de forma simples.
4. **Orientado à ação:** em mensagens de erro, alertas e avisos, diga claramente o que aconteceu e qual é o próximo passo prático para resolver.
5. **Tom de voz:** próximo, confiável, profissional e objetivo — sem formalidade excessiva e sem frases longas desnecessárias.

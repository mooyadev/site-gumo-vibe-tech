---
trigger: always_on
description: Diretrizes permanentes de interface SaaS moderna (inspiradas no Figma Untitled UI + paleta oficial Gumô Vibe Tech) para o Robô de Lances Gumô.
---

# Padrão Visual SaaS Moderno — Robô de Lances Gumô (Untitled UI + Gumô Vibe Tech)

Estas diretrizes definem o padrão visual permanente de todas as telas do **Robô de Lances Gumô**, combinando a clareza de software SaaS corporativo (baseada no kit **Untitled UI**) com a identidade visual oficial da **Gumô Vibe Tech** (definida em `.agent/rules/gumo-brand-design-system.md`).

---

## 1. Estrutura de Layout e Navegação

- **Proibição de barra extra acima do topo (zero cabeçalho duplo):**
  - **NUNCA** adicione uma segunda barra utilitária acima da barra lateral ou do cabeçalho principal. Tanto a barra lateral branca quanto o cabeçalho principal devem começar limpos e rentes ao topo da janela (`y = 0`), seguindo o padrão Untitled UI.
- **Barra lateral branca limpa e fixa na altura da tela (`#FFFFFF`, `264px`, `sticky h-screen`):**
  - Borda direita sutil (`1px solid #E8E0D6`), sem blocos pesados escuros.
  - Logo oficial Gumô nítida, alinhada à esquerda e sem cortes no topo, acompanhada **apenas** do subtítulo curto `"Robô de Lances"`.
  - Busca rápida de módulos e itens agrupados por fase de trabalho (com rolagem interna apenas na lista de menus):
    1. **Visão Geral** (Painel Geral)
    2. **Preparação** (Certificado Digital, Empresas & Segmentos, Documentos & Certidões)
    3. **Disputa** (Captação & Radar PNCP, Triagem & Planilha TR, Cadastro de Proposta, Robô de Lances, Proposta Realinhada, Monitor de Chat)
    4. **Pós-Licitação** (Contratos e Atas, Pedidos de Compra, Entregas & Prazos, Separação de Estoque, Declarações & Kanban)
    5. **Administração** (Configurações & Backup)
  - Item ativo destacado com fundo off-white suave (`#F7F2EB`), texto grafite (`#2E3A46`) em semibold, borda esquerda coral e ícone acentuado em coral (`#E85D4D`).
  - **Rodapé discreto sempre visível na barra lateral:** exibe exclusivamente `"● Sistema Ativo"`, `"● Portais: Monitorando"` e `"Lei 14.133/21 • IN 73/22 • by gumô"` — **sem citar termos técnicos** (como SQLite), **sem botões de simulação/teste** (como `"Simular queda"`) e **sem repetir o nome do usuário**.
- **Cabeçalho principal único, fino e em 1 linha (`#FFFFFF`, `~60px`, borda inferior `#E8E0D6`):**
  - Título curto da tela em grafite (`#2E3A46`) com truncamento limpo; sem empilhar títulos e subtítulos repetidos no topo do Painel Geral (os indicadores KPI devem aparecer logo acima da dobra).
  - Controles agrupados à direita sem quebrar linha em desktop: Seletor de Empresa, selo `e-CNPJ`, **selo compacto de Alertas** (que abre a **Gaveta Lateral da Central de Alertas**, substituindo para sempre qualquer faixa vermelha gigante), menu suspenso **`Ações Rápidas ▾`** (agrupando `PNCP Ao Vivo`, `Ler PDF com IA`, `Enviar Documento (PDF)`, `Alertas no Celular` e `Backup dos Dados`, mantendo cada ação também no seu módulo) e **Menu Único do Usuário** (com nome, perfil, `"Alterar minha senha"` e `"Sair do sistema"`).

---

## 2. Superfícies, Sombras em Camadas e Tipografia

- **Fundo da área principal:** Off-white `#F7F2EB` com respiro generoso (`24px` a `32px`).
- **Cartões, painéis e tabelas:** Branco `#FFFFFF`, borda `1px solid #E8E0D6`, raio de canto `12px` (`rounded-xl`) e sombra em camadas suave:
  ```css
  box-shadow: 0 1px 3px rgba(46, 58, 70, 0.06), 0 1px 2px rgba(46, 58, 70, 0.04);
  ```
- **Cartões de KPI (Indicadores):**
  - Espaçamento interno generoso (`20px–24px`), rótulo superior legível em cinza leitura (`#5B6B7A`), número principal grande (`30px–36px`, `font-semibold`, `tracking: -0.02em`, `tabular-nums`) em grafite (`#2E3A46`), linha inferior com selo de tendência/status e minigráfico SVG discreto.
- **Tabelas modernas:**
  - Cabeçalho limpo (`44px`, texto `12px` medium `#5B6B7A`, fundo `#FAF7F3`), linhas confortáveis (`py-3.5`), leve alternância de cor nas linhas pares (`#FCFBF9`) e destaque suave no hover (`#F7F2EB/65`), com selos em pílula (`rounded-full`).

---

## 3. Hierarquia Clara de Botões

1. **Botão Primário (máximo 1 por bloco/tela):** usa exclusivamente o gradiente oficial Gumô `linear-gradient(90deg, #F8836B, #D67DB0, #A893FF)` com texto branco semibold e borda arredondada `8px`.
2. **Botões Secundários:** fundo branco (`#FFFFFF`), borda sutil (`#E8E0D6`), texto grafite (`#2E3A46`), sombra leve (`0 1px 2px rgba(46, 58, 70, 0.05)`) e hover em off-white (`#F7F2EB`).
3. **Ações Extras / Terciárias:** botões discretos transparentes (`#5B6B7A` → `#2E3A46` no hover) ou ícones limpos, evitando poluição visual.

---

## 4. Micro-Animações e Acessibilidade

- **Transição suave entre telas:** entrada sutil com opacidade + deslocamento vertical de `6px` (`220ms ease-out`).
- **Hover em cartões e botões:** leve elevação (`translateY(-1px)` a `-2px`) com sombra refinada (`180ms`).
- **Pulso discreto para serviços ativos:** ponto pulsante delicado apenas em indicadores vivos (Sistema Ativo, Radar PNCP ativo, Alertas críticos pendentes).
- **Abertura suave de modais e gaveta de alertas:** transição fluida de escala/deslizamento com leve desfoque de fundo.
- **Respeito à acessibilidade:** todas as animações e transições devem ser desativadas automaticamente sob `@media (prefers-reduced-motion: reduce)`.

---

## 5. Linguagem para o Cliente Final e Ocultação de Botões de Teste

- **Zero jargão técnico nas telas de uso diário:** nunca exiba termos técnicos de infraestrutura ou programação ao cliente final (como `SQLite`, `API`, `endpoint`, `JSON`, `pypdf`, `config.env`, `RAM`, `PKCS#11`, `LCR/OCSP`, `snapshot`, `mock` ou `demo`). Use sempre linguagem de negócios clara e direta em Português do Brasil (ex.: `"Sistema Ativo"`, `"Backup dos Dados"`, `"Configurações & Backup"`, `"Enviar Documento (PDF)"`).
- **Botões puramente de teste/simulação ocultos por padrão:** ações voltadas apenas a testes ou demonstrações internas (como `"Simular queda"`, `"Simular Convocação"` no Painel Geral/Chat e `"Restaurar dados de exemplo"`) **nunca** devem aparecer soltas na interface principal. Elas devem ficar recolhidas sob a chave administrativa **`Modo Demonstração / Testes`** em **Configurações & Backup**, que permanece **desligada por padrão** para o cliente final.
- **Exceção de produto (Módulo 5):** o **Simulador de Lances** dentro do Módulo 5 (Robô de Lances) deve permanecer sempre visível, pois é uma ferramenta real de treino de estratégia usada pelo licitante antes da disputa.

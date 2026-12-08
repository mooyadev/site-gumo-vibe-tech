# Site Institucional — Gumô Vibe Tech

Site oficial da **Gumô Vibe Tech**, empresa de tecnologia que cria softwares rápidos, modernos e sob medida para dores reais de pequenas e médias empresas (PMEs), destacando o lançamento do **Robô de Lances Gumô v3.0.0** (com IA Gumô Inclusa, Modo Escuro, Extensão Chrome/Edge, Acesso Remoto 1-clique e 100% Local-First), nossa metodologia de **Vibe Coding do jeito certo** e nossas **Soluções Sob Medida**.

## Recursos desta versão do site (v3.0.0)

- Destaque de lançamento do **Robô de Lances Gumô v3.0.0** com link oficial de avaliação no Google Drive já configurado em `GUMO_CONFIG.downloadExeUrl`.
- Botões **"Testar 7 dias no WhatsApp"** integrados ao `GUMO_CONFIG.whatsappNumero` (enquanto vazio, levam ao formulário já pré-preenchido para teste de 7 dias).
- **Modo Escuro (Sol / Lua)** no cabeçalho e no menu mobile, preservando a paleta oficial no modo claro.
- **Modo Vitrine** com dados fictícios para gravar Reels no `@gumovibetech` sem expor dados reais.
- Bloco e modal de **Segurança, Privacidade (LGPD) e Uso Responsável** (zero promessa automática em editais).

## Como configurar seu WhatsApp comercial e o link do instalador `.exe`

Abra o arquivo `app.js` e edite apenas o bloco `GUMO_CONFIG` logo no início do arquivo:

```js
const GUMO_CONFIG = {
  // Apenas números com DDI + DDD (ex.: "5511999998888")
  whatsappNumero: "5511999998888",

  // Formato amigável exibido na página (ex.: "(11) 99999-8888")
  whatsappExibicao: "(11) 99999-8888",

  // Link oficial de avaliação da v3.0.0 (já configurado)
  downloadExeUrl: "https://drive.google.com/file/d/1NAmbPeUqEmW-fRGFagKySNWlJpb72-1P/view?usp=drivesdk",

  instagramUrl: "https://www.instagram.com/gumovibetech",
};
```

Assim que salvar e enviar para o GitHub, a Cloudflare atualiza o site automaticamente.

## Estrutura do projeto

- `index.html` — Estrutura completa do site institucional
- `styles.css` — Identidade visual oficial da Gumô Vibe Tech e animações responsivas
- `app.js` — Interações da vitrine de prints, diagrama animado, filtros, formulário e configurações
- `assets/logos/` — Logos e símbolo oficial "G" da Gumô Vibe Tech
- `prints/` — 6 telas reais do Robô de Lances Gumô

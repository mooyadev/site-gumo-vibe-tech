# Site Institucional — Gumô Vibe Tech

Site oficial da **Gumô Vibe Tech**, empresa de tecnologia que cria softwares rápidos, modernos e sob medida para pequenas e médias empresas (PMEs), apresentando o **Robô de Lances Gumô (v2 / v3)**, nossa metodologia de **Vibe Coding do jeito certo** e nossas **Soluções Sob Medida**.

## Como configurar seu WhatsApp comercial e o link do instalador `.exe`

Abra o arquivo `app.js` e edite apenas o bloco `GUMO_CONFIG` logo no início do arquivo:

```js
const GUMO_CONFIG = {
  // Apenas números com DDI + DDD (ex.: "5511999998888")
  whatsappNumero: "5511999998888",

  // Formato amigável exibido na página (ex.: "(11) 99999-8888")
  whatsappExibicao: "(11) 99999-8888",

  // Link direto para baixar o Instalar_Robo_de_Lances_Gumo.exe
  downloadExeUrl: "https://seu-link-aqui/Instalar_Robo_de_Lances_Gumo.exe",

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

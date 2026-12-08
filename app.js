/**
 * =========================================================================
 * CONFIGURAÇÃO RÁPIDA DA GUMÔ VIBE TECH
 * Edite os campos abaixo quando quiser ativar seu WhatsApp comercial ou
 * apontar o link direto do instalador .exe.
 * =========================================================================
 */
const GUMO_CONFIG = {
  // Coloque seu número com DDI + DDD + número, apenas dígitos.
  // Exemplo: "5511999998888" (deixe vazio "" enquanto não configurar)
  whatsappNumero: "",

  // Número formatado para exibição bonita no site (opcional).
  // Exemplo: "(11) 99999-8888"
  whatsappExibicao: "",

  // Link direto para baixar o Instalar_Robo_de_Lances_Gumo.exe (Avaliação v3.0.0)
  downloadExeUrl: "https://drive.google.com/file/d/1NAmbPeUqEmW-fRGFagKySNWlJpb72-1P/view?usp=drivesdk",

  instagramUrl: "https://www.instagram.com/gumovibetech",
};

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

/* =========================================================================
   0. MODO ESCURO (SOL / LUA) COM PERSISTÊNCIA LOCAL
   ========================================================================= */
const themeToggleBtn = document.getElementById("themeToggleBtn");
const mobileThemeBtn = document.getElementById("mobileThemeBtn");
const metaThemeColor = document.getElementById("metaThemeColor");
const THEME_STORAGE_KEY = "gumo_site_theme";

const applyTheme = (theme) => {
  const isDark = theme === "dark";
  document.documentElement.dataset.theme = isDark ? "dark" : "light";

  if (metaThemeColor) {
    metaThemeColor.setAttribute("content", isDark ? "#11161D" : "#F7F2EB");
  }

  if (themeToggleBtn) {
    themeToggleBtn.setAttribute("aria-pressed", String(isDark));
    themeToggleBtn.setAttribute("aria-label", isDark ? "Alternar para Modo Claro" : "Alternar para Modo Escuro");
    const moon = themeToggleBtn.querySelector(".theme-icon-moon");
    const sun = themeToggleBtn.querySelector(".theme-icon-sun");
    if (moon) moon.hidden = isDark;
    if (sun) sun.hidden = !isDark;
  }

  if (mobileThemeBtn) {
    mobileThemeBtn.textContent = isDark ? "☀️ Modo Claro" : "🌙 Modo Escuro";
  }

  try {
    localStorage.setItem(THEME_STORAGE_KEY, isDark ? "dark" : "light");
  } catch {
    // Ignora caso o navegador bloqueie storage
  }
};

let savedTheme = "light";
try {
  savedTheme = localStorage.getItem(THEME_STORAGE_KEY) === "dark" ? "dark" : "light";
} catch {
  savedTheme = "light";
}
applyTheme(savedTheme);

const toggleTheme = () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(next);
};

themeToggleBtn?.addEventListener("click", toggleTheme);
mobileThemeBtn?.addEventListener("click", toggleTheme);

/* =========================================================================
   1. CABEÇALHO FIXO, PROGRESSO DE LEITURA E MENU MOBILE
   ========================================================================= */
const siteHeader = document.getElementById("topo");
const scrollProgressBar = document.getElementById("scrollProgressBar");
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileNav = document.getElementById("mobileNav");

const updateScrollUI = () => {
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;

  if (scrollProgressBar) {
    scrollProgressBar.style.transform = `scaleX(${progress.toFixed(4)})`;
  }
  if (siteHeader) {
    siteHeader.classList.toggle("is-scrolled", scrollTop > 12);
  }
};

window.addEventListener("scroll", updateScrollUI, { passive: true });
updateScrollUI();

if (mobileMenuBtn && mobileNav) {
  const setMobileMenu = (open) => {
    mobileNav.hidden = !open;
    mobileMenuBtn.setAttribute("aria-expanded", String(open));
    mobileMenuBtn.setAttribute("aria-label", open ? "Fechar menu de navegação" : "Abrir menu de navegação");
  };

  mobileMenuBtn.addEventListener("click", () => {
    setMobileMenu(mobileNav.hidden);
  });

  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMobileMenu(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !mobileNav.hidden) {
      setMobileMenu(false);
      mobileMenuBtn.focus();
    }
  });
}

/* =========================================================================
   2. MOVIMENTO ORGÂNICO SUAVE DO "G" NO HERO (RESPEITA REDUCED-MOTION)
   ========================================================================= */
const heroSection = document.getElementById("inicio");
const heroBgOrbit = document.getElementById("heroBgOrbit");

if (heroSection && heroBgOrbit && !prefersReducedMotion.matches) {
  let rafId = null;
  let targetX = 0;
  let targetY = 0;

  heroSection.addEventListener("pointermove", (event) => {
    if (prefersReducedMotion.matches || event.pointerType !== "mouse") return;
    const rect = heroSection.getBoundingClientRect();
    const normX = (event.clientX - rect.left) / rect.width - 0.5;
    const normY = (event.clientY - rect.top) / rect.height - 0.5;
    targetX = normX * 26;
    targetY = normY * 18;

    if (!rafId) {
      rafId = requestAnimationFrame(() => {
        heroBgOrbit.style.transform = `translate(calc(-50% + ${targetX.toFixed(1)}px), calc(-50% + ${targetY.toFixed(1)}px))`;
        rafId = null;
      });
    }
  });
}

/* =========================================================================
   3. REVELAÇÃO SUAVE AO ROLAR A PÁGINA
   ========================================================================= */
const revealEls = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window && !prefersReducedMotion.matches) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
  );

  revealEls.forEach((el) => revealObserver.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("is-visible"));
}

/* =========================================================================
   4. BLOCO ANIMADO DO ECOSSISTEMA COM O "G" NO CENTRO + PAUSE/PLAY (WCAG 2.2.2)
   ========================================================================= */
const PILLARS = {
  velocidade: {
    pill: "Velocidade (IA)",
    text: "Enquanto projetos tradicionais levam meses só para mostrar a primeira tela, na Gumô você acompanha protótipos funcionando em poucos dias e entra em operação em semanas.",
  },
  seguranca: {
    pill: "Segurança",
    text: "Cada sistema passa por revisão humana, testes automatizados e proteção real — seu certificado e-CNPJ nunca vai para nuvem de terceiros e sua senha nunca é gravada.",
  },
  local: {
    pill: "Controle Local",
    text: "Seus documentos, bancos de dados e históricos ficam em C:\\GumoDados\\ no seu computador, com backup local e sem depender de nuvens caras ou perder acesso se a internet oscilar.",
  },
  resultado: {
    pill: "Resultado em 15 min",
    text: "Interface limpa em português do Brasil com Modo Claro e Modo Escuro, pensada para donos, gestores e analistas terem o primeiro resultado prático em até 15 minutos.",
  },
};

const ecoNodes = document.querySelectorAll(".eco-node");
const ecoDetailPill = document.getElementById("ecoDetailPill");
const ecoDetailText = document.getElementById("ecoDetailText");
const ecosystemShell = document.querySelector(".ecosystem-shell");
const motionToggleBtn = document.getElementById("motionToggleBtn");

ecoNodes.forEach((node) => {
  node.addEventListener("click", () => {
    const key = node.dataset.pillar;
    const data = PILLARS[key];
    if (!data) return;

    ecoNodes.forEach((n) => {
      const isCurrent = n === node;
      n.classList.toggle("is-active", isCurrent);
      n.setAttribute("aria-pressed", String(isCurrent));
    });

    if (ecoDetailPill) ecoDetailPill.textContent = data.pill;
    if (ecoDetailText) ecoDetailText.textContent = data.text;
  });
});

if (motionToggleBtn && ecosystemShell) {
  let isPaused = false;
  const iconEl = motionToggleBtn.querySelector(".motion-toggle-icon");
  const textEl = motionToggleBtn.querySelector(".motion-toggle-text");

  motionToggleBtn.addEventListener("click", () => {
    isPaused = !isPaused;
    ecosystemShell.classList.toggle("motion-paused", isPaused);
    if (iconEl) iconEl.textContent = isPaused ? "▶" : "⏸";
    if (textEl) textEl.textContent = isPaused ? "Retomar animação" : "Pausar animação";
    motionToggleBtn.setAttribute(
      "aria-label",
      isPaused ? "Retomar animação do diagrama" : "Pausar animação do diagrama"
    );
  });
}

/* =========================================================================
   5. VITRINE INTERATIVA DOS 6 PRINTS REAIS + LIGHTBOX NATIVO (<dialog>)
   ========================================================================= */
const SHOWCASE_SLIDES = [
  {
    src: "prints/02_painel_geral.png",
    tag: "Visão Geral",
    title: "Painel Geral — Central de Alertas e Indicadores em Tempo Real",
    desc: "Enxergue logo ao abrir o sistema as convocações urgentes no chat, certidões prestes a vencer, disputas em andamento e prazos de entrega em atraso.",
    alt: "Tela real do Painel Geral do Robô de Lances Gumô com alertas críticos, indicadores e central única",
  },
  {
    src: "prints/03_modulo1_documentos.png",
    tag: "Módulo 01 • Preparação",
    title: "Documentos & Certidões — Semáforo Automático e Conferência de PDF",
    desc: "Controle CND Federal, FGTS, Trabalhista, Estadual, Municipal e Alvarás em um só lugar, com alerta imediato para certidão vencida ou positiva.",
    alt: "Tela real do Módulo 1 Documentos e Certidões com semáforo de validade e anexo de PDF",
  },
  {
    src: "prints/04_radar_pncp.png",
    tag: "Módulo 02 • Captação + IA Gumô",
    title: "Captação & Radar PNCP — Busca Automática com IA Gumô Inclusa",
    desc: "Monitore palavras-chave e estados direto no Portal Nacional de Contratações Públicas (PNCP) e resuma riscos de editais em PDF com a IA Gumô Inclusa na v3.0.0.",
    alt: "Tela real do Radar Automático do PNCP capturando editais oficiais por palavra-chave e estado",
  },
  {
    src: "prints/05_robo_lances.png",
    tag: "Módulo 05 • Disputa v3.0.0",
    title: "Robô de Lances v3 — Extensão Chrome/Edge, Piso Absoluto e Sala Teste",
    desc: "Configure valor mínimo, desconto máximo e intervalo da IN SEGES nº 73/2022, com Extensão Chrome/Edge (Compras.gov.br), Modo Assistido em 1 clique, Sala de Pregão Teste e Parada de Emergência.",
    alt: "Tela real do Módulo 5 Robô de Lances com simulador, piso absoluto, trava IN 73 e parada de emergência",
  },
  {
    src: "prints/06_kanban.png",
    tag: "Módulo 12 • Organização",
    title: "Declarações & Painel Kanban — Todo o Funil em Um Só Quadro",
    desc: "Acompanhe cada edital da captação à proposta realinhada por etapa ou urgência, além de gerar declarações oficiais da Lei 14.133/21 em papel timbrado.",
    alt: "Tela real do Módulo 12 com quadro Kanban por etapa de licitação e modelos de declarações",
  },
  {
    src: "prints/01_login.png",
    tag: "Segurança & Equipe",
    title: "Acesso Protegido por Usuário e Permissão por Empresa",
    desc: "Cada colaborador entra com seu próprio login e enxerga somente as empresas (CNPJs) autorizadas, mantendo a operação organizada e rastreável.",
    alt: "Tela real de login do Robô de Lances Gumô com identidade visual limpa",
  },
];

let currentSlide = 0;
const showcaseImg = document.getElementById("showcaseImg");
const showcaseTag = document.getElementById("showcaseTag");
const showcaseTitle = document.getElementById("showcaseTitle");
const showcaseDesc = document.getElementById("showcaseDesc");
const showcasePanel = document.getElementById("showcase-panel");
const slideCounter = document.getElementById("slideCounter");
const showcaseTabs = document.querySelectorAll(".showcase-tab");
const thumbBtns = document.querySelectorAll(".thumb-btn");
const prevSlideBtn = document.getElementById("prevSlideBtn");
const nextSlideBtn = document.getElementById("nextSlideBtn");

const lightboxDialog = document.getElementById("lightboxDialog");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxTag = document.getElementById("lightboxTag");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxDesc = document.getElementById("lightboxDesc");

const renderSlide = (index) => {
  currentSlide = (index + SHOWCASE_SLIDES.length) % SHOWCASE_SLIDES.length;
  const slide = SHOWCASE_SLIDES[currentSlide];

  if (showcaseImg) {
    showcaseImg.src = slide.src;
    showcaseImg.alt = slide.alt;
  }
  if (showcaseTag) showcaseTag.textContent = slide.tag;
  if (showcaseTitle) showcaseTitle.textContent = slide.title;
  if (showcaseDesc) showcaseDesc.textContent = slide.desc;
  if (slideCounter) slideCounter.textContent = `${currentSlide + 1} / ${SHOWCASE_SLIDES.length}`;
  if (showcasePanel) showcasePanel.setAttribute("aria-labelledby", `tab-${currentSlide}`);

  showcaseTabs.forEach((tab, idx) => {
    const active = idx === currentSlide;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", String(active));
  });

  thumbBtns.forEach((thumb, idx) => {
    thumb.classList.toggle("is-active", idx === currentSlide);
  });

  // Sincroniza lightbox caso esteja aberto
  if (lightboxDialog && lightboxDialog.open) {
    syncLightboxContent();
  }
};

const syncLightboxContent = () => {
  const slide = SHOWCASE_SLIDES[currentSlide];
  if (lightboxImg) {
    lightboxImg.src = slide.src;
    lightboxImg.alt = slide.alt;
  }
  if (lightboxTag) lightboxTag.textContent = slide.tag;
  if (lightboxTitle) lightboxTitle.textContent = slide.title;
  if (lightboxDesc) lightboxDesc.textContent = slide.desc;
};

showcaseTabs.forEach((tab) => {
  tab.addEventListener("click", () => renderSlide(Number(tab.dataset.slide)));
});

thumbBtns.forEach((thumb) => {
  thumb.addEventListener("click", () => renderSlide(Number(thumb.dataset.slide)));
});

if (prevSlideBtn) prevSlideBtn.addEventListener("click", () => renderSlide(currentSlide - 1));
if (nextSlideBtn) nextSlideBtn.addEventListener("click", () => renderSlide(currentSlide + 1));

// Fallback obrigatório de light-dismiss para navegadores sem suporte nativo a closedby (Safari)
const addDialogBackdropFallback = (dialog) => {
  if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;
  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    const inside =
      rect.top <= event.clientY &&
      event.clientY <= rect.top + rect.height &&
      rect.left <= event.clientX &&
      event.clientX <= rect.left + rect.width;
    if (!inside) dialog.close();
  });
};

const openLightbox = () => {
  if (!lightboxDialog) return;
  syncLightboxContent();
  lightboxDialog.showModal();
};

document.getElementById("zoomTriggerBtn")?.addEventListener("click", openLightbox);
document.getElementById("openLightboxBtn")?.addEventListener("click", openLightbox);
document.getElementById("closeLightboxBtn")?.addEventListener("click", () => lightboxDialog?.close());
document.getElementById("lightboxPrevBtn")?.addEventListener("click", () => renderSlide(currentSlide - 1));
document.getElementById("lightboxNextBtn")?.addEventListener("click", () => renderSlide(currentSlide + 1));
addDialogBackdropFallback(lightboxDialog);

/* =========================================================================
   6. FILTRO DOS 12 MÓDULOS POR ETAPA
   ========================================================================= */
const phaseButtons = document.querySelectorAll(".phase-pill");
const moduleCards = document.querySelectorAll(".module-card");

phaseButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const selectedPhase = btn.dataset.phase;
    phaseButtons.forEach((b) => b.classList.toggle("is-active", b === btn));

    moduleCards.forEach((card) => {
      const visible = selectedPhase === "all" || card.dataset.phase === selectedPhase;
      card.hidden = !visible;
    });
  });
});

/* =========================================================================
   7. CENTRAL DE DOWNLOADS (.exe), WHATSAPP 7 DIAS, MODO VITRINE E MODAL LGPD
   ========================================================================= */
const downloadTriggers = document.querySelectorAll(".js-download-v3");
const downloadDialog = document.getElementById("downloadDialog");
const closeDownloadDialogBtn = document.getElementById("closeDownloadDialogBtn");
const cancelDownloadDialogBtn = document.getElementById("cancelDownloadDialogBtn");
const requestInstallerBtn = document.getElementById("requestInstallerBtn");

const legalDialog = document.getElementById("legalDialog");
const openLegalDialogBtn = document.getElementById("openLegalDialogBtn");
const footerLegalBtn = document.getElementById("footerLegalBtn");
const closeLegalDialogBtn = document.getElementById("closeLegalDialogBtn");
const confirmLegalDialogBtn = document.getElementById("confirmLegalDialogBtn");

addDialogBackdropFallback(downloadDialog);
addDialogBackdropFallback(legalDialog);

downloadTriggers.forEach((el) => {
  if (GUMO_CONFIG.downloadExeUrl) {
    if (el.tagName === "A") {
      el.href = GUMO_CONFIG.downloadExeUrl;
      el.target = "_blank";
      el.rel = "noopener noreferrer";
    }
  } else {
    el.addEventListener("click", (event) => {
      event.preventDefault();
      downloadDialog?.showModal();
    });
  }
});

closeDownloadDialogBtn?.addEventListener("click", () => downloadDialog?.close());
cancelDownloadDialogBtn?.addEventListener("click", () => downloadDialog?.close());

requestInstallerBtn?.addEventListener("click", () => {
  downloadDialog?.close();
  prefillInterest(
    "Teste grátis de 7 dias — Robô de Lances Gumô v3.0.0",
    "Olá! Gostaria de receber o link atualizado do Instalar_Robo_de_Lances_Gumo.exe (v3.0.0) e ativar meu teste grátis de 7 dias."
  );
});

const openLegalModal = () => legalDialog?.showModal();
openLegalDialogBtn?.addEventListener("click", openLegalModal);
footerLegalBtn?.addEventListener("click", openLegalModal);
closeLegalDialogBtn?.addEventListener("click", () => legalDialog?.close());
confirmLegalDialogBtn?.addEventListener("click", () => legalDialog?.close());

// Configura botões de WhatsApp ("Testar 7 dias no WhatsApp") conforme GUMO_CONFIG
const buildWhatsappUrl = (message) => {
  const digits = (GUMO_CONFIG.whatsappNumero || "").replace(/\D/g, "");
  if (!digits) return "";
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
};

const TRIAL_INTEREST = "Teste grátis de 7 dias — Robô de Lances Gumô v3.0.0";
const TRIAL_MESSAGE =
  "Olá, Gumô Vibe Tech! Quero testar grátis por 7 dias o Robô de Lances Gumô v3.0.0 na minha empresa.";

const configureWhatsappUI = () => {
  const waUrl = buildWhatsappUrl("Olá, Gumô Vibe Tech! Vim pelo site oficial e gostaria de conversar sobre um sistema.");
  const trialWaUrl = buildWhatsappUrl(TRIAL_MESSAGE);
  const waBtn = document.getElementById("whatsappActionBtn");
  const waSub = document.getElementById("whatsappChannelSubtitle");
  const footerWaItem = document.getElementById("footerWhatsappItem");
  const footerWaLink = document.getElementById("footerWhatsappLink");
  const trialTriggers = document.querySelectorAll(".js-whatsapp-trial");

  if (waUrl && waBtn && waSub) {
    waBtn.href = waUrl;
    waBtn.target = "_blank";
    waBtn.rel = "noopener noreferrer";
    waBtn.textContent = "Abrir WhatsApp ↗";
    waSub.textContent = GUMO_CONFIG.whatsappExibicao
      ? `${GUMO_CONFIG.whatsappExibicao} — resposta direta em horário comercial`
      : "Atendimento direto pelo WhatsApp comercial";

    if (footerWaItem && footerWaLink) {
      footerWaItem.hidden = false;
      footerWaLink.href = waUrl;
    }
  } else if (waBtn && waSub) {
    waBtn.href = "#contato-form";
    waBtn.removeAttribute("target");
    waBtn.removeAttribute("rel");
    waBtn.textContent = "Usar formulário";
    waSub.textContent = "Atendimento direto para teste de 7 dias, demonstrações e projetos sob medida";
  }

  trialTriggers.forEach((btn) => {
    if (trialWaUrl) {
      btn.href = trialWaUrl;
      btn.target = "_blank";
      btn.rel = "noopener noreferrer";
    } else {
      btn.href = "#contato";
      btn.removeAttribute("target");
      btn.removeAttribute("rel");
      btn.dataset.prefill = TRIAL_INTEREST;
      btn.dataset.prefillMessage = TRIAL_MESSAGE;
    }
  });
};
configureWhatsappUI();

/* =========================================================================
   7B. MODO VITRINE (DADOS FICTÍCIOS PARA GRAVAR REELS NO @gumovibetech)
   ========================================================================= */
const vitrineToggleBtn = document.getElementById("vitrineToggleBtn");
const mobileVitrineBtn = document.getElementById("mobileVitrineBtn");
const vitrineBanner = document.getElementById("vitrineBanner");
const vitrineExitBtn = document.getElementById("vitrineExitBtn");

let isVitrineActive = false;
let savedFormSnapshot = null;

const VITRINE_MOCK_DATA = {
  nome: "Mariana Costa",
  empresa: "Horizonte Comércio & Serviços Ltda",
  email: "contato@horizonte-exemplo.com.br",
  telefone: "(11) 98765-4321",
  interesse: TRIAL_INTEREST,
  mensagem:
    "Olá! Queremos testar o Robô de Lances Gumô v3.0.0 grátis por 7 dias para organizar certidões, radar PNCP com IA e pregões da equipe.",
};

const setVitrineMode = (active) => {
  isVitrineActive = Boolean(active);
  document.body.classList.toggle("is-vitrine-mode", isVitrineActive);

  if (vitrineBanner) vitrineBanner.hidden = !isVitrineActive;

  if (vitrineToggleBtn) {
    vitrineToggleBtn.classList.toggle("is-active", isVitrineActive);
    vitrineToggleBtn.setAttribute("aria-pressed", String(isVitrineActive));
    vitrineToggleBtn.setAttribute(
      "aria-label",
      isVitrineActive
        ? "Desativar Modo Vitrine e voltar ao modo normal"
        : "Ativar Modo Vitrine com dados fictícios para gravação de Reels"
    );
  }

  if (mobileVitrineBtn) {
    mobileVitrineBtn.textContent = isVitrineActive ? "🎬 Sair do Modo Vitrine" : "🎬 Ativar Modo Vitrine";
  }

  const nomeEl = document.getElementById("nome");
  const empresaEl = document.getElementById("empresa");
  const emailEl = document.getElementById("email");
  const telEl = document.getElementById("telefone");
  const interesseEl = document.getElementById("interesse");
  const msgEl = document.getElementById("mensagem");
  const waSub = document.getElementById("whatsappChannelSubtitle");
  const waBtn = document.getElementById("whatsappActionBtn");

  if (isVitrineActive) {
    savedFormSnapshot = {
      nome: nomeEl?.value || "",
      empresa: empresaEl?.value || "",
      email: emailEl?.value || "",
      telefone: telEl?.value || "",
      interesse: interesseEl?.value || "",
      mensagem: msgEl?.value || "",
    };

    if (nomeEl) nomeEl.value = VITRINE_MOCK_DATA.nome;
    if (empresaEl) empresaEl.value = VITRINE_MOCK_DATA.empresa;
    if (emailEl) emailEl.value = VITRINE_MOCK_DATA.email;
    if (telEl) telEl.value = VITRINE_MOCK_DATA.telefone;
    if (interesseEl) interesseEl.value = VITRINE_MOCK_DATA.interesse;
    if (msgEl) msgEl.value = VITRINE_MOCK_DATA.mensagem;

    if (waSub) {
      waSub.textContent = "(11) 98765-4321 • Modo Vitrine (número fictício para gravação)";
    }
    if (waBtn) {
      waBtn.href = "#contato-form";
      waBtn.removeAttribute("target");
      waBtn.removeAttribute("rel");
      waBtn.textContent = "Exemplo Vitrine";
    }
  } else {
    if (savedFormSnapshot) {
      if (nomeEl) nomeEl.value = savedFormSnapshot.nome;
      if (empresaEl) empresaEl.value = savedFormSnapshot.empresa;
      if (emailEl) emailEl.value = savedFormSnapshot.email;
      if (telEl) telEl.value = savedFormSnapshot.telefone;
      if (interesseEl) interesseEl.value = savedFormSnapshot.interesse;
      if (msgEl) msgEl.value = savedFormSnapshot.mensagem;
      savedFormSnapshot = null;
    }
    configureWhatsappUI();
  }
};

vitrineToggleBtn?.addEventListener("click", () => setVitrineMode(!isVitrineActive));
mobileVitrineBtn?.addEventListener("click", () => {
  setVitrineMode(!isVitrineActive);
  if (mobileNav && !mobileNav.hidden) {
    mobileNav.hidden = true;
    mobileMenuBtn?.setAttribute("aria-expanded", "false");
  }
});
vitrineExitBtn?.addEventListener("click", () => setVitrineMode(false));

/* =========================================================================
   8. PRÉ-PREENCHIMENTO INTELIGENTE E VALIDAÇÃO ACESSÍVEL DO FORMULÁRIO
   ========================================================================= */
const contatoForm = document.getElementById("contato-form");
const interesseSelect = document.getElementById("interesse");
const mensagemField = document.getElementById("mensagem");
const formSuccessBox = document.getElementById("formSuccessBox");
const summaryPreview = document.getElementById("summaryPreview");
const successWhatsappBtn = document.getElementById("successWhatsappBtn");
const copySummaryBtn = document.getElementById("copySummaryBtn");
const resetFormBtn = document.getElementById("resetFormBtn");

const prefillInterest = (interestValue, optionalMessage = "") => {
  if (interesseSelect && interestValue) {
    const match = [...interesseSelect.options].find((opt) => opt.value === interestValue);
    if (match) interesseSelect.value = interestValue;
  }
  if (mensagemField && optionalMessage && !mensagemField.value.trim()) {
    mensagemField.value = optionalMessage;
  }
};

document.querySelectorAll("[data-prefill]").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    prefillInterest(trigger.dataset.prefill, trigger.dataset.prefillMessage || "");
  });
});

// Sincronização ARIA para :user-invalid + fallback para navegadores antigos (Modern Web Guidance)
const setupAccessibleFormValidation = (form) => {
  if (!form) return;

  const supportsUserInvalid = CSS.supports("selector(:user-invalid)");
  const dirtyState = new WeakMap();
  const flagged = new WeakSet();
  const announced = new WeakSet();

  const announcer = document.createElement("div");
  announcer.setAttribute("aria-live", "polite");
  announcer.className = "visually-hidden";
  document.body.append(announcer);
  let announceTimer;
  let announcedField;

  const linkError = (el, shown) => {
    const errorId = el.dataset.error;
    if (!errorId) return;
    const ids = (el.getAttribute("aria-describedby") || "")
      .split(/\s+/)
      .filter((id) => id && id !== errorId);
    if (shown) ids.push(errorId);
    if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
    else el.removeAttribute("aria-describedby");
  };

  const announceError = (el) => {
    const errorEl = document.getElementById(el.dataset.error || "");
    if (!errorEl) return;
    const labelText = el.labels?.[0]?.textContent?.replace("*", "").trim() || "";
    clearTimeout(announceTimer);
    announcer.textContent = "";
    announcedField = el;
    announceTimer = setTimeout(() => {
      announcer.textContent = `${labelText ? `${labelText}: ` : ""}${errorEl.textContent.trim()}`;
    }, 400);
  };

  const syncField = (el, announce = false, forceCheck = false) => {
    if (!el.matches?.("input, select, textarea")) return;

    let isInvalid = false;
    if (supportsUserInvalid) {
      isInvalid = el.matches(":user-invalid") || (forceCheck && !el.validity.valid);
      if (forceCheck) {
        el.classList.toggle("user-invalid-fallback", !el.validity.valid);
      } else if (el.validity.valid) {
        el.classList.remove("user-invalid-fallback");
      }
    } else {
      const state = dirtyState.get(el);
      if (forceCheck || (state && state.hasBlurred && state.hasInteracted)) {
        isInvalid = !el.validity.valid;
        el.classList.toggle("user-invalid-fallback", isInvalid);
        el.classList.toggle("user-valid-fallback", !isInvalid);
      }
    }

    if (isInvalid) {
      if (announce && !announced.has(el)) {
        announceError(el);
        announced.add(el);
      }
      el.setAttribute("aria-invalid", "true");
      linkError(el, true);
      flagged.add(el);
    } else if (flagged.has(el) || el.getAttribute("aria-invalid") !== "true") {
      el.setAttribute("aria-invalid", "false");
      linkError(el, false);
      flagged.delete(el);
      announced.delete(el);
      if (announcedField === el) {
        clearTimeout(announceTimer);
        announcer.textContent = "";
      }
    }
  };

  form.querySelectorAll("input, select, textarea").forEach((el) => {
    el.setAttribute("aria-invalid", "false");
  });

  form.addEventListener(
    "blur",
    (e) => {
      const state = dirtyState.get(e.target) || { hasInteracted: false, hasBlurred: false };
      state.hasBlurred = true;
      dirtyState.set(e.target, state);
      syncField(e.target, true);
    },
    true
  );

  form.addEventListener("input", (e) => {
    const state = dirtyState.get(e.target) || { hasInteracted: false, hasBlurred: false };
    state.hasInteracted = true;
    dirtyState.set(e.target, state);
    syncField(e.target, false);
  });

  form.addEventListener(
    "change",
    (e) => {
      const state = dirtyState.get(e.target) || { hasInteracted: true, hasBlurred: true };
      state.hasInteracted = true;
      dirtyState.set(e.target, state);
      syncField(e.target, true);
    },
    true
  );

  return {
    validateAll: () => {
      let firstInvalid = null;
      form.querySelectorAll("input, select, textarea").forEach((el) => {
        if (!el.validity.valid && !firstInvalid) firstInvalid = el;
        syncField(el, false, true);
      });
      if (firstInvalid) firstInvalid.focus();
      return !firstInvalid;
    },
    resetStates: () => {
      form.querySelectorAll("input, select, textarea").forEach((el) => {
        dirtyState.delete(el);
        flagged.delete(el);
        announced.delete(el);
        el.classList.remove("user-invalid-fallback", "user-valid-fallback");
        el.setAttribute("aria-invalid", "false");
        linkError(el, false);
      });
    },
  };
};

const formValidator = setupAccessibleFormValidation(contatoForm);

if (contatoForm) {
  contatoForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!formValidator?.validateAll()) return;

    const nome = document.getElementById("nome").value.trim();
    const empresa = document.getElementById("empresa").value.trim();
    const email = document.getElementById("email").value.trim();
    const telefone = document.getElementById("telefone").value.trim();
    const interesse = interesseSelect.value.trim();
    const mensagem = mensagemField.value.trim();

    const resumo = [
      `Olá, Gumô Vibe Tech!`,
      `Nome: ${nome}`,
      empresa ? `Empresa: ${empresa}` : null,
      `E-mail: ${email}`,
      `WhatsApp/Telefone: ${telefone}`,
      `Interesse: ${interesse}`,
      `Mensagem: ${mensagem}`,
    ]
      .filter(Boolean)
      .join("\n");

    if (summaryPreview) summaryPreview.textContent = resumo;

    const waUrl = buildWhatsappUrl(resumo);
    if (successWhatsappBtn) {
      if (waUrl) {
        successWhatsappBtn.href = waUrl;
        successWhatsappBtn.hidden = false;
      } else {
        successWhatsappBtn.hidden = true;
      }
    }

    contatoForm.hidden = true;
    if (formSuccessBox) {
      formSuccessBox.hidden = false;
      formSuccessBox.scrollIntoView({ behavior: prefersReducedMotion.matches ? "auto" : "smooth", block: "nearest" });
    }
  });
}

copySummaryBtn?.addEventListener("click", async () => {
  if (!summaryPreview) return;
  try {
    await navigator.clipboard.writeText(summaryPreview.textContent);
    const original = copySummaryBtn.textContent;
    copySummaryBtn.textContent = "✓ Resumo copiado!";
    setTimeout(() => {
      copySummaryBtn.textContent = original;
    }, 2200);
  } catch {
    copySummaryBtn.textContent = "Selecione e copie o texto acima";
  }
});

resetFormBtn?.addEventListener("click", () => {
  contatoForm?.reset();
  formValidator?.resetStates();
  if (contatoForm) contatoForm.hidden = false;
  if (formSuccessBox) formSuccessBox.hidden = true;
  document.getElementById("nome")?.focus();
});

/* =========================================================================
   9. ANO ATUAL NO RODAPÉ
   ========================================================================= */
const currentYearEl = document.getElementById("currentYear");
if (currentYearEl) {
  currentYearEl.textContent = String(new Date().getFullYear());
}

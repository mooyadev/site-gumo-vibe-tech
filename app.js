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

  // Link direto para baixar o Instalar_Robo_de_Lances_Gumo.exe
  // Exemplo: "https://github.com/mooyadev/robo-de-lances/releases/latest/download/Instalar_Robo_de_Lances_Gumo.exe"
  // Enquanto ficar vazio "", o botão abre um aviso claro com opção de solicitar o instalador.
  downloadExeUrl: "",

  instagramUrl: "https://www.instagram.com/gumovibetech",
};

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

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
    text: "Cada sistema passa por revisão humana, testes automatizados e boas práticas reais de proteção — como manter o certificado e-CNPJ somente na memória temporária (RAM).",
  },
  local: {
    pill: "Controle Local",
    text: "Seus documentos, bancos de dados e históricos ficam na infraestrutura da própria empresa, sem depender de nuvens caras ou perder acesso se a internet cair.",
  },
  resultado: {
    pill: "Resultado para PMEs",
    text: "Interface limpa em português do Brasil, pensada para donos, gestores e analistas resolverem o trabalho mais rápido desde o primeiro dia de uso.",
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
    tag: "Módulo 02 • Captação",
    title: "Captação & Radar PNCP — Busca Automática em Segundo Plano",
    desc: "Monitore palavras-chave e estados diretamente no Portal Nacional de Contratações Públicas (PNCP), com opção de leitura inteligente do edital por IA.",
    alt: "Tela real do Radar Automático do PNCP capturando editais oficiais por palavra-chave e estado",
  },
  {
    src: "prints/05_robo_lances.png",
    tag: "Módulo 05 • Disputa",
    title: "Robô de Lances — Piso Absoluto, Trava IN 73/2022 e Simulador",
    desc: "Configure valor mínimo, desconto máximo e intervalo legal com botão de Parada de Emergência, log auditável e simulador para treinar antes da disputa real.",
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
   7. CENTRAL DE DOWNLOADS (.exe) E CONFIGURAÇÃO DO WHATSAPP COMERCIAL
   ========================================================================= */
const downloadExeBtn = document.getElementById("downloadExeBtn");
const downloadDialog = document.getElementById("downloadDialog");
const closeDownloadDialogBtn = document.getElementById("closeDownloadDialogBtn");
const cancelDownloadDialogBtn = document.getElementById("cancelDownloadDialogBtn");
const requestInstallerBtn = document.getElementById("requestInstallerBtn");

addDialogBackdropFallback(downloadDialog);

if (downloadExeBtn) {
  downloadExeBtn.addEventListener("click", () => {
    if (GUMO_CONFIG.downloadExeUrl) {
      window.open(GUMO_CONFIG.downloadExeUrl, "_blank", "noopener,noreferrer");
    } else if (downloadDialog) {
      downloadDialog.showModal();
    }
  });
}

closeDownloadDialogBtn?.addEventListener("click", () => downloadDialog?.close());
cancelDownloadDialogBtn?.addEventListener("click", () => downloadDialog?.close());

requestInstallerBtn?.addEventListener("click", () => {
  downloadDialog?.close();
  prefillInterest("Demonstração do Robô de Lances Gumô", "Olá! Gostaria de receber o link atualizado do Instalar_Robo_de_Lances_Gumo.exe para testar no Modo Avaliação.");
});

// Configura o botão de WhatsApp automaticamente se o usuário preencher GUMO_CONFIG.whatsappNumero
const buildWhatsappUrl = (message) => {
  const digits = (GUMO_CONFIG.whatsappNumero || "").replace(/\D/g, "");
  if (!digits) return "";
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
};

const configureWhatsappUI = () => {
  const waUrl = buildWhatsappUrl("Olá, Gumô Vibe Tech! Vim pelo site oficial e gostaria de conversar sobre um sistema.");
  const waBtn = document.getElementById("whatsappActionBtn");
  const waSub = document.getElementById("whatsappChannelSubtitle");
  const footerWaItem = document.getElementById("footerWhatsappItem");
  const footerWaLink = document.getElementById("footerWhatsappLink");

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
  }
};
configureWhatsappUI();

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
    prefillInterest(trigger.dataset.prefill);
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

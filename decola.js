/* Decola ENEM — comportamento compartilhado entre o site (index.html)
   e o Portal Educacional (portal.html).
   Não altera o conteúdo das questões: apenas lê `perguntas` e, no portal,
   aciona os controles já existentes do quiz (script.js). */
(() => {
  const ALL_SUBJECTS = "__all";
  const isPortal = document.body.classList.contains("page-portal");
  const header = document.querySelector(".site-header");
  const navToggle = document.querySelector("#nav-toggle");
  const questions = typeof perguntas !== "undefined" ? perguntas : [];

  const ICONS = {
    ingles: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z"/></svg>',
    portugues: '<svg viewBox="0 0 24 24"><path d="M3 5.5C5.5 4.5 8.5 4.5 12 6.5c3.5-2 6.5-2 9-1V19c-2.5-1-5.5-1-9 1-3.5-2-6.5-2-9-1V5.5Z"/><path d="M12 6.5V20"/></svg>',
    ciencias: '<svg viewBox="0 0 24 24"><path d="M9 3h6M10 3v6.5L4.6 18.4A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.4-2.6L14 9.5V3"/><path d="M7.5 15h9"/></svg>',
    geometria: '<svg viewBox="0 0 24 24"><path d="M12 3 21 20H3L12 3Z"/><path d="M12 20v-6M9.5 20a2.5 2.5 0 0 1 5 0"/></svg>',
    matematica: '<svg viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 7h8M8 12h2M14 12h2M8 16h2M14 16h2"/></svg>',
    historia: '<svg viewBox="0 0 24 24"><path d="M4 21h16M5 21V10M19 21V10M9 21V10M15 21V10M3 10l9-6 9 6H3Z"/></svg>',
    geografia: '<svg viewBox="0 0 24 24"><path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2Z"/><path d="M9 4v14M15 6v14"/></svg>',
    todas: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
    padrao: '<svg viewBox="0 0 24 24"><path d="M4 19V5a2 2 0 0 1 2-2h14v16H6a2 2 0 0 0-2 2Zm0 0a2 2 0 0 0 2 2h14"/></svg>',
  };

  const normalize = (text) => text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const unique = (values) => [...new Set(values)];
  const plural = (count, one, many) => `${count.toLocaleString("pt-BR")} ${count === 1 ? one : many}`;

  function subjectTheme(subject) {
    const key = normalize(subject);
    if (key.includes("ingles")) return { icon: "ingles", tone: "blue" };
    if (key.includes("portugues")) return { icon: "portugues", tone: "violet" };
    if (key.includes("ciencia") || key.includes("biolog") || key.includes("quimic") || key.includes("fisic")) return { icon: "ciencias", tone: "green" };
    if (key.includes("geometr")) return { icon: "geometria", tone: "orange" };
    if (key.includes("matemat")) return { icon: "matematica", tone: "orange" };
    if (key.includes("histor")) return { icon: "historia", tone: "brown" };
    if (key.includes("geograf")) return { icon: "geografia", tone: "teal" };
    return { icon: "padrao", tone: "navy" };
  }

  function splitName(subject) {
    const [name, detail] = subject.split(/\s+—\s+/);
    // A série ("8º ano") não aparece nos cartões.
    return { name, detail: /^\d+º\s*ano$/i.test(detail || "") ? "" : detail || "" };
  }

  /* ---------- Cartões de matéria ---------- */
  function buildSubjectCard(subject, items, compact) {
    const isAll = subject === ALL_SUBJECTS;
    const theme = isAll ? { icon: "todas", tone: "navy" } : subjectTheme(subject);
    const { name, detail } = isAll ? { name: "Simulado misto", detail: "Todas as matérias" } : splitName(subject);
    const levels = ["Fácil", "Médio", "Difícil"].map((level) => items.filter((q) => q.dificuldade === level).length);
    const chapters = unique(items.map((q) => q.capitulo)).length;
    const typeCounts = ["Conceitos", "Cálculos"].map((type) => [type, items.filter((q) => q.tipo === type).length]);
    const typesMarkup = typeCounts.some(([, count]) => count)
      ? `<span class="subject-types">${typeCounts.filter(([, count]) => count).map(([type, count]) => `<span>${type} ${count}</span>`).join("")}</span>`
      : "";

    // No site, o cartão é um link para o portal; no portal, um botão que abre o quiz.
    const card = document.createElement(isPortal ? "button" : "a");
    if (isPortal) card.type = "button";
    else card.href = `portal.html?materia=${encodeURIComponent(subject)}`;
    card.className = `subject-card tone-${theme.tone}${isAll ? " subject-card--all" : ""}`;
    card.dataset.subject = subject;
    card.setAttribute("aria-label", `${name}${detail ? `, ${detail}` : ""}: ${plural(items.length, "questão", "questões")}. Praticar.`);

    const levelsMarkup = levels.some(Boolean)
      ? `<span class="subject-levels">${levels.map((count, index) => `<span class="lvl lvl-${index}">${["Fácil", "Médio", "Difícil"][index]} ${count}</span>`).join("")}</span>`
      : "";

    card.innerHTML = `
      <span class="subject-icon" aria-hidden="true">${ICONS[theme.icon]}</span>
      <span class="subject-info">
        <strong>${name}</strong>
        ${detail ? `<small>${detail}</small>` : ""}
      </span>
      <span class="subject-meta">
        <span>${plural(items.length, "questão", "questões")}</span>
        <span>${plural(chapters, "capítulo", "capítulos")}</span>
      </span>
      ${compact ? "" : typesMarkup}
      ${compact ? "" : levelsMarkup}
      <span class="subject-go" aria-hidden="true">${compact ? "→" : "Praticar →"}</span>`;
    if (isPortal) card.addEventListener("click", () => openSubject(subject));
    return card;
  }

  function renderSubjects() {
    const subjects = unique(questions.map((q) => q.materia));
    [
      [document.querySelector("#portal-subjects"), false],
      [document.querySelector("#home-subjects"), true],
    ].forEach(([container, compact]) => {
      if (!container) return;
      container.replaceChildren(
        ...subjects.map((subject) => buildSubjectCard(subject, questions.filter((q) => q.materia === subject), compact)),
        ...(compact ? [] : [buildSubjectCard(ALL_SUBJECTS, questions, false)]),
      );
    });

    const values = {
      questions: questions.length.toLocaleString("pt-BR"),
      subjects: subjects.length.toLocaleString("pt-BR"),
      chapters: unique(questions.map((q) => `${q.materia}|${q.capitulo}`)).length.toLocaleString("pt-BR"),
    };
    document.querySelectorAll("[data-stat]").forEach((node) => {
      node.textContent = values[node.dataset.stat] ?? node.textContent;
    });
  }

  /* ---------- Portal: integração com o quiz ---------- */
  function openSubject(subject) {
    document.querySelector(`.subject-button[data-subject="${CSS.escape(subject)}"]`)?.click();
    document.querySelector("#start-button")?.click();
  }

  function setupPortal() {
    // O logo do cabeçalho leva de volta ao site (o script do quiz o usaria para voltar ao painel).
    window.addEventListener("click", (event) => {
      if (event.target.closest(".site-header .brand")) event.stopImmediatePropagation();
    }, true);

    document.querySelectorAll("[data-open-setup]").forEach((button) => {
      button.addEventListener("click", () => document.querySelector("#start-button")?.click());
    });

    const screens = [...document.querySelectorAll(".screen")];
    const tabFor = { "welcome-screen": "hub", "setup-screen": "setup", "performance-screen": "performance" };
    const tabs = [...document.querySelectorAll("[data-portal-tab]")];
    const syncTabs = () => {
      const active = screens.find((screen) => screen.classList.contains("is-active"));
      const current = active ? tabFor[active.id] : null;
      tabs.forEach((tab) => {
        const selected = tab.dataset.portalTab === current;
        tab.classList.toggle("is-active", selected);
        tab.setAttribute("aria-selected", String(selected));
      });
    };
    const observer = new MutationObserver(syncTabs);
    screens.forEach((screen) => observer.observe(screen, { attributes: true, attributeFilter: ["class"] }));
    syncTabs();

    // Entradas vindas do site: ?materia=… abre a montagem do quiz; #desempenho abre o painel.
    const params = new URLSearchParams(location.search);
    const subject = params.get("materia");
    if (subject && (subject === ALL_SUBJECTS || questions.some((q) => q.materia === subject))) {
      openSubject(subject);
      history.replaceState(null, "", "portal.html");
    } else {
      openPerformanceFromHash();
    }
    window.addEventListener("hashchange", openPerformanceFromHash);
  }

  function openPerformanceFromHash() {
    if (location.hash !== "#desempenho") return;
    document.querySelector("[data-open-performance]")?.click();
    history.replaceState(null, "", "portal.html");
  }

  /* ---------- Menu no celular ---------- */
  function closeMenu() {
    header.classList.remove("menu-open");
    navToggle?.setAttribute("aria-expanded", "false");
    navToggle?.setAttribute("aria-label", "Abrir menu");
  }

  navToggle?.addEventListener("click", () => {
    const open = !header.classList.contains("menu-open");
    header.classList.toggle("menu-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  });
  document.querySelectorAll(".site-nav a").forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  /* ---------- Sombra do cabeçalho ao rolar ---------- */
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });

  const year = document.querySelector("#footer-year");
  if (year) year.textContent = String(new Date().getFullYear());

  /* ---------- Zerar dados (Meu desempenho) ---------- */
  // Só apaga as chaves deste site: o domínio petcau.github.io é compartilhado com outros projetos.
  const STORAGE_PREFIX = "estuda-plus-";
  function clearSiteData() {
    try {
      Object.keys(localStorage)
        .filter((key) => key.startsWith(STORAGE_PREFIX))
        .forEach((key) => localStorage.removeItem(key));
    } catch {
      // Armazenamento indisponível: não há o que apagar.
    }
    if (typeof quizQuestions !== "undefined") {
      quizQuestions = [];
      currentQuestion = 0;
      selectedAnswer = null;
      score = 0;
      wrongAnswers = 0;
      answerConfirmed = false;
    }
    if (typeof activeProvaId !== "undefined") activeProvaId = null;
    if (typeof renderPerformance === "function") renderPerformance();
  }

  function showResetNotice(anchor) {
    const notice = document.createElement("p");
    notice.className = "reset-notice";
    notice.setAttribute("role", "status");
    notice.textContent = "Pronto! Seus dados foram zerados.";
    anchor.insertAdjacentElement("afterend", notice);
    setTimeout(() => notice.remove(), 4000);
  }

  function setupResetData() {
    const button = document.querySelector("#reset-data-button");
    if (!button) return;
    button.addEventListener("click", () => {
      const dialog = document.querySelector("#reset-dialog");
      if (!dialog?.showModal) {
        // Navegador sem <dialog>: usa a confirmação nativa.
        if (window.confirm("Zerar todos os dados? Isso apaga o histórico de acertos e erros e não dá para desfazer.")) {
          clearSiteData();
          showResetNotice(button);
        }
        return;
      }
      dialog.returnValue = "";
      dialog.showModal();
      dialog.addEventListener("close", () => {
        if (dialog.returnValue !== "confirm") return;
        clearSiteData();
        showResetNotice(button);
      }, { once: true });
    });
  }

  renderSubjects();
  if (isPortal) {
    setupPortal();
    setupResetData();
  }
  onScroll();
})();

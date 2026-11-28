/* Decola ENEM — navegação entre Início (página comercial) e Portal Educacional.
   Não altera o conteúdo das questões: apenas lê `perguntas` e aciona os
   controles já existentes do quiz (script.js). */
(() => {
  const ALL_SUBJECTS = "__all";
  const homeView = document.querySelector("#home-view");
  const portalView = document.querySelector("#portal-view");
  const header = document.querySelector(".site-header");
  const navToggle = document.querySelector("#nav-toggle");
  const startButton = document.querySelector("#start-button");
  const welcomeScreen = document.querySelector("#welcome-screen");
  const screens = [...document.querySelectorAll(".screen")];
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

  const unique = (values) => [...new Set(values)];
  const plural = (count, one, many) => `${count.toLocaleString("pt-BR")} ${count === 1 ? one : many}`;

  function summarize(items) {
    const levels = ["Fácil", "Médio", "Difícil"].map((level) => items.filter((q) => q.dificuldade === level).length);
    return {
      total: items.length,
      chapters: unique(items.map((q) => q.capitulo)).length,
      levels,
    };
  }

  function splitName(subject) {
    const [name, detail] = subject.split(/\s+—\s+/);
    return { name, detail: detail || "" };
  }

  function buildSubjectCard(subject, items, compact) {
    const isAll = subject === ALL_SUBJECTS;
    const theme = isAll ? { icon: "todas", tone: "navy" } : subjectTheme(subject);
    const { name, detail } = isAll ? { name: "Simulado misto", detail: "Todas as matérias" } : splitName(subject);
    const stats = summarize(items);
    const card = document.createElement("button");
    card.type = "button";
    card.className = `subject-card tone-${theme.tone}${isAll ? " subject-card--all" : ""}`;
    card.dataset.subject = subject;
    card.setAttribute("aria-label", `${name}${detail ? `, ${detail}` : ""}: ${plural(stats.total, "questão", "questões")}. Praticar.`);

    const levelsMarkup = stats.levels.some(Boolean)
      ? `<span class="subject-levels">${stats.levels.map((count, index) => `<span class="lvl lvl-${index}">${["Fácil", "Médio", "Difícil"][index]} ${count}</span>`).join("")}</span>`
      : "";

    card.innerHTML = `
      <span class="subject-icon" aria-hidden="true">${ICONS[theme.icon]}</span>
      <span class="subject-info">
        <strong>${name}</strong>
        ${detail ? `<small>${detail}</small>` : ""}
      </span>
      <span class="subject-meta">
        <span>${plural(stats.total, "questão", "questões")}</span>
        <span>${plural(stats.chapters, "capítulo", "capítulos")}</span>
      </span>
      ${compact ? "" : levelsMarkup}
      <span class="subject-go" aria-hidden="true">${compact ? "→" : "Praticar →"}</span>`;
    card.addEventListener("click", () => openSubject(subject));
    return card;
  }

  function renderSubjects() {
    const subjects = unique(questions.map((q) => q.materia));
    const targets = [
      [document.querySelector("#portal-subjects"), false],
      [document.querySelector("#home-subjects"), true],
    ];
    targets.forEach(([container, compact]) => {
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

  function openSubject(subject) {
    setView("portal", { push: true });
    const selector = `.subject-button[data-subject="${CSS.escape(subject)}"]`;
    document.querySelector(selector)?.click();
    startButton.click();
  }

  /* ---------- Vistas ---------- */
  let currentView = null;

  function setView(view, { push = false, hash = view === "portal" ? "#portal" : "#inicio" } = {}) {
    const isPortal = view === "portal";
    homeView.hidden = isPortal;
    portalView.hidden = !isPortal;
    document.body.dataset.view = view;
    document.querySelectorAll(".nav-portal").forEach((link) => {
      if (isPortal) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
    if (push && location.hash !== hash) history.pushState({ view }, "", hash);
    if (currentView !== view) window.scrollTo({ top: 0 });
    currentView = view;
    closeMenu();
  }

  function scrollToSection(id) {
    const target = id && id !== "inicio" ? document.getElementById(id) : null;
    if (target) {
      const offset = header.offsetHeight + 8;
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset, behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function routeFromHash({ initial = false } = {}) {
    const id = location.hash.replace("#", "");
    if (id === "portal") return setView("portal");
    if (id && document.getElementById(id) && homeView.contains(document.getElementById(id))) {
      setView("inicio");
      requestAnimationFrame(() => scrollToSection(id));
      return;
    }
    if (initial && !welcomeScreen.classList.contains("is-active")) {
      // Há um quiz salvo em andamento: leva direto ao portal.
      setView("portal");
      history.replaceState({ view: "portal" }, "", "#portal");
      return;
    }
    setView("inicio");
  }

  document.addEventListener("click", (event) => {
    const link = event.target.closest("[data-route]");
    if (!link) return;
    event.preventDefault();
    const route = link.dataset.route;
    const id = (link.getAttribute("href") || "").replace("#", "");
    if (route === "portal") {
      setView("portal", { push: true });
      if (link.hasAttribute("data-footer-performance")) {
        document.querySelector("[data-open-performance]")?.click();
      }
      return;
    }
    setView("inicio", { push: true, hash: `#${id || "inicio"}` });
    requestAnimationFrame(() => scrollToSection(id));
  });

  window.addEventListener("popstate", () => routeFromHash());

  document.querySelectorAll("[data-open-setup]").forEach((button) => {
    button.addEventListener("click", () => startButton.click());
  });

  /* ---------- Abas do portal acompanham a tela ativa ---------- */
  const tabFor = { "welcome-screen": "hub", "setup-screen": "setup", "performance-screen": "performance" };
  const tabs = [...document.querySelectorAll("[data-portal-tab]")];
  function syncTabs() {
    const active = screens.find((screen) => screen.classList.contains("is-active"));
    const current = active ? tabFor[active.id] : null;
    tabs.forEach((tab) => {
      const selected = tab.dataset.portalTab === current;
      tab.classList.toggle("is-active", selected);
      tab.setAttribute("aria-selected", String(selected));
    });
  }
  const observer = new MutationObserver(syncTabs);
  screens.forEach((screen) => observer.observe(screen, { attributes: true, attributeFilter: ["class"] }));

  /* ---------- Menu no celular ---------- */
  function closeMenu() {
    header.classList.remove("menu-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Abrir menu");
  }
  navToggle.addEventListener("click", () => {
    const open = !header.classList.contains("menu-open");
    header.classList.toggle("menu-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  /* ---------- Sombra do cabeçalho ao rolar ---------- */
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });

  const year = document.querySelector("#footer-year");
  if (year) year.textContent = String(new Date().getFullYear());

  renderSubjects();
  syncTabs();
  routeFromHash({ initial: true });
  onScroll();
})();

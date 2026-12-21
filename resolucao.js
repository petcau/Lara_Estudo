/* Decola ENEM — resolução passo a passo.
   Mostra os passos escritos da questão e anima a figura:
   os valores usados em cada passo são destacados no desenho. */
(() => {
  const button = document.querySelector("#solution-button");
  const dialog = document.querySelector("#solution-dialog");
  if (!button || !dialog) return;

  const title = document.querySelector("#solution-title");
  const figure = document.querySelector("#solution-figure");
  const text = document.querySelector("#solution-text");
  const math = document.querySelector("#solution-math");
  const counter = document.querySelector("#solution-counter");
  const progressBar = document.querySelector("#solution-progress-bar");
  const previousButton = document.querySelector("#solution-prev");
  const nextButton = document.querySelector("#solution-next");
  const closeButton = document.querySelector("#solution-close");
  const questionText = document.querySelector("#question-text");

  let steps = [];
  let stepIndex = 0;

  const currentQuestion_ = () => (typeof quizQuestions !== "undefined" && typeof currentQuestion !== "undefined"
    ? quizQuestions[currentQuestion]
    : null);
  const hasResolution = (question) => Boolean(question?.passosResolucao?.length);

  /* ---------- Passos ---------- */
  // Cada passo escrito da questão (resolucao no banco) vira uma tela; as contas se acumulam.
  function buildSteps(question) {
    const accumulated = [];
    return (question.passosResolucao || []).map((step) => {
      if (step.expressao) accumulated.push(step.expressao);
      return {
        title: step.titulo,
        narrative: step.explicacao,
        lines: [...accumulated],
        focus: step.foco || step.expressao || step.explicacao,
        newLine: Boolean(step.expressao),
        final: Boolean(step.final),
        answer: step.answer,
        visualState: step.estadoVisual,
        figureLabel: step.rotuloFigura,
      };
    });
  }

  /* ---------- Figura com destaques ---------- */
  function figureMarkup(question, step = {}) {
    if (question.diagrama && typeof createGeometryQuestionDiagram === "function") {
      return createGeometryQuestionDiagram({ ...question.diagrama, ...(step.visualState ? { estado: step.visualState } : {}) });
    }
    if (question.visualGeometria && typeof createGeometryWorkedDiagram === "function") return createGeometryWorkedDiagram(question.visualGeometria, 0, question, true);
    return "";
  }

  function renderFigure(question, step) {
    const state = step.visualState || "default";
    const markup = figureMarkup(question, step);
    figure.innerHTML = markup;
    figure.hidden = !markup;
    figure.dataset.visualState = state;
    figure.classList.remove("is-step-change");
    void figure.offsetWidth;
    figure.classList.add("is-step-change");
  }

  const normalize = (value) => String(value).replace(/\s+/g, " ").replace(",", ".").trim().toLowerCase();

  function tokensOf(source) {
    const found = String(source).match(/\d+(?:[.,]\d+)?\s?(?:°|cm²|cm³|cm|m²|m³|dm³|m|L|%)?/g) || [];
    return found.map((token) => normalize(token)).filter((token) => token.length > 0);
  }

  function highlightFigure(step) {
    const labels = [...figure.querySelectorAll("svg text")];
    labels.forEach((node) => {
      node.classList.remove("is-active", "is-answer");
      if (node.dataset.original !== undefined) node.textContent = node.dataset.original;
    });
    const tokens = tokensOf(step.focus);
    labels.forEach((node) => {
      const content = normalize(node.textContent);
      const isUnknown = /^(x|\?|.*= ?\?)$/.test(content) || content.includes("?");
      if ((step.unknown || step.final) && isUnknown) node.classList.add("is-active");
      else if (tokens.some((token) => token && (content === token || content.includes(token)))) node.classList.add("is-active");
    });
    // rotuloFigura dá o valor do rótulo quando ele não é a resposta; false mantém o rótulo.
    const value = step.figureLabel ?? step.answer;
    if (step.final && value && value.length <= 12) {
      labels.forEach((node) => {
        const content = node.textContent.trim();
        if (content === "x" || content === "?") {
          node.dataset.original = content;
          node.textContent = `${content} = ${value}`;
          if (value === step.answer) node.classList.add("is-answer");
        }
      });
    }
  }

  /* ---------- Exibição ---------- */
  function render() {
    const step = steps[stepIndex];
    renderFigure(currentQuestion_(), step);
    title.textContent = step.title;
    text.textContent = step.narrative;
    math.replaceChildren();
    step.lines.forEach((line, index) => {
      const row = document.createElement("div");
      const isLast = index === step.lines.length - 1;
      row.className = "solution-line";
      if (isLast && step.newLine) row.classList.add("is-new");
      if (isLast && step.final) row.classList.add("is-final");
      if (isLast && step.growing) {
        const parts = line.split(/\s=\s/);
        const known = parts.slice(0, -1).join(" = ");
        const fresh = document.createElement("span");
        fresh.className = "solution-fresh";
        fresh.textContent = ` = ${parts[parts.length - 1]}`;
        row.append(document.createTextNode(known), fresh);
        row.classList.remove("is-new");
      } else {
        row.textContent = line;
      }
      math.appendChild(row);
    });
    counter.textContent = `Passo ${stepIndex + 1} de ${steps.length}`;
    progressBar.style.width = `${((stepIndex + 1) / steps.length) * 100}%`;
    previousButton.disabled = stepIndex === 0;
    nextButton.textContent = stepIndex === steps.length - 1 ? "Concluir ✓" : "Próximo passo →";
    highlightFigure(step);
  }

  function open() {
    const question = currentQuestion_();
    if (!hasResolution(question)) return;
    steps = buildSteps(question);
    stepIndex = 0;
    figure.replaceChildren();
    delete figure.dataset.visualState;
    dialog.hidden = false;
    document.body.classList.add("solution-open");
    render();
    nextButton.focus();
  }

  function close() {
    dialog.hidden = true;
    document.body.classList.remove("solution-open");
    button.focus();
  }

  function go(delta) {
    const target = stepIndex + delta;
    if (target >= steps.length) return close();
    if (target < 0) return;
    stepIndex = target;
    render();
  }

  button.addEventListener("click", open);
  closeButton.addEventListener("click", close);
  previousButton.addEventListener("click", () => go(-1));
  nextButton.addEventListener("click", () => go(1));
  dialog.addEventListener("click", (event) => { if (event.target === dialog) close(); });
  document.addEventListener("keydown", (event) => {
    if (dialog.hidden) return;
    if (event.key === "Escape") close();
    if (event.key === "ArrowRight") go(1);
    if (event.key === "ArrowLeft") go(-1);
  });

  // Mostra o botão quando existe uma resolução própria e fecha a janela ao trocar de questão.
  function sync() {
    button.hidden = !hasResolution(currentQuestion_());
    if (!dialog.hidden) close();
  }
  if (questionText) new MutationObserver(sync).observe(questionText, { childList: true, characterData: true, subtree: true });
  sync();

  window.decolaResolucao = { buildSteps };
})();

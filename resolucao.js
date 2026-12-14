/* Decola ENEM — resolução passo a passo das questões de cálculo.
   Monta os passos a partir da explicação da questão e anima a figura:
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
  const hasResolution = (question) => Boolean(question && (question.passosResolucao?.length || question.resolucao || question.tipo === "Cálculos" || question.calculo));

  /* ---------- Montagem dos passos ---------- */
  function splitSentences(explanation) {
    return String(explanation || "")
      .split(/(?<=[.!?])\s+(?=[A-ZÀ-Ú0-9(−-])/)
      .map((sentence) => sentence.trim().replace(/\.$/, ""))
      .filter(Boolean);
  }

  // Separa a frase em parte narrativa e expressão matemática.
  function splitNarrativeAndMath(sentence) {
    if (!sentence.includes("=")) return { narrative: sentence, expression: "" };
    const colon = sentence.indexOf(":");
    if (colon > 0 && colon < sentence.indexOf("=")) {
      return { narrative: sentence.slice(0, colon).trim(), expression: sentence.slice(colon + 1).trim() };
    }
    // Onde começa a conta: número, parêntese, função como n(n…) ou variável seguida de operador.
    const mathStart = (words) => words.findIndex((word, index) => {
      const clean = word.replace(/[,;]$/, "");
      if (/^[(\d]/.test(clean)) return true;
      if (/^[A-Za-z]{1,3}\(/.test(clean)) return true;
      return /^[A-Za-z]{1,3}$/.test(clean) && /^[=+−×÷·\-]$/.test(words[index + 1] || "");
    });
    const words = sentence.split(/\s+/);
    const start = mathStart(words);
    // "Volume = 50 × 30 × 20 …" → texto "Volume" e conta "50 × 30 × 20 …"
    let narrative = start <= 0 ? "" : words.slice(0, start).join(" ").replace(/[,]$/, "").replace(/\s*=$/, "");
    let expression = start <= 0 ? sentence : words.slice(start).join(" ");
    // "n = 10: 10 × 7 ÷ 2 = 35" → a substituição vai para o texto e a conta fica na linha.
    const substitution = expression.match(/^([^:]+=[^:]+):\s*(.+)$/);
    if (substitution) {
      narrative = `${narrative} ${substitution[1]}`.trim();
      expression = substitution[2];
    }
    // "Como o total é 360°, falta 360° − 270° = 90°" → texto "Como o total é 360°, falta" e conta "360° − 270° = 90°".
    const leading = expression.match(/^([^=,]+),\s+(.+=.+)$/);
    if (leading) {
      const rest = leading[2].split(/\s+/);
      const restStart = Math.max(mathStart(rest), 0);
      narrative = `${narrative} ${leading[1]}, ${rest.slice(0, restStart).join(" ")}`.trim();
      expression = rest.slice(restStart).join(" ");
    }
    // Conectivo sozinho ("Se", "Como") volta para dentro da conta: "Como 1 dm³ = 1 L, então …".
    if (/^(se|como)$/i.test(narrative)) {
      expression = `${narrative} ${expression}`;
      narrative = "Raciocine:";
    }
    return { narrative, expression };
  }

  // Texto padrão do primeiro passo de uma conta, conforme o tipo de linha.
  function defaultNarrative(partial) {
    const hasNumber = /\d/.test(partial.replace(/\/2|÷ 2|²|³/g, ""));
    const isFormula = /base|altura|lado|aresta|π|Dd|D × d|\(B \+ b\)|\(n − [23]\)|n\(n/.test(partial);
    if (/(^|[^a-z])\d*x\b/i.test(partial) && /\d/.test(partial)) return "Monte a equação:";
    if (isFormula) return "Escreva a fórmula:";
    if (!hasNumber) return "Escreva a relação:";
    if (/^[A-Z]\s=/.test(partial)) return "Substitua na fórmula:";
    // Igualdade sem operação ("1 L = 1.000 cm³", "75% = 0,75") é uma equivalência a lembrar.
    if (!/[+−×÷]|\s\/\s/.test(partial)) return "Lembre que:";
    return "Calcule:";
  }

  // Uma igualdade encadeada vira vários passos: cada "=" aparece em um passo.
  function progressiveParts(expression) {
    if (/\s(e|ou)\s|,\s|;/.test(expression)) return [expression];
    const parts = expression.split(/\s=\s/);
    if (parts.length < 3) return [expression];
    const result = [];
    for (let end = 2; end <= parts.length; end += 1) result.push(parts.slice(0, end).join(" = "));
    return result;
  }

  function buildSteps(question) {
    if (Array.isArray(question.passosResolucao) && question.passosResolucao.length) {
      const accumulated = [];
      return question.passosResolucao.map((step) => {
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
    const answer = question.alternativas[question.correta];
    const built = [{
      title: "Entenda o que é pedido",
      narrative: question.pergunta,
      lines: [],
      focus: question.pergunta,
      unknown: true,
    }];
    const lines = [];
    const solved = {};
    const context = { last: NaN, values: [], deg: false };
    const engine = window.decolaCalculo;
    // Frase que continua a conta em palavras ("Dividindo por 1.000, obtemos 30 L") vira passo de cálculo.
    const tryFollowUp = (text, intro) => {
      const next = engine ? engine.followUp(text, context) : null;
      if (!next) return false;
      const group = [];
      next.steps.forEach((step, index) => {
        group.push(step.expr);
        built.push({ title: "Calcule", narrative: index === 0 && intro ? `${intro} ${step.narrative}` : step.narrative, lines: [...lines, ...group], focus: step.expr, newLine: true });
      });
      lines.push(group[group.length - 1]);
      context.last = next.value;
      context.values.push(next.value);
      return true;
    };
    splitSentences(question.resolucao || question.explicacao).forEach((sentence) => {
      const { narrative, expression } = splitNarrativeAndMath(sentence);
      if (!expression) {
        if (tryFollowUp(sentence, null)) return;
        built.push({ title: "A ideia que resolve", narrative: sentence, lines: [...lines], focus: sentence });
        return;
      }
      // Conta mostrada operação por operação (equações e contas numéricas).
      const expanded = engine ? engine.expandMath(expression, solved, narrative) : null;
      if (expanded && expanded.skip) return;
      if (!(expanded && expanded.steps && expanded.steps.length) && tryFollowUp(expression, narrative ? `${narrative.replace(/[:.,]$/, "")}:` : null)) return;
      if (expanded && expanded.steps && expanded.steps.length) {
        if (expanded.solved) solved[expanded.solved.v] = expanded.solved.value;
        if (Number.isFinite(expanded.value)) {
          context.last = expanded.value;
          context.values.push(expanded.value);
          context.deg = Boolean(expanded.deg);
        }
        const title = expanded.solved && !expanded.arithmetic ? "Resolva a equação" : built.length === 1 ? "Monte o cálculo" : "Calcule";
        const group = [];
        const intro = narrative && narrative !== "Raciocine:" ? `${narrative.replace(/[:.,]$/, "")}:` : null;
        if (expanded.start) {
          group.push(expanded.start);
          built.push({ title, narrative: intro || (expanded.arithmetic ? "Calcule:" : expanded.solved ? "Monte a equação:" : defaultNarrative(expanded.start)), lines: [...lines, ...group], focus: expanded.start, newLine: true });
        }
        expanded.steps.forEach((step, index) => {
          group.push(step.expr);
          built.push({
            title,
            narrative: index === 0 && !expanded.start && intro ? `${intro} ${step.narrative}` : step.narrative,
            lines: [...lines, ...group],
            focus: step.expr,
            newLine: true,
          });
        });
        lines.push(group[group.length - 1]);
        return;
      }
      progressiveParts(expression).forEach((partial, index, all) => {
        const current = [...lines, partial];
        built.push({
          title: built.length === 1 ? "Monte o cálculo" : "Calcule",
          narrative: index === 0
            ? (narrative ? `${narrative.replace(/[:.,]$/, "")}:` : defaultNarrative(partial))
            : "Continue a conta:",
          lines: current,
          focus: partial,
          newLine: true,
          growing: index > 0,
        });
        if (index === all.length - 1) lines.push(partial);
      });
    });
    built.push({
      title: "Resposta",
      narrative: "Confira o resultado com as alternativas.",
      lines: [...lines, `Resposta: ${answer}`],
      focus: answer,
      newLine: true,
      final: true,
      answer,
    });
    return built;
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

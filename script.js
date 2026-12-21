const screens = document.querySelectorAll(".screen");
const welcomeScreen = document.querySelector("#welcome-screen");
const resumeQuizButton = document.querySelector("#resume-quiz-button");
const setupScreen = document.querySelector("#setup-screen");
const emptyScreen = document.querySelector("#empty-screen");
const quizScreen = document.querySelector("#quiz-screen");
const resultScreen = document.querySelector("#result-screen");
const performanceScreen = document.querySelector("#performance-screen");
const provasScreen = document.querySelector("#provas-screen");
const startButton = document.querySelector("#start-button");
const beginQuizButton = document.querySelector("#begin-quiz-button");
const provaNameInput = document.querySelector("#prova-name");
const saveProvaButton = document.querySelector("#save-prova-button");
const provaSaveHint = document.querySelector("#prova-save-hint");
const materialStatus = document.querySelector("#material-status");
const subjectOptions = document.querySelector("#subject-options");
const chapterOptions = document.querySelector("#chapter-options");
const difficultyField = document.querySelector("#difficulty-field");
const difficultyButtons = document.querySelectorAll("[data-difficulty]");
const typeField = document.querySelector("#type-field");
const typeButtons = document.querySelectorAll("[data-question-type]");
const availableCount = document.querySelector("#available-count");
const amountButtons = document.querySelectorAll("[data-amount]");
const questionCounter = document.querySelector("#question-counter");
const correctCount = document.querySelector("#correct-count");
const wrongCount = document.querySelector("#wrong-count");
const progressBar = document.querySelector("#progress-bar");
const questionSubject = document.querySelector("#question-subject");
const questionDifficulty = document.querySelector("#question-difficulty");
const questionType = document.querySelector("#question-type");
const questionChapter = document.querySelector("#question-chapter");
const questionContent = document.querySelector("#question-content");
const sourceText = document.querySelector("#source-text");
const sourceTextContent = document.querySelector("#source-text-content");
const questionText = document.querySelector("#question-text");
const questionGeometry = document.querySelector("#question-geometry");
const answerList = document.querySelector("#answer-list");
const feedback = document.querySelector("#feedback");
const nextButton = document.querySelector("#next-button");
const learnButton = document.querySelector("#learn-button");
const closeLearnButton = document.querySelector("#close-learn-button");
const learnPanel = document.querySelector("#learn-panel");
const learnKicker = document.querySelector("#learn-kicker");
const learnTitle = document.querySelector("#learn-title");
const learnIntro = document.querySelector("#learn-intro");
const learnIllustration = document.querySelector("#learn-illustration");
const learnSections = document.querySelector("#learn-sections");
const scoreValue = document.querySelector("#score-value");
const wrongScoreValue = document.querySelector("#wrong-score-value");
const resultMessage = document.querySelector("#result-message");
const restartButton = document.querySelector("#restart-button");
const performanceSubjects = document.querySelector("#performance-subjects");
const performanceAnswered = document.querySelector("#performance-answered");
const performanceTotal = document.querySelector("#performance-total");
const performanceCorrect = document.querySelector("#performance-correct");
const performanceWrong = document.querySelector("#performance-wrong");
const performanceRate = document.querySelector("#performance-rate");
const performanceAttempts = document.querySelector("#performance-attempts");
const performanceContentFilter = document.querySelector("#performance-content-filter");
const performanceStatusFilter = document.querySelector("#performance-status-filter");
const performanceSearch = document.querySelector("#performance-search");
const performanceListTitle = document.querySelector("#performance-list-title");
const performanceVisibleCount = document.querySelector("#performance-visible-count");
const performanceQuestionList = document.querySelector("#performance-question-list");
const performanceEmpty = document.querySelector("#performance-empty");

const ALL = "__all";
const PORTUGUESE_SUBJECT = "Português — 8º ano";
const GEOMETRY_SUBJECT = "Geometria — 8º ano";
const STORAGE_KEY = "estuda-plus-quiz-progress-v1";
const PERFORMANCE_STORAGE_KEY = "estuda-plus-question-performance-v1";
let selectedSubject = ALL;
// Matérias marcadas (pode ser mais de uma). selectedSubject guarda a matéria quando só uma está marcada.
let selectedSubjects = new Set(unique(perguntas.map((question) => question.materia)));
let selectedChapters = new Set();
let selectedContentKeys = new Set();
let selectedDifficulty = ALL;
let selectedQuestionType = ALL;
let selectedAmount = "all";
let quizQuestions = [];
let currentQuestion = 0;
let selectedAnswer = null;
let score = 0;
let wrongAnswers = 0;
let answerConfirmed = false;
let selectedPerformanceSubject = unique(perguntas.map((question) => question.materia))[0] || "";
let performanceData = loadPerformanceData();

function showScreen(screen) {
  screens.forEach((item) => item.classList.remove("is-active"));
  screen.classList.add("is-active");
  if (screen === welcomeScreen) updateResumeQuizButton();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Nome da matéria na tela, sem a série ("Geometria — 8º ano" → "Geometria").
function displaySubject(subject) {
  return String(subject).replace(/\s*—\s*\d+º\s*ano$/i, "");
}

function unique(values) {
  return [...new Set(values)];
}

function addOption(select, value, label) {
  const option = document.createElement("option");
  option.value = value;
  option.textContent = label;
  select.appendChild(option);
}

function getQuestionPerformanceId(question) {
  // Usa a classificação original do livro: o histórico salvo continua valendo após a reorganização ENEM.
  return question.chaves?.desempenho || question.id || [
    question.materia,
    question.capituloLivro || question.capitulo,
    question.conteudoLivro || question.conteudo,
    question.pergunta,
  ].join("|||");
}

function getQuestionStorageId(question) {
  // No banco, a questão traz a chave usada nas provas já salvas; ela não muda se o enunciado for corrigido.
  return question.chaves?.prova || question.id || question.pergunta;
}

function loadPerformanceData() {
  try {
    const saved = JSON.parse(localStorage.getItem(PERFORMANCE_STORAGE_KEY));
    if (saved?.version === 1 && saved.questions && typeof saved.questions === "object") {
      return saved;
    }
  } catch {
    // Um histórico inválido é substituído por uma estrutura vazia.
  }

  return { version: 1, questions: {} };
}

function savePerformanceData() {
  try {
    localStorage.setItem(PERFORMANCE_STORAGE_KEY, JSON.stringify(performanceData));
  } catch {
    // O quiz continua funcionando mesmo se o navegador bloquear o armazenamento local.
  }
}

function getQuestionPerformance(question) {
  return performanceData.questions[getQuestionPerformanceId(question)] || {
    attempts: 0,
    correct: 0,
    wrong: 0,
    lastCorrect: null,
    lastAnsweredAt: null,
  };
}

// Desempenho de uma prova específica (aba Minha altitude aberta pelo botão "Desempenho").
let performanceProvaId = null;

function getPerformanceProva() {
  return performanceProvaId ? loadProvas().find((prova) => prova.id === performanceProvaId) || null : null;
}

function getStatsFor(question) {
  const prova = getPerformanceProva();
  if (!prova) return getQuestionPerformance(question);
  const result = prova.respostas?.[getQuestionStorageId(question)];
  if (result === undefined) return { attempts: 0, correct: 0, wrong: 0, lastCorrect: null, lastAnsweredAt: null };
  return { attempts: 1, correct: result ? 1 : 0, wrong: result ? 0 : 1, lastCorrect: result, lastAnsweredAt: null };
}

// Guarda acerto/erro da questão dentro da prova salva.
function recordProvaAnswer(question, isCorrect) {
  if (!activeProvaId) return;
  const provas = loadProvas();
  const prova = provas.find((item) => item.id === activeProvaId);
  if (!prova) return;
  prova.respostas = { ...(prova.respostas || {}), [getQuestionStorageId(question)]: isCorrect };
  storeProvas(provas);
}

function recordQuestionPerformance(question, isCorrect) {
  recordProvaAnswer(question, isCorrect);
  // Só grava no navegador quando a prova foi salva com nome.
  if (!activeProvaId) return;
  const id = getQuestionPerformanceId(question);
  const current = getQuestionPerformance(question);
  performanceData.questions[id] = {
    attempts: current.attempts + 1,
    correct: current.correct + (isCorrect ? 1 : 0),
    wrong: current.wrong + (isCorrect ? 0 : 1),
    lastCorrect: isCorrect,
    lastAnsweredAt: new Date().toISOString(),
  };
  savePerformanceData();
}

function getPerformanceStatus(stats) {
  if (!stats.attempts) return "unanswered";
  const rate = stats.correct / stats.attempts;
  if (rate >= 0.8) return "mastered";
  if (rate < 0.6) return "review";
  return "practicing";
}

function getPerformanceStatusLabel(status) {
  return {
    unanswered: "Não respondida",
    mastered: "Bom desempenho",
    review: "Precisa revisar",
    practicing: "Em progresso",
  }[status];
}

function createPerformanceSubjectButtons() {
  const subjects = unique(perguntas.map((question) => question.materia));
  if (!subjects.includes(selectedPerformanceSubject)) {
    selectedPerformanceSubject = subjects[0] || "";
  }

  performanceSubjects.replaceChildren();
  subjects.forEach((subject) => {
    const button = document.createElement("button");
    const isSelected = subject === selectedPerformanceSubject;
    button.type = "button";
    button.textContent = displaySubject(subject);
    button.dataset.performanceSubject = subject;
    button.classList.toggle("is-selected", isSelected);
    button.setAttribute("role", "radio");
    button.setAttribute("aria-checked", String(isSelected));
    button.addEventListener("click", () => {
      selectedPerformanceSubject = subject;
      performanceContentFilter.value = ALL;
      createPerformanceSubjectButtons();
      populatePerformanceContents();
      renderPerformance();
    });
    performanceSubjects.appendChild(button);
  });
}

function populatePerformanceContents() {
  const questions = getPerformanceQuestions();
  const previousValue = performanceContentFilter.value || ALL;
  performanceContentFilter.replaceChildren();
  addOption(performanceContentFilter, ALL, "Todos os conteúdos");
  unique(questions.map((question) => question.conteudo)).forEach((content) => {
    addOption(performanceContentFilter, content, content);
  });
  performanceContentFilter.value = [...performanceContentFilter.options]
    .some((option) => option.value === previousValue) ? previousValue : ALL;
}

function createMetric(label, value, modifier = "") {
  const metric = document.createElement("div");
  metric.className = `question-metric ${modifier}`.trim();
  const strong = document.createElement("strong");
  const span = document.createElement("span");
  strong.textContent = value;
  span.textContent = label;
  metric.append(strong, span);
  return metric;
}

function createPerformanceQuestionCard(question) {
  const stats = getStatsFor(question);
  const rate = stats.attempts ? Math.round((stats.correct / stats.attempts) * 100) : 0;
  const status = getPerformanceStatus(stats);
  const card = document.createElement("article");
  card.className = "performance-question-card";

  const top = document.createElement("div");
  top.className = "performance-question-top";
  const taxonomy = document.createElement("div");
  taxonomy.className = "performance-question-taxonomy";
  [question.capitulo, question.conteudo].forEach((text) => {
    const span = document.createElement("span");
    span.textContent = text;
    taxonomy.appendChild(span);
  });
  if (question.dificuldade) {
    const difficulty = document.createElement("span");
    difficulty.className = "performance-difficulty";
    difficulty.dataset.level = question.dificuldade;
    difficulty.textContent = question.dificuldade;
    taxonomy.appendChild(difficulty);
  }
  const statusBadge = document.createElement("strong");
  statusBadge.className = "performance-status";
  statusBadge.dataset.status = status;
  statusBadge.textContent = getPerformanceStatusLabel(status);
  if (performanceProvaId) {
    statusBadge.textContent = stats.attempts ? (stats.correct ? "Acertou" : "Errou") : "Não respondida";
  }
  top.append(taxonomy, statusBadge);

  const title = document.createElement("h4");
  title.textContent = question.pergunta;

  const metrics = document.createElement("div");
  metrics.className = "question-metrics";
  metrics.append(
    createMetric("tentativas", stats.attempts),
    createMetric("acertos", stats.correct, "question-metric--correct"),
    createMetric("erros", stats.wrong, "question-metric--wrong"),
    createMetric("aproveitamento", `${rate}%`, "question-metric--rate"),
  );

  const rateBar = document.createElement("div");
  rateBar.className = "question-rate-bar";
  rateBar.setAttribute("aria-label", `${rate}% de aproveitamento`);
  const rateFill = document.createElement("span");
  rateFill.style.width = `${rate}%`;
  rateBar.appendChild(rateFill);

  const details = document.createElement("details");
  details.className = "performance-answer-details";
  const summary = document.createElement("summary");
  summary.textContent = "Ver resposta e explicação";
  const correctAnswer = document.createElement("p");
  const correctLabel = document.createElement("strong");
  correctLabel.textContent = "Resposta correta: ";
  correctAnswer.append(correctLabel, document.createTextNode(question.alternativas[question.correta]));
  const explanation = document.createElement("p");
  explanation.textContent = question.explicacao;
  details.append(summary, correctAnswer, explanation);

  card.append(top, title, metrics, rateBar, details);
  return card;
}

function getPerformanceQuestions() {
  const prova = getPerformanceProva();
  if (prova) return questionsFromIds(prova.questionIds) || [];
  return perguntas.filter((question) => question.materia === selectedPerformanceSubject);
}

// Faixa "Desempenho da prova…" e abas de matéria, conforme o modo.
function updatePerformanceMode() {
  const prova = getPerformanceProva();
  if (performanceProvaId && !prova) performanceProvaId = null;
  const banner = document.querySelector("#performance-prova");
  performanceSubjects.hidden = Boolean(prova);
  if (!banner) return;
  banner.hidden = !prova;
  if (prova) {
    banner.querySelector(".performance-prova-name").textContent = prova.nome;
    banner.querySelector(".performance-prova-meta").textContent = `${prova.descricao} · salva em ${formatProvaDate(prova.criadaEm)}`;
  }
}

function renderPerformance() {
  performanceData = loadPerformanceData();
  updatePerformanceMode();
  const prova = getPerformanceProva();
  const subjectQuestions = getPerformanceQuestions();
  const subjectStats = subjectQuestions.map((question) => getStatsFor(question));
  const answered = subjectStats.filter((stats) => stats.attempts > 0).length;
  const attempts = subjectStats.reduce((total, stats) => total + stats.attempts, 0);
  const correct = subjectStats.reduce((total, stats) => total + stats.correct, 0);
  const wrong = subjectStats.reduce((total, stats) => total + stats.wrong, 0);
  const rate = attempts ? Math.round((correct / attempts) * 100) : 0;

  performanceAnswered.textContent = answered;
  performanceTotal.textContent = `de ${subjectQuestions.length} questões`;
  performanceCorrect.textContent = correct;
  performanceWrong.textContent = wrong;
  performanceRate.textContent = `${rate}%`;
  performanceAttempts.textContent = `${attempts} ${attempts === 1 ? "tentativa" : "tentativas"}`;
  performanceListTitle.textContent = prova ? prova.nome : displaySubject(selectedPerformanceSubject);

  const normalizedSearch = performanceSearch.value.trim().toLocaleLowerCase("pt-BR");
  const filtered = subjectQuestions.filter((question) => {
    const stats = getStatsFor(question);
    const status = getPerformanceStatus(stats);
    const contentMatches = performanceContentFilter.value === ALL
      || question.conteudo === performanceContentFilter.value;
    const statusMatches = performanceStatusFilter.value === ALL
      || (performanceStatusFilter.value === "answered" && stats.attempts > 0)
      || status === performanceStatusFilter.value;
    const searchableText = `${question.pergunta} ${question.conteudo} ${question.capitulo}`
      .toLocaleLowerCase("pt-BR");
    return contentMatches && statusMatches && searchableText.includes(normalizedSearch);
  });

  performanceVisibleCount.textContent = `${filtered.length} ${filtered.length === 1 ? "questão" : "questões"}`;
  performanceQuestionList.replaceChildren(...filtered.map(createPerformanceQuestionCard));
  performanceEmpty.hidden = filtered.length > 0;
}

// Abre Minha altitude mostrando só a prova escolhida.
function openProvaPerformance(id) {
  performanceProvaId = id;
  performanceContentFilter.value = ALL;
  performanceStatusFilter.value = ALL;
  performanceSearch.value = "";
  populatePerformanceContents();
  renderPerformance();
  showScreen(performanceScreen);
}

function openPerformance() {
  performanceProvaId = null;
  createPerformanceSubjectButtons();
  populatePerformanceContents();
  renderPerformance();
  showScreen(performanceScreen);
}

// Matérias por área do ENEM, com caixas de seleção (dá para marcar mais de uma).
// Matérias ainda sem questões aparecem desativadas.
function populateSubjects() {
  const subjects = unique(perguntas.map((question) => question.materia));
  const normalizeName = (text) => String(text).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const findSubject = (name) => subjects.find((subject) => normalizeName(displaySubject(subject)) === normalizeName(name));
  const used = new Set();

  const createChoice = (value, label, available = true) => {
    const choice = document.createElement("label");
    const checkbox = document.createElement("input");
    const text = document.createElement("span");
    choice.className = "subject-button subject-choice";
    checkbox.type = "checkbox";
    text.textContent = label;
    choice.append(checkbox, text);
    if (!available) {
      checkbox.disabled = true;
      choice.classList.add("is-unavailable");
      choice.title = "Ainda sem questões";
      return choice;
    }
    checkbox.dataset.subject = value;
    checkbox.addEventListener("change", () => {
      if (value === ALL) {
        selectedSubjects = new Set(checkbox.checked ? subjects : []);
      } else if (checkbox.checked) {
        selectedSubjects.add(value);
      } else {
        selectedSubjects.delete(value);
      }
      applySubjectSelection();
    });
    return choice;
  };

  const createGroup = (title, choices) => {
    const group = document.createElement("div");
    group.className = "subject-area";
    if (title) {
      const heading = document.createElement("span");
      heading.className = "subject-area-title";
      heading.textContent = title;
      group.appendChild(heading);
    }
    const row = document.createElement("div");
    row.className = "subject-area-options";
    row.append(...choices);
    group.appendChild(row);
    return group;
  };

  subjectOptions.replaceChildren();
  subjectOptions.classList.add("is-areas");
  subjectOptions.setAttribute("role", "group");
  subjectOptions.appendChild(createGroup("", [createChoice(ALL, "Todas as matérias")]));
  (window.AREAS_ENEM || []).forEach((area) => {
    const choices = area.materias.map(([name]) => {
      const subject = findSubject(name);
      if (!subject) return createChoice(null, name, false);
      used.add(subject);
      return createChoice(subject, displaySubject(subject));
    });
    subjectOptions.appendChild(createGroup(area.nome, choices));
  });
  const others = subjects.filter((subject) => !used.has(subject));
  if (others.length) {
    subjectOptions.appendChild(createGroup("Outras matérias", others.map((subject) => createChoice(subject, displaySubject(subject)))));
  }
  applySubjectSelection();
}

// Atualiza caixas, "Todas as matérias" (marcada, parcial ou vazia) e a matéria única.
function applySubjectSelection() {
  const subjects = unique(perguntas.map((question) => question.materia));
  selectedSubject = selectedSubjects.size === 1 ? [...selectedSubjects][0] : ALL;
  subjectOptions.querySelectorAll("input[data-subject]").forEach((checkbox) => {
    const value = checkbox.dataset.subject;
    if (value === ALL) {
      checkbox.checked = selectedSubjects.size === subjects.length;
      checkbox.indeterminate = selectedSubjects.size > 0 && selectedSubjects.size < subjects.length;
    } else {
      checkbox.checked = selectedSubjects.has(value);
    }
    checkbox.closest(".subject-choice").classList.toggle("is-selected", checkbox.checked);
  });
  populateChapters();
}

// Usado pelos cartões do portal: abre a montagem com só essa matéria marcada.
function selectOnlySubject(subject) {
  selectedSubjects = new Set(subject === ALL ? unique(perguntas.map((question) => question.materia)) : [subject]);
  applySubjectSelection();
}

function populateChapters() {
  // Capítulos só aparecem quando uma única matéria está escolhida.
  const chapterField = document.querySelector("#chapter-field");
  if (chapterField) chapterField.hidden = selectedSubject === ALL;
  const matchingQuestions = perguntas.filter((question) => selectedSubjects.has(question.materia));
  // Geometria segue a estrutura ENEM, inclusive os capítulos que ainda não têm questões.
  const structure = selectedSubject === GEOMETRY_SUBJECT ? window.estruturaGeometriaEnem : null;
  const chapters = structure
    ? structure.map((chapter) => chapter.nome)
    : unique(matchingQuestions.map((question) => question.capitulo));

  updateSubjectExtras(matchingQuestions);

  selectedContentKeys = new Set(matchingQuestions.map((question) => getContentKey(question)));
  chapterOptions.replaceChildren();
  chapterOptions.appendChild(createChapterChoice(ALL, "Todos os capítulos e conteúdos", true, true));

  const list = document.createElement("div");
  list.className = "chapter-list";
  chapters.forEach((chapter, index) => {
    const chapterQuestions = matchingQuestions.filter((question) => question.capitulo === chapter);
    const pending = structure
      ? structure[index].assuntos.map((subject) => subject.nome)
        .filter((name) => !chapterQuestions.some((question) => question.conteudo === name))
      : [];
    list.appendChild(chapterQuestions.length
      ? createChapterGroup(chapter, chapterQuestions, index, pending)
      : createPendingChapter(chapter, pending, index));
  });
  chapterOptions.appendChild(list);

  syncSelectedChapters();
}

function updateSubjectExtras(matchingQuestions) {
  const hasDifficulty = selectedSubject !== ALL
    && matchingQuestions.some((question) => Boolean(question.dificuldade));
  difficultyField.hidden = !hasDifficulty;

  const hasQuestionType = selectedSubject !== ALL
    && matchingQuestions.some((question) => Boolean(question.tipo));
  if (typeField) typeField.hidden = !hasQuestionType;
  if (!hasQuestionType) {
    selectedQuestionType = ALL;
    typeButtons.forEach((button) => {
      const isSelected = button.dataset.questionType === ALL;
      button.classList.toggle("is-selected", isSelected);
      button.setAttribute("aria-checked", String(isSelected));
    });
  }

  if (!hasDifficulty) {
    selectedDifficulty = ALL;
    difficultyButtons.forEach((button) => {
      const isSelected = button.dataset.difficulty === ALL;
      button.classList.toggle("is-selected", isSelected);
      button.setAttribute("aria-checked", String(isSelected));
    });
  }
}

function getContentKey(question) {
  return `${question.capitulo}|||${question.conteudo}`;
}

function formatQuestionCount(count) {
  return `${count} ${count === 1 ? "questão" : "questões"}`;
}

function createChapterChoice(value, label, checked, isAll = false) {
  const choice = document.createElement("label");
  const checkbox = document.createElement("input");
  const text = document.createElement("span");

  choice.className = "chapter-choice";
  choice.classList.toggle("chapter-choice--all", isAll);
  checkbox.type = "checkbox";
  checkbox.value = value;
  checkbox.checked = checked;
  checkbox.dataset.chapter = value;
  text.textContent = label;
  choice.append(checkbox, text);

  checkbox.addEventListener("change", () => {
    const scope = isAll ? chapterOptions : checkbox.closest(".chapter-group");
    scope.querySelectorAll("input[data-content-key]").forEach((item) => {
      item.checked = checkbox.checked;
    });
    syncSelectedChapters();
  });

  return choice;
}

// Capítulo com seus conteúdos: a seta expande e retrai a lista de conteúdos.
// Capítulo da estrutura que ainda não tem questões: aparece esmaecido, sem seleção.
function createPendingChapter(chapter, subjects, index) {
  const group = document.createElement("div");
  group.className = "chapter-group is-pending";
  const row = document.createElement("div");
  row.className = "chapter-row";
  const name = document.createElement("span");
  name.className = "chapter-choice";
  name.textContent = chapter;
  const listId = `chapter-contents-${index}`;
  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "chapter-toggle";
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-controls", listId);
  toggle.setAttribute("aria-label", `Mostrar assuntos de ${chapter}`);
  toggle.innerHTML = `<span class="chapter-count">0 questões</span><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 7.5 10 12.5 15 7.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  row.append(name, toggle);

  const contents = document.createElement("div");
  contents.className = "chapter-contents";
  contents.id = listId;
  contents.hidden = true;
  subjects.forEach((subject) => {
    const item = document.createElement("div");
    item.className = "content-choice is-pending";
    item.innerHTML = "<span></span><small>0 questões</small>";
    item.querySelector("span").textContent = subject;
    contents.appendChild(item);
  });
  toggle.addEventListener("click", () => {
    const open = contents.hidden;
    contents.hidden = !open;
    group.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  });
  group.append(row, contents);
  return group;
}

function createChapterGroup(chapter, chapterQuestions, index, pendingSubjects = []) {
  const group = document.createElement("div");
  group.className = "chapter-group";
  const row = document.createElement("div");
  row.className = "chapter-row";
  const listId = `chapter-contents-${index}`;

  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "chapter-toggle";
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-controls", listId);
  toggle.setAttribute("aria-label", `Mostrar conteúdos de ${chapter}`);
  toggle.innerHTML = `<span class="chapter-count"></span><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 7.5 10 12.5 15 7.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  toggle.querySelector(".chapter-count").textContent = formatQuestionCount(chapterQuestions.length);

  row.append(createChapterChoice(chapter, chapter, true), toggle);

  const contents = document.createElement("div");
  contents.className = "chapter-contents";
  contents.id = listId;
  contents.hidden = true;
  // Na estrutura ENEM, os assuntos seguem a ordem definida para o capítulo.
  const order = (window.estruturaGeometriaEnem || []).find((item) => item.nome === chapter)?.assuntos.map((subject) => subject.nome) || [];
  const rank = (content) => (order.includes(content) ? order.indexOf(content) : order.length);
  unique(chapterQuestions.map((question) => question.conteudo)).sort((a, b) => rank(a) - rank(b)).forEach((content) => {
    const total = chapterQuestions.filter((question) => question.conteudo === content).length;
    const choice = document.createElement("label");
    const checkbox = document.createElement("input");
    const text = document.createElement("span");
    const count = document.createElement("small");
    choice.className = "content-choice";
    checkbox.type = "checkbox";
    checkbox.checked = true;
    checkbox.dataset.contentKey = `${chapter}|||${content}`;
    text.textContent = content;
    count.textContent = formatQuestionCount(total);
    choice.append(checkbox, text, count);
    checkbox.addEventListener("change", syncSelectedChapters);
    contents.appendChild(choice);
  });

  pendingSubjects.forEach((subject) => {
    const item = document.createElement("div");
    item.className = "content-choice is-pending";
    item.innerHTML = `<span></span><small>0 questões</small>`;
    item.querySelector("span").textContent = subject;
    contents.appendChild(item);
  });

  // Assuntos com e sem questões ficam na ordem da estrutura.
  [...contents.children]
    .sort((first, second) => rank(first.querySelector("span").textContent) - rank(second.querySelector("span").textContent))
    .forEach((item) => contents.appendChild(item));

  toggle.addEventListener("click", () => {
    const open = contents.hidden;
    contents.hidden = !open;
    group.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", `${open ? "Ocultar" : "Mostrar"} conteúdos de ${chapter}`);
  });

  group.append(row, contents);
  return group;
}

// Atualiza a seleção a partir dos conteúdos marcados e ajusta as caixas de capítulo ("todos", "alguns", "nenhum").
function syncSelectedChapters() {
  const contentBoxes = [...chapterOptions.querySelectorAll("input[data-content-key]")];
  selectedContentKeys = new Set(contentBoxes.filter((box) => box.checked).map((box) => box.dataset.contentKey));

  const setState = (checkbox, boxes) => {
    if (!checkbox) return;
    const marked = boxes.filter((box) => box.checked).length;
    checkbox.checked = boxes.length > 0 && marked === boxes.length;
    checkbox.indeterminate = marked > 0 && marked < boxes.length;
  };

  selectedChapters = new Set();
  chapterOptions.querySelectorAll(".chapter-group").forEach((group) => {
    const boxes = [...group.querySelectorAll("input[data-content-key]")];
    const chapterBox = group.querySelector("input[data-chapter]");
    setState(chapterBox, boxes);
    if (boxes.some((box) => box.checked)) selectedChapters.add(chapterBox.value);
  });
  setState(chapterOptions.querySelector(`input[data-chapter="${ALL}"]`), contentBoxes);
  updateAvailableCount();
}

// Uma questão pode ter mais de um tipo (ex.: Cálculos e Problemas).
function getQuestionTypes(question) {
  return question.tipos || (question.tipo ? [question.tipo] : []);
}

function getFilteredQuestions() {
  return perguntas.filter((question) => {
    const subjectMatches = selectedSubjects.has(question.materia);
    const contentMatches = selectedContentKeys.has(getContentKey(question));
    const difficultyMatches = selectedDifficulty === ALL || question.dificuldade === selectedDifficulty;
    const typeMatches = selectedQuestionType === ALL || getQuestionTypes(question).includes(selectedQuestionType);
    return subjectMatches && contentMatches && difficultyMatches && typeMatches;
  });
}

// Os números de cada capítulo e conteúdo acompanham a dificuldade e o tipo escolhidos.
function refreshChapterCounts() {
  const counts = new Map();
  perguntas.forEach((question) => {
    const subjectMatches = selectedSubjects.has(question.materia);
    const difficultyMatches = selectedDifficulty === ALL || question.dificuldade === selectedDifficulty;
    const typeMatches = selectedQuestionType === ALL || getQuestionTypes(question).includes(selectedQuestionType);
    if (!subjectMatches || !difficultyMatches || !typeMatches) return;
    const key = getContentKey(question);
    counts.set(key, (counts.get(key) || 0) + 1);
  });
  chapterOptions.querySelectorAll(".chapter-group:not(.is-pending)").forEach((group) => {
    let chapterTotal = 0;
    group.querySelectorAll("input[data-content-key]").forEach((box) => {
      const total = counts.get(box.dataset.contentKey) || 0;
      chapterTotal += total;
      const choice = box.closest(".content-choice");
      choice.querySelector("small").textContent = formatQuestionCount(total);
      choice.classList.toggle("is-empty", total === 0);
    });
    const label = group.querySelector(".chapter-count");
    if (label) label.textContent = formatQuestionCount(chapterTotal);
    group.classList.toggle("is-empty", chapterTotal === 0);
  });
}

function updateAvailableCount() {
  refreshChapterCounts();
  const count = getFilteredQuestions().length;
  availableCount.textContent = count;
  beginQuizButton.disabled = count === 0;
}

function shuffle(items) {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[randomIndex]] = [copy[randomIndex], copy[index]];
  }
  return copy;
}

function buildProgressiveQuiz(items, limit) {
  const isProgressiveQuiz = items.length > 0
    && items.every((question) => Boolean(question.dificuldade));

  if (!isProgressiveQuiz || selectedDifficulty !== ALL) {
    return shuffle(items).slice(0, limit);
  }

  const groups = {
    "Fácil": shuffle(items.filter((question) => question.dificuldade === "Fácil")),
    "Médio": shuffle(items.filter((question) => question.dificuldade === "Médio")),
    "Difícil": shuffle(items.filter((question) => question.dificuldade === "Difícil")),
  };

  const easyCount = Math.min(groups["Fácil"].length, Math.round(limit * 0.4));
  const mediumCount = Math.min(groups["Médio"].length, Math.round(limit * 0.4));
  const hardCount = Math.min(groups["Difícil"].length, limit - easyCount - mediumCount);
  const selected = [
    ...groups["Fácil"].slice(0, easyCount),
    ...groups["Médio"].slice(0, mediumCount),
    ...groups["Difícil"].slice(0, hardCount),
  ];

  if (selected.length < limit) {
    const selectedIds = new Set(selected.map(getQuestionStorageId));
    const remaining = [
      ...groups["Fácil"],
      ...groups["Médio"],
      ...groups["Difícil"],
    ].filter((question) => !selectedIds.has(getQuestionStorageId(question)));
    selected.push(...remaining.slice(0, limit - selected.length));
  }

  return selected;
}

function updateQuizStats() {
  correctCount.textContent = score;
  wrongCount.textContent = wrongAnswers;
}

/* ---------- Provas salvas (histórico) ----------
   Só grava no localStorage quando a pessoa dá um nome e clica em "Salvar prova".
   Provas sem nome correm apenas na memória. */
const PROVAS_STORAGE_KEY = "estuda-plus-provas-v1";
let activeProvaId = null;

function loadProvas() {
  try {
    const saved = JSON.parse(localStorage.getItem(PROVAS_STORAGE_KEY));
    if (saved?.version === 1 && Array.isArray(saved.provas)) return saved.provas;
  } catch {
    // Histórico inválido: começa vazio.
  }
  return [];
}

function storeProvas(provas) {
  try {
    if (provas.length) localStorage.setItem(PROVAS_STORAGE_KEY, JSON.stringify({ version: 1, provas }));
    else localStorage.removeItem(PROVAS_STORAGE_KEY);
  } catch {
    // A prova continua funcionando mesmo se o navegador bloquear o armazenamento local.
  }
}

function questionsFromIds(ids) {
  const questionsById = new Map();
  perguntas.forEach((question) => {
    questionsById.set(getQuestionStorageId(question), question);
    if (!questionsById.has(question.pergunta)) questionsById.set(question.pergunta, question);
  });
  const questions = ids.map((id) => questionsById.get(id));
  return questions.some((question) => !question) ? null : questions;
}

// Resumo dos filtros usados para montar a prova (aparece no histórico).
function describeCurrentSelection() {
  const allSubjects = unique(perguntas.map((question) => question.materia));
  const parts = [selectedSubjects.size === allSubjects.length
    ? "Todas as matérias"
    : [...selectedSubjects].map(displaySubject).join(", ")];
  const chapterCount = selectedChapters.size;
  if (chapterCount) parts.push(`${chapterCount} ${chapterCount === 1 ? "capítulo" : "capítulos"}`);
  if (selectedDifficulty !== ALL) parts.push(selectedDifficulty);
  if (selectedQuestionType !== ALL) parts.push(selectedQuestionType);
  return parts.join(" · ");
}

function saveProgress(status = "quiz") {
  if (!activeProvaId || !quizQuestions.length) return;
  const provas = loadProvas();
  const prova = provas.find((item) => item.id === activeProvaId);
  if (!prova) {
    activeProvaId = null;
    return;
  }
  Object.assign(prova, {
    status,
    currentQuestion: status === "result" ? quizQuestions.length - 1 : currentQuestion,
    selectedAnswer,
    answerConfirmed,
    score,
    wrongAnswers,
    respondidas: Math.min(quizQuestions.length, score + wrongAnswers),
    atualizadaEm: new Date().toISOString(),
  });
  storeProvas(provas);
}

function clearSavedProgress() {
  // Remove o salvamento automático antigo (de antes do histórico de provas).
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Sem ação: o armazenamento local pode estar indisponível.
  }
}

// Última prova salva ainda em andamento (para o botão "Continuar voo").
function latestOpenProva() {
  return loadProvas()
    .filter((prova) => prova.status !== "result" && questionsFromIds(prova.questionIds))
    .sort((a, b) => String(b.atualizadaEm).localeCompare(String(a.atualizadaEm)))[0] || null;
}

function updateResumeQuizButton() {
  renderSavedProvas();
  if (!resumeQuizButton) return;
  const prova = latestOpenProva();
  resumeQuizButton.hidden = !prova;
  if (!prova) return;
  resumeQuizButton.querySelector(".resume-quiz-label").textContent = "Continuar voo";
  resumeQuizButton.querySelector(".resume-quiz-detail").textContent = `${prova.nome} · pergunta ${prova.currentQuestion + 1} de ${prova.questionIds.length}`;
}

// Abre uma prova do histórico exatamente onde parou.
function openProva(id) {
  const prova = loadProvas().find((item) => item.id === id);
  const questions = prova && questionsFromIds(prova.questionIds);
  if (!questions) return false;

  activeProvaId = prova.id;
  quizQuestions = questions;
  currentQuestion = Number.isInteger(prova.currentQuestion) && prova.currentQuestion < questions.length ? prova.currentQuestion : 0;
  score = Number.isInteger(prova.score) && prova.score >= 0 ? prova.score : 0;
  wrongAnswers = Number.isInteger(prova.wrongAnswers) && prova.wrongAnswers >= 0 ? prova.wrongAnswers : 0;
  selectedAnswer = null;
  answerConfirmed = false;
  updateQuizStats();

  if (prova.status === "result") {
    showResults();
    return true;
  }

  const savedAnswer = Number.isInteger(prova.selectedAnswer) && prova.selectedAnswer >= 0 && prova.selectedAnswer < 4
    ? prova.selectedAnswer
    : null;
  showScreen(quizScreen);
  renderQuestion();
  if (savedAnswer !== null) {
    const button = answerList.querySelectorAll(".answer-button")[savedAnswer];
    selectedAnswer = savedAnswer;
    button?.classList.add("is-selected");
    button?.setAttribute("aria-checked", "true");
    nextButton.disabled = false;
  }
  if (prova.answerConfirmed && savedAnswer !== null) {
    answerConfirmed = true;
    revealConfirmedAnswer();
  }
  return true;
}

function restoreProgress() {
  const prova = latestOpenProva();
  return prova ? openProva(prova.id) : false;
}

// Recomeça uma prova salva com as mesmas questões, zerando o progresso.
function restartProva(id) {
  const provas = loadProvas();
  const prova = provas.find((item) => item.id === id);
  if (!prova) return;
  Object.assign(prova, {
    status: "quiz", currentQuestion: 0, selectedAnswer: null, answerConfirmed: false,
    score: 0, wrongAnswers: 0, respondidas: 0, respostas: {}, atualizadaEm: new Date().toISOString(),
  });
  storeProvas(provas);
  openProva(id);
}

function deleteProva(id) {
  storeProvas(loadProvas().filter((item) => item.id !== id));
  if (activeProvaId === id) activeProvaId = null;
  updateResumeQuizButton();
}

function formatProvaDate(iso) {
  const date = new Date(iso);
  return Number.isNaN(date.getTime())
    ? ""
    : date.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" });
}

// Histórico "Meus voos" no portal.
function renderSavedProvas() {
  const list = document.querySelector("#saved-provas-list");
  const empty = document.querySelector("#saved-provas-empty");
  if (!list) return;
  const provas = loadProvas().sort((a, b) => String(b.atualizadaEm).localeCompare(String(a.atualizadaEm)));
  list.hidden = !provas.length;
  if (empty) empty.hidden = Boolean(provas.length);
  list.replaceChildren();
  provas.forEach((prova) => {
    const total = prova.questionIds.length;
    const finished = prova.status === "result";
    const answered = finished ? total : Math.min(total, prova.respondidas || 0);
    const percent = total ? Math.round((answered / total) * 100) : 0;
    const available = Boolean(questionsFromIds(prova.questionIds));

    const card = document.createElement("article");
    card.className = `saved-prova${finished ? " is-finished" : ""}`;
    card.innerHTML = `
      <div class="saved-prova-head">
        <strong class="saved-prova-name"></strong>
        <span class="saved-prova-status"></span>
      </div>
      <p class="saved-prova-meta"></p>
      <div class="saved-prova-progress" role="progressbar" aria-valuemin="0" aria-valuemax="100"><span></span></div>
      <p class="saved-prova-numbers"><b></b> de ${total} respondidas · <span class="ok"></span> acertos · <span class="bad"></span> erros</p>
      <div class="saved-prova-actions">
        <button type="button" class="saved-prova-open"></button>
        <button type="button" class="saved-prova-performance">Desempenho</button>
        <button type="button" class="saved-prova-restart">Refazer</button>
        <button type="button" class="saved-prova-delete">Excluir</button>
      </div>`;
    card.querySelector(".saved-prova-name").textContent = prova.nome;
    card.querySelector(".saved-prova-status").textContent = finished ? "Concluída" : "Em andamento";
    card.querySelector(".saved-prova-meta").textContent = `${prova.descricao} · salva em ${formatProvaDate(prova.criadaEm)}`;
    const bar = card.querySelector(".saved-prova-progress");
    bar.setAttribute("aria-valuenow", String(percent));
    bar.setAttribute("aria-label", `Progresso de ${prova.nome}`);
    bar.querySelector("span").style.width = `${percent}%`;
    card.querySelector(".saved-prova-numbers b").textContent = answered;
    card.querySelector(".saved-prova-numbers .ok").textContent = prova.score || 0;
    card.querySelector(".saved-prova-numbers .bad").textContent = prova.wrongAnswers || 0;

    const open = card.querySelector(".saved-prova-open");
    open.textContent = finished ? "Ver resultado" : "Continuar";
    open.disabled = !available;
    open.addEventListener("click", () => openProva(prova.id));
    const performance = card.querySelector(".saved-prova-performance");
    performance.disabled = !available;
    performance.setAttribute("aria-label", `Desempenho da prova ${prova.nome}`);
    performance.addEventListener("click", () => openProvaPerformance(prova.id));
    const restart = card.querySelector(".saved-prova-restart");
    restart.disabled = !available;
    restart.addEventListener("click", () => restartProva(prova.id));
    const remove = card.querySelector(".saved-prova-delete");
    remove.setAttribute("aria-label", `Excluir a prova ${prova.nome}`);
    remove.addEventListener("click", () => {
      if (window.confirm(`Excluir a prova "${prova.nome}" do histórico?`)) deleteProva(prova.id);
    });
    list.appendChild(card);
  });
}

// Aba "Meus voos": histórico das provas salvas.
function openProvas() {
  renderSavedProvas();
  showScreen(provasScreen);
}

function openSetup() {
  showScreen(setupScreen);
  updateAvailableCount();
}

// Monta a prova. Com nome (botão "Salvar prova"), ela entra no histórico e o progresso é gravado.
function buildQuiz(provaName = "") {
  const filtered = getFilteredQuestions();
  const limit = selectedAmount === "all"
    ? filtered.length
    : Math.min(Number(selectedAmount), filtered.length);

  quizQuestions = buildProgressiveQuiz(filtered, limit);
  if (!quizQuestions.length) {
    showScreen(emptyScreen);
    return;
  }

  currentQuestion = 0;
  selectedAnswer = null;
  score = 0;
  wrongAnswers = 0;
  answerConfirmed = false;
  activeProvaId = null;
  if (provaName) {
    const now = new Date().toISOString();
    const prova = {
      id: `prova-${Date.now()}`,
      nome: provaName,
      descricao: describeCurrentSelection(),
      criadaEm: now,
      atualizadaEm: now,
      questionIds: quizQuestions.map(getQuestionStorageId),
      status: "quiz",
      currentQuestion: 0,
      selectedAnswer: null,
      answerConfirmed: false,
      score: 0,
      wrongAnswers: 0,
      respondidas: 0,
    };
    storeProvas([...loadProvas(), prova]);
    activeProvaId = prova.id;
  }
  updateQuizStats();
  showScreen(quizScreen);
  renderQuestion();
  saveProgress();
}

const PROVA_SAVE_HINT = "Salvar guarda a prova no histórico e já começa. Sem salvar, nada fica gravado.";

function saveNamedProva() {
  const name = provaNameInput.value.trim().replace(/\s+/g, " ");
  provaNameInput.setAttribute("aria-invalid", String(!name));
  provaSaveHint.classList.toggle("is-error", !name);
  if (!name) {
    provaSaveHint.textContent = "Digite um nome para salvar a prova.";
    provaNameInput.focus();
    return;
  }
  provaSaveHint.textContent = PROVA_SAVE_HINT;
  provaNameInput.value = "";
  buildQuiz(name);
}

function closeLearnGuide() {
  learnPanel.hidden = true;
  learnButton.setAttribute("aria-expanded", "false");
  learnButton.classList.remove("is-open");
  learnSections.replaceChildren();
}

const GEOMETRY_EPSILON = 0.001;

function geometryRound(value) {
  return Number(value.toFixed(3));
}

function geometryPoint(point) {
  return `${geometryRound(point.x)} ${geometryRound(point.y)}`;
}

function triangleFromBaseAngles(x, baseY, width, leftAngle, rightAngle) {
  const leftRadians = leftAngle * Math.PI / 180;
  const rightRadians = rightAngle * Math.PI / 180;
  const height = width * Math.tan(leftRadians) * Math.tan(rightRadians)
    / (Math.tan(leftRadians) + Math.tan(rightRadians));
  return {
    points: [
      { x, y: baseY },
      { x: x + height / Math.tan(leftRadians), y: baseY - height },
      { x: x + width, y: baseY },
    ],
    angles: [leftAngle, 180 - leftAngle - rightAngle, rightAngle],
  };
}

function regularPolygonPoints(cx, cy, radius, sides, rotation = -90) {
  return Array.from({ length: sides }, (_, index) => {
    const angle = (rotation + index * 360 / sides) * Math.PI / 180;
    return { x: cx + radius * Math.cos(angle), y: cy + radius * Math.sin(angle) };
  });
}

function trianglePath(triangle) {
  return `M${triangle.points.map(geometryPoint).join(" L")} Z`;
}

function polygonPath(points) {
  return `M${points.map(geometryPoint).join(" L")} Z`;
}

function geometryDistance(pointA, pointB) {
  return Math.hypot(pointA.x - pointB.x, pointA.y - pointB.y);
}

function geometryPointAtDistance(vertex, point, distance) {
  const length = geometryDistance(vertex, point);
  return {
    x: vertex.x + (point.x - vertex.x) * distance / length,
    y: vertex.y + (point.y - vertex.y) * distance / length,
  };
}

function geometryAngleLabelPoint(vertex, pointA, pointB, minDistance = 46) {
  const unit = (point) => {
    const length = Math.hypot(point.x - vertex.x, point.y - vertex.y) || 1;
    return { x: (point.x - vertex.x) / length, y: (point.y - vertex.y) / length };
  };
  const first = unit(pointA);
  const second = unit(pointB);
  const angle = Math.acos(Math.max(-1, Math.min(1, first.x * second.x + first.y * second.y)));
  const bisector = { x: first.x + second.x, y: first.y + second.y };
  const length = Math.hypot(bisector.x, bisector.y) || 1;
  const distance = Math.min(85, Math.max(minDistance, 24 / Math.sin(angle / 2)));
  return { x: geometryRound(vertex.x + bisector.x / length * distance), y: geometryRound(vertex.y + bisector.y / length * distance + 5) };
}

function geometryAngleArc(vertex, pointA, pointB, radius = 28) {
  const start = geometryPointAtDistance(vertex, pointA, radius);
  const end = geometryPointAtDistance(vertex, pointB, radius);
  const cross = (start.x - vertex.x) * (end.y - vertex.y) - (start.y - vertex.y) * (end.x - vertex.x);
  const sweep = cross > 0 ? 1 : 0;
  return `M${geometryPoint(start)} A${radius} ${radius} 0 0 ${sweep} ${geometryPoint(end)}`;
}

function geometrySideTicks(pointA, pointB, count, color = "#df7a30") {
  const length = geometryDistance(pointA, pointB);
  const alongX = (pointB.x - pointA.x) / length;
  const alongY = (pointB.y - pointA.y) / length;
  const normalX = -alongY * 9;
  const normalY = alongX * 9;
  const paths = Array.from({ length: count }, (_, index) => {
    const offset = (index - (count - 1) / 2) * 12;
    const centerX = (pointA.x + pointB.x) / 2 + alongX * offset;
    const centerY = (pointA.y + pointB.y) / 2 + alongY * offset;
    return `M${geometryRound(centerX - normalX)} ${geometryRound(centerY - normalY)} L${geometryRound(centerX + normalX)} ${geometryRound(centerY + normalY)}`;
  }).join(" ");
  return `<path d="${paths}" stroke="${color}" stroke-width="4" stroke-linecap="round"/>`;
}

function geometryRightAngleMarker(vertex, pointA, pointB, size = 18, color = "#df7a30", strokeWidth = 4) {
  const onFirstRay = geometryPointAtDistance(vertex, pointA, size);
  const onSecondRay = geometryPointAtDistance(vertex, pointB, size);
  const oppositeCorner = {
    x: onFirstRay.x + onSecondRay.x - vertex.x,
    y: onFirstRay.y + onSecondRay.y - vertex.y,
  };
  return `<path d="M${geometryPoint(onFirstRay)} L${geometryPoint(oppositeCorner)} L${geometryPoint(onSecondRay)}" fill="none" stroke="${color}" stroke-width="${strokeWidth}" stroke-linejoin="miter"/>`;
}

function geometryPolygonArea(points) {
  const doubleArea = points.reduce((sum, point, index) => {
    const next = points[(index + 1) % points.length];
    return sum + point.x * next.y - next.x * point.y;
  }, 0);
  return Math.abs(doubleArea) / 2;
}

function validateGeometryDiagramSpecs() {
  const equilateral = triangleFromBaseAngles(0, 100, 100, 60, 60);
  const isosceles = triangleFromBaseAngles(0, 100, 100, 65, 65);
  const acute = triangleFromBaseAngles(0, 100, 100, 50, 60);
  const obtuse = triangleFromBaseAngles(0, 100, 100, 25, 35);
  const sides = (triangle) => [
    geometryDistance(triangle.points[0], triangle.points[1]),
    geometryDistance(triangle.points[1], triangle.points[2]),
    geometryDistance(triangle.points[2], triangle.points[0]),
  ];
  const nearlyEqual = (a, b) => Math.abs(a - b) < GEOMETRY_EPSILON;
  const equilateralSides = sides(equilateral);
  const isoscelesSides = sides(isosceles);
  const regularHexagon = regularPolygonPoints(0, 0, 80, 6);
  const hexagonSides = regularHexagon.map((point, index) => geometryDistance(point, regularHexagon[(index + 1) % regularHexagon.length]));
  const midpoint = { x: (30 + 190) / 2, y: (92 + 92) / 2 };
  const perpendicularDotProduct = (190 - 30) * (110 - 110) + (92 - 92) * (7 - 105);
  const parallelogramArea = geometryPolygonArea([{ x: 55, y: 165 }, { x: 110, y: 55 }, { x: 290, y: 55 }, { x: 235, y: 165 }]);
  const rectangleArea = geometryPolygonArea([{ x: 315, y: 55 }, { x: 495, y: 55 }, { x: 495, y: 165 }, { x: 315, y: 165 }]);
  const baricenterRatio = (130.33333333333334 - 35) / (178 - 130.33333333333334);
  const square = [{ x: 145, y: 25 }, { x: 335, y: 25 }, { x: 335, y: 215 }, { x: 145, y: 215 }];
  const squareSides = square.map((point, index) => geometryDistance(point, square[(index + 1) % square.length]));
  const congruentA = [{ x: 45, y: 165 }, { x: 145, y: 48 }, { x: 237, y: 165 }];
  const congruentB = congruentA.map((point) => ({ x: point.x + 238, y: point.y }));
  const congruentSidesA = congruentA.map((point, index) => geometryDistance(point, congruentA[(index + 1) % congruentA.length]));
  const congruentSidesB = congruentB.map((point, index) => geometryDistance(point, congruentB[(index + 1) % congruentB.length]));
  return {
    equilateral: equilateralSides.every((side) => nearlyEqual(side, equilateralSides[0])),
    isosceles: nearlyEqual(isoscelesSides[0], isoscelesSides[1]) && !nearlyEqual(isoscelesSides[1], isoscelesSides[2]),
    acute: acute.angles.every((angle) => angle < 90),
    right: [30, 60, 90].filter((angle) => nearlyEqual(angle, 90)).length === 1,
    obtuse: obtuse.angles.filter((angle) => angle > 90).length === 1 && nearlyEqual(obtuse.angles.reduce((sum, angle) => sum + angle, 0), 180),
    midpoint: nearlyEqual(midpoint.x, 110) && nearlyEqual(midpoint.y, 92),
    perpendicular: nearlyEqual(perpendicularDotProduct, 0),
    equivalentArea: nearlyEqual(parallelogramArea, rectangleArea),
    doubledArea: nearlyEqual((160 * 120) / (80 * 60), 4),
    regularHexagon: hexagonSides.every((side) => nearlyEqual(side, hexagonSides[0])),
    baricenter: nearlyEqual(baricenterRatio, 2),
    square: squareSides.every((side) => nearlyEqual(side, squareSides[0])),
    congruence: congruentSidesA.every((side, index) => nearlyEqual(side, congruentSidesB[index])),
  };
}

const geometryDiagramValidation = validateGeometryDiagramSpecs();
const invalidGeometrySpecs = Object.entries(geometryDiagramValidation).filter(([, valid]) => !valid);
if (invalidGeometrySpecs.length) {
  throw new Error(`Diagramas geométricos inválidos: ${invalidGeometrySpecs.map(([name]) => name).join(", ")}`);
}

function createGeometryLearnIllustration(visual) {
  const open = (label) => `<svg viewBox="0 0 520 220" role="img" aria-label="${label}"><rect x="12" y="12" width="496" height="196" rx="22" fill="#fff"/>`;
  const close = "</svg>";

  if (visual === "triangulo-lados") {
    const equilateral = triangleFromBaseAngles(24, 154, 126, 60, 60);
    const isosceles = triangleFromBaseAngles(185, 154, 136, 65, 65);
    const scalene = triangleFromBaseAngles(358, 154, 138, 48, 72);
    const [eA, eB, eC] = equilateral.points;
    const [iA, iB, iC] = isosceles.points;
    const [sA, sB, sC] = scalene.points;
    return `${open("Três tipos de triângulo classificados pelos lados")}
    <path d="${trianglePath(equilateral)}" fill="#eee9ff" stroke="#7157d9" stroke-width="4"/>${geometrySideTicks(eA, eB, 1)}${geometrySideTicks(eB, eC, 1)}${geometrySideTicks(eC, eA, 1)}
    <path d="${trianglePath(isosceles)}" fill="#e8f8f1" stroke="#2b9b74" stroke-width="4"/>${geometrySideTicks(iA, iB, 1)}${geometrySideTicks(iB, iC, 1)}
    <path d="${trianglePath(scalene)}" fill="#fff5d7" stroke="#d49a18" stroke-width="4"/>${geometrySideTicks(sA, sB, 1)}${geometrySideTicks(sB, sC, 2)}${geometrySideTicks(sC, sA, 3)}
    <text x="90" y="183" text-anchor="middle">EQUILÁTERO</text><text x="257" y="183" text-anchor="middle">ISÓSCELES</text><text x="427" y="183" text-anchor="middle">ESCALENO</text>
    <text x="90" y="202" text-anchor="middle">60° · 60° · 60°</text><text x="257" y="202" text-anchor="middle">65° · 50° · 65°</text><text x="427" y="202" text-anchor="middle">48° · 60° · 72°</text>${close}`;
  }

  if (visual === "triangulo-angulos") {
    const acute = triangleFromBaseAngles(25, 155, 135, 50, 60);
    const obtuse = triangleFromBaseAngles(340, 155, 160, 25, 35);
    const obtuseApex = obtuse.points[1];
    return `${open("Três tipos de triângulo classificados pelos ângulos")}
    <path d="${trianglePath(acute)}" fill="#e8f8f1" stroke="#2b9b74" stroke-width="4"/><path d="M47 145q14-18 32-8" fill="none" stroke="#df7a30" stroke-width="4"/>
    <path d="M185 155V62l125 93Z" fill="#e7f2ff" stroke="#3278c8" stroke-width="4"/><path d="M185 135h20v20" fill="none" stroke="#df7a30" stroke-width="4"/>
    <path d="${trianglePath(obtuse)}" fill="#fff0e4" stroke="#df7a30" stroke-width="4"/><path d="M${geometryRound(obtuseApex.x - 24)} ${geometryRound(obtuseApex.y + 15)} Q${geometryPoint(obtuseApex)} ${geometryRound(obtuseApex.x + 24)} ${geometryRound(obtuseApex.y + 15)}" fill="none" stroke="#7157d9" stroke-width="4"/>
    <text x="91" y="183" text-anchor="middle">ACUTÂNGULO</text><text x="245" y="183" text-anchor="middle">RETÂNGULO</text><text x="421" y="183" text-anchor="middle">OBTUSÂNGULO</text>
    <text x="91" y="202" text-anchor="middle">50° · 70° · 60°</text><text x="245" y="202" text-anchor="middle">90° · 53,4° · 36,6°</text><text x="421" y="202" text-anchor="middle">25° · 120° · 35°</text>${close}`;
  }

  if (visual === "triangulo-soma") return `${open("Soma dos três ângulos internos do triângulo")}
    <path d="M80 175 260 38l180 137Z" fill="#eee9ff" stroke="#7157d9" stroke-width="5"/>
    <path d="M106 160q25-27 53-8M228 62q32 25 64 0M361 152q29-18 53 8" fill="none" stroke="#df7a30" stroke-width="5"/>
    <text x="132" y="145">A</text><text x="260" y="77" text-anchor="middle">B</text><text x="388" y="145">C</text>
    <rect x="145" y="181" width="230" height="29" rx="11" fill="#e8f8f1"/><text x="260" y="201" text-anchor="middle">A + B + C = 180°</text>${close}`;

  if (visual === "triangulo-classificacao") return `${open("Duas maneiras de classificar o mesmo triângulo")}
    <path d="M45 162 140 48l95 114Z" fill="#eee9ff" stroke="#7157d9" stroke-width="5"/><path d="M68 135l13 10M199 145l13-10" stroke="#df7a30" stroke-width="5"/>
    <path d="M285 162V58l170 104Z" fill="#e7f2ff" stroke="#3278c8" stroke-width="5"/><path d="M285 142h20v20" fill="none" stroke="#df7a30" stroke-width="4"/>
    <text x="140" y="190" text-anchor="middle">PELOS LADOS</text><text x="370" y="190" text-anchor="middle">PELOS ÂNGULOS</text><text x="260" y="210" text-anchor="middle">todo triângulo recebe as duas classificações</text>${close}`;

  if (visual === "triangulo-isosceles") return `${open("Triângulo isósceles com lados e ângulos iguais")}
    <path d="M95 177 260 36l165 141Z" fill="#eee9ff" stroke="#7157d9" stroke-width="5"/>
    <path d="M145 128l16 12M359 140l16-12" stroke="#df7a30" stroke-width="5"/><path d="M122 160q28-30 60-12M338 148q32-18 60 12" fill="none" stroke="#2b9b74" stroke-width="5"/>
    <text x="145" y="112">lado a</text><text x="348" y="112">lado a</text><text x="260" y="201" text-anchor="middle">ângulos da base iguais</text>${close}`;

  if (visual === "triangulo-externo") return `${open("Ângulo externo e ângulos internos não adjacentes")}
    <path d="M65 165 235 45l150 120Z" fill="#eee9ff" stroke="#7157d9" stroke-width="5"/><path d="M385 165h100" stroke="#7157d9" stroke-width="5"/>
    <path d="M92 151q25-27 54-11M210 68q28 22 55 0" fill="none" stroke="#2b9b74" stroke-width="5"/><path d="M405 164q8-35 40-42" fill="none" stroke="#df7a30" stroke-width="5"/>
    <text x="120" y="137">A</text><text x="235" y="83">B</text><text x="437" y="112">EXTERNO</text><text x="260" y="204" text-anchor="middle">externo = A + B</text>${close}`;

  if (visual === "triangulo-perimetro") return `${open("Perímetro de um triângulo isósceles")}
    <path d="M90 176 260 35l170 141Z" fill="#e8f8f1" stroke="#2b9b74" stroke-width="5"/>
    <text x="150" y="104">x</text><text x="365" y="104">x</text><text x="260" y="201" text-anchor="middle">base b</text>
    <rect x="170" y="118" width="180" height="35" rx="12" fill="#eee9ff"/><text x="260" y="141" text-anchor="middle">P = b + x + x</text>${close}`;

  if (visual === "quadrilateros-tipos") return `${open("Quadrado, retângulo, losango e trapézio")}
    <path d="M28 55h95v95H28Z" fill="#eee9ff" stroke="#7157d9" stroke-width="4"/><path d="M150 72h120v78H150Z" fill="#e8f8f1" stroke="#2b9b74" stroke-width="4"/>
    <path d="m342 49 58 54-58 54-58-54Z" fill="#e7f2ff" stroke="#3278c8" stroke-width="4"/><path d="M405 150 430 65h60l22 85Z" fill="#fff5d7" stroke="#d49a18" stroke-width="4"/>
    <text x="75" y="179" text-anchor="middle">QUADRADO</text><text x="210" y="179" text-anchor="middle">RETÂNGULO</text><text x="342" y="179" text-anchor="middle">LOSANGO</text><text x="458" y="179" text-anchor="middle">TRAPÉZIO</text>
    <text x="260" y="207" text-anchor="middle">compare lados · ângulos retos · paralelismo</text>${close}`;

  if (visual === "quadrilatero-angulos") return `${open("Quatro ângulos internos de um quadrilátero")}
    <path d="M80 170 125 45h285l35 125Z" fill="#eee9ff" stroke="#7157d9" stroke-width="5"/>
    <path d="M101 151q23-25 50-10M139 64q20 16 42 0M365 64q22 16 39-1M392 142q29-14 39 10" fill="none" stroke="#df7a30" stroke-width="5"/>
    <text x="260" y="205" text-anchor="middle">A + B + C + D = 360°</text>${close}`;

  if (visual === "quadrado-area") return `${open("Quadrado dividido em unidades de área")}
    <path d="M160 28h190v190H160Z" fill="#e8f8f1" stroke="#2b9b74" stroke-width="5"/>
    <path d="M207 28v190M255 28v190M302 28v190M160 75h190M160 123h190M160 170h190" stroke="#9bd6c0" stroke-width="2"/>
    <text x="255" y="18" text-anchor="middle">lado</text><text x="140" y="126" text-anchor="middle" transform="rotate(-90 140 126)">lado</text><text x="255" y="132" text-anchor="middle">lado × lado</text>${close}`;

  if (visual === "escala-area") return `${open("Efeito da ampliação das medidas sobre a área")}
    <path d="M55 102h80v60H55Z" fill="#eee9ff" stroke="#7157d9" stroke-width="5"/><path d="M250 42h160v120H250Z" fill="#e8f8f1" stroke="#2b9b74" stroke-width="5"/>
    <path d="M177 105h45" stroke="#df7a30" stroke-width="5"/><path d="m211 94 12 11-12 11" fill="none" stroke="#df7a30" stroke-width="4"/>
    <text x="95" y="190" text-anchor="middle">80 × 60 → A</text><text x="330" y="190" text-anchor="middle">160 × 120 → 4A</text>${close}`;

  if (visual === "poligonos-nomes") {
    const triangle = regularPolygonPoints(72, 100, 48, 3);
    const square = regularPolygonPoints(181, 100, 48, 4, -45);
    const pentagon = regularPolygonPoints(294, 100, 50, 5);
    const hexagon = regularPolygonPoints(430, 100, 53, 6);
    return `${open("Polígonos organizados pelo número de lados")}
    <path d="${polygonPath(triangle)}" fill="#eee9ff" stroke="#7157d9" stroke-width="4"/><path d="${polygonPath(square)}" fill="#e8f8f1" stroke="#2b9b74" stroke-width="4"/>
    <path d="${polygonPath(pentagon)}" fill="#e7f2ff" stroke="#3278c8" stroke-width="4"/><path d="${polygonPath(hexagon)}" fill="#fff5d7" stroke="#d49a18" stroke-width="4"/>
    <text x="72" y="169" text-anchor="middle">TRIÂNGULO</text><text x="181" y="169" text-anchor="middle">QUADRILÁTERO</text><text x="294" y="169" text-anchor="middle">PENTÁGONO</text><text x="430" y="169" text-anchor="middle">HEXÁGONO</text>
    <text x="72" y="185" text-anchor="middle">3 lados</text><text x="181" y="185" text-anchor="middle">4 lados</text><text x="294" y="185" text-anchor="middle">5 lados</text><text x="430" y="185" text-anchor="middle">6 lados</text>
    <text x="260" y="203" text-anchor="middle">o nome depende da quantidade de lados do contorno</text>${close}`;
  }

  if (visual === "poligono-regular") {
    const regular = regularPolygonPoints(145, 112, 82, 5);
    return `${open("Comparação entre polígono regular e irregular")}
    <path d="${polygonPath(regular)}" fill="#e8f8f1" stroke="#2b9b74" stroke-width="5"/><path d="M385 35 478 88 445 194 328 184 294 104Z" fill="#fff0e4" stroke="#df7a30" stroke-width="5"/>
    <text x="145" y="216" text-anchor="middle">REGULAR · lados e ângulos iguais</text><text x="385" y="216" text-anchor="middle">IRREGULAR · medidas diferentes</text>${close}`;
  }

  if (visual === "poligono-convexidade") return `${open("Comparação entre polígono convexo e não convexo")}
    <path d="m140 38 92 56-28 102H78L48 92Z" fill="#e8f8f1" stroke="#2b9b74" stroke-width="5"/><path d="M286 48 478 48 408 112 478 190 286 190 350 112Z" fill="#fff0e4" stroke="#df7a30" stroke-width="5"/>
    <path d="M48 92 204 196M286 48 408 112" stroke="#7157d9" stroke-width="3" stroke-dasharray="7 6"/>
    <text x="140" y="216" text-anchor="middle">CONVEXO · sem reentrância</text><text x="370" y="216" text-anchor="middle">NÃO CONVEXO · com reentrância</text>${close}`;

  if (visual === "triangulo-area") return `${open("Triângulo com base e altura perpendicular")}
    <path d="M90 174h330L260 42Z" fill="#eee9ff" stroke="#7157d9" stroke-width="5"/>
    <path d="M260 42v132" stroke="#2b9b74" stroke-width="5" stroke-dasharray="8 7"/>
    <path d="M260 154h20v20" fill="none" stroke="#2b9b74" stroke-width="4"/>
    <text x="255" y="202" text-anchor="middle">BASE</text><text x="285" y="108">ALTURA ⟂</text>${close}`;

  if (visual === "triangulo-congruencia") return `${open("Triângulos ABC e A linha B linha C linha com correspondência identificada")}
    <path d="M45 165 145 48l92 117Z" fill="#eee9ff" stroke="#7157d9" stroke-width="5"/>
    <path d="M283 165 383 48l92 117Z" fill="#e8f8f1" stroke="#2b9b74" stroke-width="5"/>
    <path d="M88 111l14 12M326 111l14 12" stroke="#df7a30" stroke-width="5"/>
    <path d="M181 99l14-11M190 111l14-11M419 99l14-11M428 111l14-11" stroke="#3278c8" stroke-width="4"/>
    <path d="M124 155v20M141 155v20M158 155v20M362 155v20M379 155v20M396 155v20" stroke="#d49a18" stroke-width="4"/>
    <path d="M125 70q20 11 30 30M363 70q20 11 30 30" fill="none" stroke="#a24fce" stroke-width="4"/>
    <text x="32" y="181">A</text><text x="140" y="36">B</text><text x="239" y="181">C</text>
    <text x="264" y="181">A′</text><text x="378" y="36">B′</text><text x="474" y="181" text-anchor="end">C′</text>
    <text x="260" y="204" text-anchor="middle">AB ↔ A′B′ · BC ↔ B′C′ · AC ↔ A′C′</text>${close}`;

  if (visual === "triangulo-existencia") return `${open("Três segmentos tentando fechar um triângulo")}
    <path d="M70 170 230 52l215 118" fill="none" stroke="#7157d9" stroke-width="6" stroke-linecap="round"/>
    <path d="M70 170h375" stroke="#2b9b74" stroke-width="6"/>
    <text x="145" y="100">a</text><text x="350" y="100">b</text><text x="258" y="197">maior lado c</text>
    <rect x="178" y="22" width="164" height="34" rx="12" fill="#fff5cf"/><text x="260" y="44" text-anchor="middle">a + b precisa superar c</text>${close}`;

  if (visual === "triangulo-segmentos") return `${open("Mediana, altura, bissetriz e mediatriz")}
    <path d="M18 132 70 42l52 90Z" fill="#f7f4ff" stroke="#7157d9" stroke-width="3"/><path d="M70 42v90" stroke="#7157d9" stroke-width="4"/><circle cx="70" cy="132" r="4" fill="#df7a30"/>
    <path d="M146 132 198 42l52 90Z" fill="#f7f4ff" stroke="#2b9b74" stroke-width="3"/><path d="M198 42v90" stroke="#2b9b74" stroke-width="4"/><path d="M198 120h12v12" fill="none" stroke="#df7a30" stroke-width="3"/>
    <path d="M274 132 326 42l52 90Z" fill="#f7f4ff" stroke="#3278c8" stroke-width="3"/><path d="M326 42V132" stroke="#3278c8" stroke-width="4"/><path d="M309 58q17 13 34 0" fill="none" stroke="#df7a30" stroke-width="3"/>
    <path d="M402 132 432 50l74 82Z" fill="#f7f4ff" stroke="#d49a18" stroke-width="3"/><path d="M454 25v132" stroke="#d49a18" stroke-width="4" stroke-dasharray="6 5"/><path d="M454 120h12v12" fill="none" stroke="#df7a30" stroke-width="3"/><path d="M446 132h16" stroke="#df7a30" stroke-width="3"/>
    <text x="70" y="164" text-anchor="middle">MEDIANA</text><text x="198" y="164" text-anchor="middle">ALTURA</text><text x="326" y="164" text-anchor="middle">BISSETRIZ</text><text x="454" y="164" text-anchor="middle">MEDIATRIZ</text>
    <text x="260" y="203" text-anchor="middle">ponto médio · 90° · ângulo ao meio · meio + 90°</text>${close}`;

  if (visual === "triangulo-centros") return `${open("Quatro pontos notáveis e os segmentos que os formam")}
    <rect x="30" y="35" width="210" height="62" rx="15" fill="#eee9ff"/><rect x="280" y="35" width="210" height="62" rx="15" fill="#e8f8f1"/>
    <rect x="30" y="120" width="210" height="62" rx="15" fill="#e7f2ff"/><rect x="280" y="120" width="210" height="62" rx="15" fill="#fff5d7"/>
    <text x="135" y="61" text-anchor="middle">MEDIANAS</text><text x="135" y="82" text-anchor="middle">→ BARICENTRO</text><text x="385" y="61" text-anchor="middle">ALTURAS</text><text x="385" y="82" text-anchor="middle">→ ORTOCENTRO</text>
    <text x="135" y="146" text-anchor="middle">BISSETRIZES</text><text x="135" y="167" text-anchor="middle">→ INCENTRO</text><text x="385" y="146" text-anchor="middle">MEDIATRIZES</text><text x="385" y="167" text-anchor="middle">→ CIRCUNCENTRO</text>${close}`;

  if (visual === "triangulo-baricentro") return `${open("Mediana dividida pelo baricentro na razão dois para um")}
    <path d="M75 178 260 35l185 143Z" fill="#f7f4ff" stroke="#7157d9" stroke-width="5"/><path d="M260 35v143" stroke="#3278c8" stroke-width="5"/>
    <circle cx="260" cy="130.333" r="10" fill="#df7a30"/><path d="M275 35h70M275 130.333h70M275 178h70" stroke="#aaa3bb" stroke-width="2" stroke-dasharray="5 5"/>
    <text x="355" y="41">VÉRTICE</text><text x="355" y="136">BARICENTRO</text><text x="355" y="201">PONTO MÉDIO</text><text x="220" y="85">2 partes</text><text x="220" y="163">1 parte</text>${close}`;

  if (["triangulo-segmentos", "triangulo-centros", "triangulo-baricentro"].includes(visual)) return `${open("Segmentos e pontos notáveis de um triângulo")}
    <path d="M70 176 260 36l190 140Z" fill="#f7f4ff" stroke="#7157d9" stroke-width="5"/>
    <path d="M260 36v140" stroke="#2b9b74" stroke-width="5"/><path d="M70 176 355 106" stroke="#3278c8" stroke-width="4" stroke-dasharray="8 6"/>
    <circle cx="260" cy="113" r="9" fill="#df7a30"/><path d="M260 156h20v20" fill="none" stroke="#2b9b74" stroke-width="4"/>
    <text x="287" y="106">ponto de encontro</text><text x="287" y="168">90°</text>${close}`;

  if (visual === "mediatriz") return `${open("Construção da mediatriz com arcos de compasso")}
    <path d="M85 120h350" stroke="#7157d9" stroke-width="6"/><circle cx="85" cy="120" r="7" fill="#7157d9"/><circle cx="435" cy="120" r="7" fill="#7157d9"/>
    <path d="M85 120a210 210 0 0 1 350 0M85 120a210 210 0 0 0 350 0" fill="none" stroke="#3278c8" stroke-width="4" stroke-dasharray="7 6"/>
    <path d="M260 30v170" stroke="#2b9b74" stroke-width="5"/><path d="M260 120h18v18" fill="none" stroke="#2b9b74" stroke-width="4"/>
    <text x="70" y="148">A</text><text x="445" y="148">B</text><text x="278" y="48">mediatriz</text>${close}`;

  if (["quadrilatero-area", "trapezio", "losango"].includes(visual)) {
    if (visual === "losango") return `${open("Losango com as duas diagonais")}
      <path d="M260 30 440 110 260 190 80 110Z" fill="#eee9ff" stroke="#7157d9" stroke-width="5"/>
      <path d="M80 110h360M260 30v160" stroke="#2b9b74" stroke-width="5" stroke-dasharray="8 6"/>
      <path d="M260 110h18v18" fill="none" stroke="#df7a30" stroke-width="4"/><text x="350" y="99">D</text><text x="274" y="70">d</text>${close}`;
    if (visual === "trapezio") return `${open("Trapézio com bases paralelas e altura")}
      <path d="M70 175 145 50h230l75 125Z" fill="#fff5d7" stroke="#d49a18" stroke-width="5"/>
      <path d="M145 50v125" stroke="#2b9b74" stroke-width="5" stroke-dasharray="8 6"/><path d="M145 155h20v20" fill="none" stroke="#2b9b74" stroke-width="4"/>
      <text x="260" y="42" text-anchor="middle">base menor</text><text x="260" y="204" text-anchor="middle">base maior</text><text x="169" y="115">altura</text>${close}`;
    return `${open("Paralelogramo transformado em retângulo")}
      <path d="M55 165 110 55h180l-55 110Z" fill="#eee9ff" stroke="#7157d9" stroke-width="5"/><path d="M110 55v110" stroke="#2b9b74" stroke-width="4" stroke-dasharray="7 6"/>
      <path d="M315 55h180v110H315Z" fill="#e8f8f1" stroke="#2b9b74" stroke-width="5"/><path d="m285 110 25 0" stroke="#df7a30" stroke-width="5"/><path d="m302 99 12 11-12 11" fill="none" stroke="#df7a30" stroke-width="4"/>
      <text x="172" y="197" text-anchor="middle">mesma base e altura</text><text x="390" y="197" text-anchor="middle">mesma área</text>${close}`;
  }

  if (visual === "poligono-diagonais") return `${open("Diagonais ligando vértices não consecutivos")}
    <path d="m260 10 92 36 55 82-69 62H182l-69-62 55-82Z" fill="#e7f2ff" stroke="#3278c8" stroke-width="5"/>
    <path d="M168 46 352 46M168 46 407 128M168 46 338 190M168 46 182 190" stroke="#7157d9" stroke-width="4" stroke-dasharray="7 5"/>
    <circle cx="168" cy="46" r="8" fill="#df7a30"/><text x="260" y="215" text-anchor="middle">de um vértice: não conte ele mesmo nem os 2 vizinhos</text>${close}`;

  if (visual === "poligono-angulos") return `${open("Polígono dividido em triângulos para estudar os ângulos")}
    <path d="m260 10 92 36 55 82-69 62H182l-69-62 55-82Z" fill="#eee9ff" stroke="#7157d9" stroke-width="5"/>
    <path d="M168 46 352 46M168 46 407 128M168 46 338 190M168 46 182 190" stroke="#2b9b74" stroke-width="4" stroke-dasharray="7 5"/>
    <text x="260" y="215" text-anchor="middle">n lados → n − 2 triângulos → (n − 2) × 180°</text>${close}`;

  if (["poligono-diagonais", "poligono-angulos", "hexagono-inscrito"].includes(visual)) {
    const hexagon = regularPolygonPoints(260, 112, 88, 6);
    return `${open("Hexágono regular inscrito, com lado exatamente igual ao raio")}
    <circle cx="260" cy="112" r="88" fill="#f9fbff" stroke="#cfe0f7" stroke-width="3"/>
    <path d="${polygonPath(hexagon)}" fill="#e7f2ff" fill-opacity=".65" stroke="#3278c8" stroke-width="5"/>
    <path d="M${geometryPoint(hexagon[0])} L${geometryPoint(hexagon[3])} M${geometryPoint(hexagon[1])} L${geometryPoint(hexagon[4])} M${geometryPoint(hexagon[2])} L${geometryPoint(hexagon[5])}" stroke="#7157d9" stroke-width="3" stroke-dasharray="7 6"/><circle cx="260" cy="112" r="6" fill="#df7a30"/>
    <path d="M260 112 L${geometryPoint(hexagon[1])}" stroke="#2b9b74" stroke-width="5"/><text x="300" y="82">raio = lado</text>${close}`;
  }

  if (visual === "construcao-angulos") return `${open("Construção de ângulos por perpendicular e bissetriz")}
    <path d="M70 175H240M70 175V35M70 175 169 76" stroke="#7157d9" stroke-width="6" stroke-linecap="round"/><path d="M70 155h20v20" fill="none" stroke="#2b9b74" stroke-width="4"/>
    <path d="M330 175h135M330 175l68-118M330 175l118-68" stroke="#3278c8" stroke-width="6" stroke-linecap="round"/>
    <path d="M366 112q24 12 35 36M397 142q16 7 21 23" fill="none" stroke="#df7a30" stroke-width="4"/>
    <text x="155" y="205" text-anchor="middle">90° dividido ao meio</text><text x="400" y="205" text-anchor="middle">60° dividido ao meio</text>${close}`;

  if (visual === "unidades") return `${open("Comprimento, área, volume e capacidade")}
    <path d="M35 63h90" stroke="#7157d9" stroke-width="7"/><text x="80" y="48" text-anchor="middle">1 dimensão</text><text x="80" y="92" text-anchor="middle">m</text>
    <path d="M150 35h90v70h-90Z" fill="#e8f8f1" stroke="#2b9b74" stroke-width="4"/><text x="195" y="130" text-anchor="middle">m² · superfície</text>
    <path d="M275 50h75v75h-75ZM275 50l28-20h75v75l-28 20M350 50l28-20M350 125l28-20" fill="#e7f2ff" fill-opacity=".7" stroke="#3278c8" stroke-width="4"/><text x="326" y="151" text-anchor="middle">m³ · espaço</text>
    <path d="M410 38h70v100h-70Z" fill="#fff5d7" stroke="#d49a18" stroke-width="4"/><path d="M410 88h70" stroke="#d49a18" stroke-width="3"/><text x="445" y="164" text-anchor="middle">L · capacidade</text>${close}`;

  if (["volume-capacidade", "unidades"].includes(visual)) return `${open("Bloco retangular com três dimensões e conversão de capacidade")}
    <path d="M75 72h180v105H75ZM75 72l55-38h180v105l-55 38M255 72l55-38M255 177l55-38" fill="#e7f2ff" fill-opacity=".7" stroke="#3278c8" stroke-width="4"/>
    <path d="M355 65h100v105H355Z" fill="#e8f8f1" stroke="#2b9b74" stroke-width="5"/><path d="M355 120h100" stroke="#2b9b74" stroke-width="3" stroke-dasharray="7 5"/>
    <text x="165" y="199" text-anchor="middle">comprimento × largura × altura</text><text x="405" y="195" text-anchor="middle">volume ↔ litros</text>${close}`;

  if (visual === "circulo-area") return `${open("Círculo com raio destacado")}
    <circle cx="260" cy="112" r="82" fill="#fff5d7" stroke="#d49a18" stroke-width="5"/><circle cx="260" cy="112" r="7" fill="#7157d9"/>
    <path d="M260 112h82" stroke="#7157d9" stroke-width="6"/><text x="300" y="101">raio r</text><path d="M260 30a82 82 0 0 1 82 82" fill="none" stroke="#2b9b74" stroke-width="5"/>
    <text x="260" y="210" text-anchor="middle">a área ocupa toda a região interna</text>${close}`;

  if (["area-composta", "comparar-areas"].includes(visual)) return `${open("Figuras divididas para comparar ou somar áreas")}
    <path d="M55 170V55h150v115Z" fill="#e8f8f1" stroke="#2b9b74" stroke-width="5"/><path d="M205 170 300 75l75 95Z" fill="#eee9ff" stroke="#7157d9" stroke-width="5"/>
    <circle cx="430" cy="112" r="57" fill="#fff5d7" stroke="#d49a18" stroke-width="5"/><path d="M205 170h170" stroke="#df7a30" stroke-width="4" stroke-dasharray="7 5"/>
    <text x="214" y="204" text-anchor="middle">separe · calcule · combine</text>${close}`;

  return `${open("Triângulo com lados e ângulos destacados")}
    <path d="M75 175 260 38l185 137Z" fill="#eee9ff" stroke="#7157d9" stroke-width="5"/>
    <path d="M101 156q26 10 38 33M381 189q13-23 38-33M235 58q25 18 50 0" fill="none" stroke="#df7a30" stroke-width="5"/>
    <text x="145" y="105">lado</text><text x="350" y="105">lado</text><text x="260" y="207" text-anchor="middle">compare lados e ângulos</text>${close}`;
}

function createLearnIllustration(subject, visual) {
  if (subject === "Português — 8º ano") {
    return `
      <svg viewBox="0 0 520 170" role="img" aria-label="Ilustração de análise de uma frase">
        <rect x="28" y="26" width="464" height="118" rx="24" fill="#ffffff" opacity=".9"/>
        <rect x="58" y="55" width="112" height="38" rx="12" fill="#eee9ff"/>
        <rect x="184" y="55" width="112" height="38" rx="12" fill="#e8f8f1"/>
        <rect x="310" y="55" width="150" height="38" rx="12" fill="#fff5d7"/>
        <text x="114" y="80" text-anchor="middle">TERMO</text>
        <text x="240" y="80" text-anchor="middle">VERBO</text>
        <text x="385" y="80" text-anchor="middle">INFORMAÇÃO</text>
        <path d="M112 112h276" stroke="#7157d9" stroke-width="4" stroke-linecap="round" stroke-dasharray="7 10"/>
        <circle cx="112" cy="112" r="7" fill="#7157d9"/><circle cx="240" cy="112" r="7" fill="#57b995"/><circle cx="388" cy="112" r="7" fill="#f6c850"/>
      </svg>`;
  }
  if (subject === GEOMETRY_SUBJECT) {
    return createGeometryLearnIllustration(visual);
  }
  if (subject === "Ciências") {
    return `
      <svg viewBox="0 0 520 170" role="img" aria-label="Ilustração de um sistema científico">
        <circle cx="92" cy="85" r="48" fill="#eee9ff"/><circle cx="260" cy="85" r="58" fill="#e8f8f1"/><circle cx="428" cy="85" r="48" fill="#fff5d7"/>
        <path d="M144 85h52M324 85h52" stroke="#7157d9" stroke-width="5" stroke-linecap="round"/>
        <path d="m184 72 14 13-14 13M364 72l14 13-14 13" fill="none" stroke="#7157d9" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M72 85c12-26 30-26 42 0-12 26-30 26-42 0ZM235 57v56M217 85h86" fill="none" stroke="#5640bc" stroke-width="6" stroke-linecap="round"/>
        <path d="M404 105c8-36 36-36 44 0" fill="none" stroke="#d8a61f" stroke-width="7" stroke-linecap="round"/>
      </svg>`;
  }
  return `
    <svg viewBox="0 0 520 170" role="img" aria-label="Ilustração de aprendizagem de inglês">
      <path d="M42 37h210a18 18 0 0 1 18 18v55a18 18 0 0 1-18 18H133l-35 25 8-25H42a18 18 0 0 1-18-18V55a18 18 0 0 1 18-18Z" fill="#eee9ff"/>
      <path d="M298 50h180a18 18 0 0 1 18 18v49a18 18 0 0 1-18 18h-54l8 20-31-20H298a18 18 0 0 1-18-18V68a18 18 0 0 1 18-18Z" fill="#e8f8f1"/>
      <text x="146" y="91" text-anchor="middle">READ · NOTICE · CONNECT</text>
      <text x="388" y="97" text-anchor="middle">THINK IN CONTEXT</text>
      <circle cx="53" cy="66" r="6" fill="#7157d9"/><circle cx="75" cy="66" r="6" fill="#7157d9"/><circle cx="97" cy="66" r="6" fill="#7157d9"/>
    </svg>`;
}

function appendMiniExample(card, example) {
  if (!example) return;
  const exampleBox = document.createElement("div");
  const label = document.createElement("span");
  const [sentence, ...classification] = example.split("→");
  const sentenceText = document.createElement("span");
  exampleBox.className = "mini-card-example";
  label.className = "mini-example-label";
  label.textContent = "Exemplo";
  sentenceText.className = "mini-example-sentence";
  sentenceText.textContent = sentence.trim();
  exampleBox.append(label, sentenceText);
  if (classification.length) {
    const result = document.createElement("strong");
    result.className = "mini-example-result";
    result.textContent = classification.join("→").trim();
    exampleBox.appendChild(result);
  }
  card.appendChild(exampleBox);
}

function renderPortugueseConceptMap(guide) {
  const foundations = document.createElement("section");
  foundations.className = "learn-foundations";
  const foundationHeading = document.createElement("div");
  foundationHeading.className = "learn-visual-heading";
  foundationHeading.innerHTML = "<strong>Comece do zero</strong><span>Estas palavras aparecem no guia. Entenda-as antes de continuar.</span>";
  const foundationGrid = document.createElement("div");
  foundationGrid.className = "learn-foundation-grid";

  guide.fundamentos.forEach((item, index) => {
    const card = document.createElement("article");
    card.className = `learn-foundation-card tone-${["roxo", "verde", "amarelo"][index % 3]}`;
    const term = document.createElement("strong");
    const meaning = document.createElement("span");
    term.textContent = item.termo;
    meaning.textContent = item.significado;
    card.append(term, meaning);
    appendMiniExample(card, item.exemplo);
    foundationGrid.appendChild(card);
  });
  foundations.append(foundationHeading, foundationGrid);

  const map = document.createElement("section");
  map.className = "portuguese-concept-map";
  const mapHeading = document.createElement("div");
  mapHeading.className = "learn-visual-heading";
  mapHeading.innerHTML = "<strong>Mapa dos conceitos</strong><span>Compare as caixas: a cor ajuda a separar cada ideia.</span>";
  const mapGrid = document.createElement("div");
  mapGrid.className = "concept-map-grid";

  guide.conceitos.forEach((concept, index) => {
    const card = document.createElement("article");
    card.className = `concept-card tone-${concept.tom || "roxo"}`;
    const marker = document.createElement("span");
    const term = document.createElement("strong");
    const summary = document.createElement("small");
    marker.className = "concept-marker";
    marker.textContent = String(index + 1).padStart(2, "0");
    term.textContent = concept.termo;
    summary.textContent = concept.resumo;
    card.append(marker, term, summary);
    appendMiniExample(card, concept.exemplo);
    mapGrid.appendChild(card);
  });
  map.append(mapHeading, mapGrid);
  learnIllustration.append(foundations, map);
}

function getGeometryWorkedSpecs(visual) {
  const specs = {
    "triangulo-lados": [
      { tipo: "triangulo-lados-calculo", lados: ["5 cm", "5 cm", "5 cm"] },
      { tipo: "triangulo-lados-calculo", lados: ["7 cm", "7 cm", "4 cm"] },
      { tipo: "triangulo-lados-calculo", lados: ["4 cm", "5 cm", "6 cm"] },
    ],
    "triangulo-angulos": [
      { tipo: "triangulo-angulos-calculo", angulos: ["50°", "70°", "60°"], forma: [50, 70, 60] },
      { tipo: "triangulo-angulos-calculo", angulos: ["30°", "60°", "90°"], forma: [30, 60, 90] },
      { tipo: "triangulo-angulos-calculo", angulos: ["25°", "120°", "35°"], forma: [25, 120, 35] },
    ],
    "triangulo-soma": [
      { tipo: "triangulo-angulos-calculo", angulos: ["45°", "55°", "80°"], forma: [45, 55, 80] },
      { tipo: "triangulo-angulos-calculo", angulos: ["35°", "?", "65°"], forma: [35, 80, 65] },
    ],
    "triangulo-area": [
      { tipo: "triangulo-area", base: "8 cm", altura: "6 cm" },
      { tipo: "triangulo-area", base: "8 cm", altura: "6 cm" },
      { tipo: "triangulo-area", base: "8 cm", altura: "6 cm" },
      { tipo: "triangulo-area", base: "8 cm", altura: "6 cm", area: "A = 24 cm²" },
    ],
    "triangulo-congruencia": [
      { tipo: "triangulo-lados-calculo", lados: ["3 cm", "4 cm", "5 cm"] },
      { tipo: "triangulo-isosceles", esquerda: "5 cm", direita: "7 cm", vertice: "60°", base: "lado incluído" },
      { tipo: "triangulo-angulos-calculo", angulos: ["45°", "65°", "70°"], forma: [45, 65, 70] },
      { tipo: "triangulo-lados-calculo", lados: ["6 cm", "8 cm", "10 cm"] },
    ],
    "triangulo-existencia": [
      { tipo: "triangulo-lados-calculo", lados: ["5 cm", "6 cm", "8 cm"] },
      { tipo: "triangulo-lados-calculo", lados: ["4 cm", "5 cm", "9 cm"] },
      { tipo: "triangulo-lados-calculo", lados: ["2 cm", "6 cm", "7 cm"] },
    ],
    "triangulo-classificacao": [
      { tipo: "triangulo-lados-calculo", lados: ["6 cm", "6 cm", "9 cm"] },
      { tipo: "triangulo-angulos-calculo", angulos: ["45°", "45°", "90°"], forma: [45, 45, 90] },
      { tipo: "triangulo-isosceles", esquerda: "5 cm", direita: "5 cm", vertice: "90°", base: "5√2 cm", medidasLados: true },
    ],
    "triangulo-isosceles": [
      { tipo: "triangulo-isosceles", esquerda: "7 cm", direita: "7 cm", base: "4 cm" },
      { tipo: "triangulo-isosceles", esquerda: "65°", direita: "65°", vertice: "50°" },
      { tipo: "triangulo-isosceles", esquerda: "x", direita: "x", vertice: "40°" },
    ],
    "triangulo-externo": [
      { tipo: "triangulo-externo", internos: ["45°", "65°"], externo: "?" },
      { tipo: "triangulo-externo", internos: ["45°", "65°"], externo: "?" },
    ],
    "triangulo-perimetro": [
      { tipo: "triangulo-isosceles", esquerda: "x", direita: "x", base: "b", medidasLados: true },
      { tipo: "triangulo-isosceles", esquerda: "x", direita: "x", base: "8 cm · P = 30 cm", medidasLados: true },
    ],
    "triangulo-segmentos": [
      { tipo: "mediana", partes: ["6 cm", "6 cm"], total: "12 cm" },
      { tipo: "triangulo-area", base: "10 cm", altura: "8 cm" },
      { tipo: "bissetriz", partes: ["40°", "40°"], total: "80°" },
      { tipo: "mediatriz", distancias: ["", ""], partes: ["5 cm", "5 cm"] },
    ],
    "triangulo-centros": [
      { tipo: "baricentro", vg: "12 cm", gm: "6 cm", total: "18 cm" },
      { tipo: "triangulo-altura", rotulo: "90°" },
      { tipo: "bissetriz", partes: ["35°", "35°"], total: "70°" },
      { tipo: "mediatriz", distancias: ["5 cm", "5 cm"] },
    ],
    "triangulo-baricentro": [
      { tipo: "baricentro", vg: "10 cm", gm: "5 cm", total: "15 cm" },
      { tipo: "baricentro", vg: "?", gm: "1 parte", total: "18 cm" },
      { tipo: "baricentro", vg: "2 partes", gm: "?", total: "18 cm" },
    ],
    mediatriz: [
      { tipo: "mediatriz", distancias: ["", ""], partes: ["6 cm", "6 cm"] },
      { tipo: "mediatriz", distancias: ["", ""], partes: ["6 cm", "6 cm"] },
      { tipo: "mediatriz", distancias: ["7 cm", "7 cm"] },
    ],
    "quadrilateros-tipos": [
      { tipo: "quadrado", lado: "5 cm" },
      { tipo: "retangulo", base: "8 cm", altura: "5 cm" },
      { tipo: "losango-calculo", diagonalMaior: "8 cm", diagonalMenor: "6 cm" },
      { tipo: "trapezio-calculo", baseMaior: "10 cm", baseMenor: "6 cm", altura: "4 cm" },
    ],
    "quadrilatero-angulos": [
      { tipo: "quadrilatero-angulos-calculo", angulos: ["90°", "90°", "90°", "90°"] },
      { tipo: "quadrilatero-quatro-angulos", angulos: ["80°", "100°", "110°", "?"], forma: [80, 100, 110, 70] },
    ],
    "quadrilatero-area": [
      { tipo: "retangulo", base: "8 cm", altura: "5 cm", interno: "A = 40 cm²" },
      { tipo: "paralelogramo", base: "10 cm", altura: "4 cm" },
      { tipo: "retangulo", base: "10 cm", altura: "4 cm", interno: "A = 40 cm²" },
    ],
    "quadrado-area": [
      { tipo: "quadrado", lado: "6 cm", interno: "A = 36 cm²" },
      { tipo: "quadrado", lado: "6 cm", interno: "P = 24 cm" },
    ],
    losango: [
      { tipo: "losango-calculo", diagonalMaior: "lado 5 cm", diagonalMenor: "lado 5 cm" },
      { tipo: "losango-calculo", diagonalMaior: "D = 8 cm", diagonalMenor: "d = 6 cm" },
      { tipo: "losango-calculo", diagonalMaior: "8 cm", diagonalMenor: "6 cm" },
    ],
    trapezio: [
      { tipo: "trapezio-calculo", baseMaior: "B = 10 cm", baseMenor: "b = 6 cm", altura: "h = 4 cm" },
      { tipo: "trapezio-calculo", baseMaior: "10 cm", baseMenor: "6 cm", altura: "4 cm · 90°" },
      { tipo: "trapezio-calculo", baseMaior: "10 cm", baseMenor: "6 cm", altura: "4 cm" },
    ],
    "escala-area": [
      { tipo: "retangulo", base: "8 → 16 cm", altura: "5 cm", interno: "40 → 80 cm²" },
      { tipo: "retangulo", base: "8 → 16 cm", altura: "5 → 10 cm", interno: "40 → 160 cm²" },
      { tipo: "quadrado", lado: "3 → 9 cm", interno: "A: 9 → 81 cm²" },
    ],
    "poligonos-nomes": [3, 5, 7, 9].map((n) => ({ tipo: "poligono-calculo", n, centro: `${n} lados`, detalhe: `conte: ${n}` })),
    "poligono-regular": [
      { tipo: "poligono-calculo", n: 6, centro: "lado = 4 cm", detalhe: "6 lados iguais" },
      { tipo: "poligono-calculo", n: 6, centro: "interno = 120°", detalhe: "6 ângulos iguais" },
      { tipo: "poligono-calculo", n: 6, centro: "lado = 4 cm", detalhe: "interno = 120°" },
    ],
    "poligono-diagonais": [
      { tipo: "poligono-calculo", n: 5, diagonais: "uma", centro: "diagonal", detalhe: "liga não vizinhos" },
      { tipo: "poligono-calculo", n: 6, diagonais: "vertice", centro: "6 − 3 = 3", detalhe: "por vértice" },
      { tipo: "poligono-calculo", n: 5, diagonais: "todas", centro: "D = 5", detalhe: "5 × (5 − 3) ÷ 2" },
    ],
    "poligono-angulos": [
      { tipo: "poligono-calculo", n: 6, centro: "S = 720°", detalhe: "(6 − 2) × 180°" },
      { tipo: "poligono-calculo", n: 6, centro: "interno = 120°", detalhe: "720° ÷ 6" },
      { tipo: "poligono-calculo", n: 8, centro: "externo = 45°", detalhe: "360° ÷ 8" },
    ],
    "poligono-convexidade": [
      { tipo: "poligono-calculo", n: 5, centro: "5 ângulos < 180°", detalhe: "diagonais internas" },
      { tipo: "poligono-calculo", n: 5, centro: "1 ângulo > 180°", detalhe: "há reentrância" },
    ],
    "construcao-angulos": [90, 60, 45, 30].map((angle) => ({ tipo: "poligono-calculo", n: angle === 60 ? 3 : 4, centro: `${angle}°`, detalhe: angle === 45 ? "90° ÷ 2" : angle === 30 ? "60° ÷ 2" : `ângulo de ${angle}°` })),
    "hexagono-inscrito": [
      { tipo: "poligono-calculo", n: 6, centro: "360° ÷ 6", detalhe: "central = 60°" },
      { tipo: "poligono-calculo", n: 6, centro: "raio = 4 cm", detalhe: "lado = 4 cm" },
      { tipo: "poligono-calculo", n: 6, centro: "6 marcações", detalhe: "abertura = 4 cm" },
    ],
    unidades: [
      { tipo: "comprimento", valor: "parede = 5 m", detalhe: "1 dimensão: comprimento" },
      { tipo: "retangulo", base: "5 m", altura: "4 m", interno: "A = 20 m²" },
      { tipo: "bloco", comprimento: "5 cm", largura: "4 cm", altura: "3 cm" },
      { tipo: "reservatorio", nivelY: 95, percentual: "20 L", capacidade: "capacidade: 20 L" },
    ],
    "volume-capacidade": [
      { tipo: "bloco", comprimento: "5 cm", largura: "4 cm", altura: "3 cm" },
      { tipo: "cubo", aresta: "3 cm" },
      { tipo: "cubo", aresta: "1 dm", interno: "1 dm³ = 1 L" },
      { tipo: "bloco", comprimento: "40 cm", largura: "25 cm", altura: "20 cm" },
    ],
    "circulo-area": [
      { tipo: "circulo-calculo", diametro: "10 cm · r = 5 cm" },
      { tipo: "circulo-calculo", raio: "r = 3 cm · A = 28,26 cm²" },
      { tipo: "circulo-calculo", raio: "r = 3 cm · C = 18,84 cm" },
    ],
    "area-composta": [
      { tipo: "area-composta-calculo", base: "14 cm", altura: "8 cm", recorte: "4 × 2 cm" },
      { tipo: "area-composta-calculo", base: "10 cm", altura: "6 cm", recorte: "somar 4 × 3 cm" },
      { tipo: "area-composta-calculo", base: "8 m", altura: "4 m", recorte: "2,5 × 2 m" },
    ],
    "comparar-areas": [
      { tipo: "quadrado", lado: "6 cm · A = 36 cm²" },
      { tipo: "circulo-calculo", raio: "r = 3 cm · A = 28,26 cm²" },
    ],
  };
  return specs[visual] || [{ tipo: "triangulo-angulos-calculo", angulos: ["50°", "70°", "60°"], forma: [50, 70, 60] }];
}

function createGeometryWorkedDiagram(visual, index = 0, question = null, isMain = false) {
  if (!question?.diagrama && visual === "triangulo-congruencia") {
    const open = `<svg viewBox="0 0 480 240" role="img" aria-label="Dois triângulos congruentes com medidas correspondentes"><rect x="4" y="4" width="472" height="232" rx="20" fill="#fff"/>`;
    const close = "</svg>";
    if (index === 1) return `${open}
      <path d="M35 190h140L85 103.397Z" fill="#eee9ff" stroke="#7157d9" stroke-width="5"/><path d="M275 190h140l-90-86.603Z" fill="#e8f8f1" stroke="#2b9b74" stroke-width="5"/>
      <text x="105" y="218" text-anchor="middle">7 cm</text><text x="52" y="140" text-anchor="end">5 cm</text><text x="84" y="181">60°</text>
      <text x="345" y="218" text-anchor="middle">7 cm</text><text x="292" y="140" text-anchor="end">5 cm</text><text x="324" y="181">60°</text><text x="240" y="30" text-anchor="middle">LAL: 5 cm · 60° · 7 cm</text>${close}`;
    if (index === 2) {
      const first = triangleFromBaseAngles(35, 190, 145, 45, 70);
      const second = { points: first.points.map((point) => ({ x: point.x + 250, y: point.y })) };
      return `${open}<path d="${trianglePath(first)}" fill="#eee9ff" stroke="#7157d9" stroke-width="5"/><path d="${trianglePath(second)}" fill="#e8f8f1" stroke="#2b9b74" stroke-width="5"/>
        <text x="108" y="218" text-anchor="middle">8 cm</text><text x="78" y="181" text-anchor="middle">45°</text><text x="142" y="172" text-anchor="middle">70°</text>
        <text x="358" y="218" text-anchor="middle">8 cm</text><text x="328" y="181" text-anchor="middle">45°</text><text x="392" y="172" text-anchor="middle">70°</text><text x="240" y="30" text-anchor="middle">ALA: 45° · 8 cm · 70°</text>${close}`;
    }
    const scale = index === 3 ? 2 : 1;
    const values = scale === 2 ? ["6 cm", "8 cm", "10 cm"] : ["3 cm", "4 cm", "5 cm"];
    return `${open}<path d="M62 190V70h90Z" fill="#eee9ff" stroke="#7157d9" stroke-width="5"/><path d="M300 190V70h90Z" fill="#e8f8f1" stroke="#2b9b74" stroke-width="5"/>
      <text x="107" y="60" text-anchor="middle">${values[0]}</text><text x="54" y="135" text-anchor="end">${values[1]}</text><text x="121" y="140">${values[2]}</text>
      <text x="345" y="60" text-anchor="middle">${values[0]}</text><text x="292" y="135" text-anchor="end">${values[1]}</text><text x="359" y="140">${values[2]}</text><text x="240" y="30" text-anchor="middle">${values.join(" · ")} nos dois</text>${close}`;
  }
  if (!question?.diagrama && visual === "triangulo-existencia" && index === 1) {
    return `<svg viewBox="0 0 480 240" role="img" aria-label="Segmentos de quatro, cinco e nove centímetros alinhados, sem formar triângulo"><rect x="4" y="4" width="472" height="232" rx="20" fill="#fff"/>
      <path d="M40 130h180" stroke="#7157d9" stroke-width="7"/><path d="M220 130h220" stroke="#2b9b74" stroke-width="7"/><path d="M40 175h400" stroke="#d49a18" stroke-width="7"/>
      <text x="130" y="115" text-anchor="middle">4 cm</text><text x="330" y="115" text-anchor="middle">5 cm</text><text x="240" y="205" text-anchor="middle">9 cm</text><text x="240" y="45" text-anchor="middle">4 + 5 = 9 → fica alinhado</text>${"</svg>"}`;
  }
  if (!question?.diagrama && visual === "quadrilatero-area" && index === 0 && isMain) {
    return `<svg viewBox="0 0 480 240" role="img" aria-label="Paralelogramo e retângulo com base dez e altura quatro, ambos com área quarenta">
      <rect x="4" y="4" width="472" height="232" rx="20" fill="#fff"/>
      <path d="M28 174 78 54h150l-50 120Z" fill="#eee9ff" stroke="#7157d9" stroke-width="5"/>
      <path d="M78 54v120" stroke="#2b9b74" stroke-width="4" stroke-dasharray="8 6"/>${geometryRightAngleMarker({ x: 78, y: 174 }, { x: 78, y: 54 }, { x: 178, y: 174 }, 20)}
      <path d="M272 54h180v120H272Z" fill="#e8f8f1" stroke="#2b9b74" stroke-width="5"/>${geometryRightAngleMarker({ x: 272, y: 174 }, { x: 272, y: 54 }, { x: 452, y: 174 }, 20)}
      <text x="128" y="207" text-anchor="middle">b = 10 cm</text><text x="86" y="150">h = 4 cm</text>
      <text x="362" y="207" text-anchor="middle">b = 10 cm</text><text x="284" y="100">h = 4 cm</text>
      <text x="150" y="104" text-anchor="middle">A = 40 cm²</text><text x="362" y="150" text-anchor="middle">A = 40 cm²</text>
    </svg>`;
  }
  if (!question?.diagrama && visual === "poligono-convexidade" && isMain) {
    return `<svg viewBox="0 0 480 240" role="img" aria-label="Polígono convexo e polígono não convexo com ângulos medidos">
      <rect x="4" y="4" width="472" height="232" rx="20" fill="#fff"/>
      <path d="M40 170 65 75 150 40 215 105 185 190 85 195Z" fill="#e8f8f1" stroke="#2b9b74" stroke-width="5"/>
      <path d="M270 55H440V195H360V125H270Z" fill="#fff0e4" stroke="#df7a30" stroke-width="5"/>
      <text x="128" y="25" text-anchor="middle">todos os ângulos &lt; 180°</text><text x="355" y="25" text-anchor="middle">reentrância = 270°</text>
      <text x="128" y="224" text-anchor="middle">CONVEXO</text><text x="355" y="224" text-anchor="middle">NÃO CONVEXO</text>
    </svg>`;
  }
  if (!question?.diagrama && visual === "poligono-convexidade" && index === 1) {
    return `<svg viewBox="0 0 480 240" role="img" aria-label="Polígono não convexo com ângulo interno de 270 graus"><rect x="4" y="4" width="472" height="232" rx="20" fill="#fff"/><path d="M95 35H385V210H270V120H95Z" fill="#fff0e4" stroke="#df7a30" stroke-width="6"/><text x="270" y="108" text-anchor="middle">270°</text><text x="240" y="230" text-anchor="middle">ângulo interno maior que 180°</text></svg>`;
  }
  if (!question?.diagrama && visual === "construcao-angulos") {
    const angles = [90, 60, 45, 30];
    const angle = angles[index] || 90;
    const radians = angle * Math.PI / 180;
    const x = geometryRound(95 + 120 * Math.cos(radians));
    const y = geometryRound(190 - 120 * Math.sin(radians));
    return `<svg viewBox="0 0 480 240" role="img" aria-label="Construção exata de um ângulo de ${angle} graus">
      <rect x="4" y="4" width="472" height="232" rx="20" fill="#fff"/>
      <path d="M95 190H405M95 190L${x} ${y}" stroke="#7157d9" stroke-width="6" stroke-linecap="round"/>
      <path d="M155 190 A60 60 0 0 0 ${geometryRound(95 + 60 * Math.cos(radians))} ${geometryRound(190 - 60 * Math.sin(radians))}" fill="none" stroke="#df7a30" stroke-width="5"/>
      <text x="${geometryRound(95 + 92 * Math.cos(radians / 2))}" y="${geometryRound(190 - 92 * Math.sin(radians / 2) + 5)}" text-anchor="middle">${angle}°</text><text x="240" y="222" text-anchor="middle">${angle === 45 ? "90° ÷ 2 = 45°" : angle === 30 ? "60° ÷ 2 = 30°" : `medida exata: ${angle}°`}</text>
    </svg>`;
  }
  if (!question?.diagrama && visual === "hexagono-inscrito-angulos") {
    const center = { x: 240, y: 120 };
    const points = regularPolygonPoints(center.x, center.y, 82, 6);
    const first = points[0];
    const second = points[1];
    const triangle = `M${geometryPoint(center)} L${geometryPoint(first)} L${geometryPoint(second)} Z`;
    const open = `<svg viewBox="0 0 480 240" role="img" aria-label="Hexágono regular inscrito com ângulos centrais e triângulo central"><rect x="4" y="4" width="472" height="232" rx="20" fill="#fff"/>`;
    const circle = `<circle cx="${center.x}" cy="${center.y}" r="82" fill="#f8fbff" stroke="#bcd5f4" stroke-width="4"/>`;
    const hexagon = `<path d="${polygonPath(points)}" fill="#e7f2ff" fill-opacity=".7" stroke="#3278c8" stroke-width="5"/>`;
    const rays = `<path d="M${geometryPoint(center)} L${geometryPoint(first)} M${geometryPoint(center)} L${geometryPoint(second)}" stroke="#2b9b74" stroke-width="4"/>`;
    const marker = `<circle cx="${center.x}" cy="${center.y}" r="5" fill="#7157d9"/><text x="226" y="141">O</text>`;
    if (index === 0) {
      const radii = points.map((point) => `M${geometryPoint(center)} L${geometryPoint(point)}`).join(" ");
      return `${open}${circle}${hexagon}<path d="${radii}" stroke="#2b9b74" stroke-width="3"/>${marker}<text x="240" y="228" text-anchor="middle">seis ângulos centrais iguais</text></svg>`;
    }
    const highlightedTriangle = `<path d="${triangle}" fill="#fff5d7" fill-opacity=".72" stroke="#df7a30" stroke-width="3"/>`;
    if (index === 1) {
      const angle = geometryAngleLabelPoint(center, first, second, 36);
      return `${open}${circle}${hexagon}${highlightedTriangle}${rays}<path d="${geometryAngleArc(center, first, second, 25)}" fill="none" stroke="#df7a30" stroke-width="4"/>${marker}<text x="${angle.x}" y="${angle.y}">α</text><text x="240" y="228" text-anchor="middle">ângulo central</text></svg>`;
    }
    const central = geometryAngleLabelPoint(center, first, second, 36);
    const firstBase = geometryAngleLabelPoint(first, center, second, 30);
    const secondBase = geometryAngleLabelPoint(second, center, first, 30);
    return `${open}${circle}${hexagon}${highlightedTriangle}${rays}
      <path d="${geometryAngleArc(center, first, second, 25)} ${geometryAngleArc(first, center, second, 21)} ${geometryAngleArc(second, center, first, 21)}" fill="none" stroke="#df7a30" stroke-width="3"/>
      ${marker}<text x="${central.x}" y="${central.y}">α</text><text x="${firstBase.x}" y="${firstBase.y}">β</text><text x="${secondBase.x}" y="${secondBase.y}">β</text>
      <text x="240" y="228" text-anchor="middle">α + β + β = 180°</text></svg>`;
  }
  if (!question?.diagrama && visual === "hexagono-inscrito") {
    const points = regularPolygonPoints(240, 120, 88, 6);
    return `<svg viewBox="0 0 480 240" role="img" aria-label="Hexágono regular inscrito com raio e lado de quatro centímetros">
      <rect x="4" y="4" width="472" height="232" rx="20" fill="#fff"/><circle cx="240" cy="120" r="88" fill="#f8fbff" stroke="#bcd5f4" stroke-width="4"/>
      <path d="${polygonPath(points)}" fill="#e7f2ff" fill-opacity=".7" stroke="#3278c8" stroke-width="5"/>
      <path d="M240 120 L${geometryPoint(points[1])} M240 120 L${geometryPoint(points[2])}" stroke="#7157d9" stroke-width="4"/>
      <text x="262" y="88" text-anchor="middle">r = 4 cm</text><text x="240" y="220" text-anchor="middle">lado = 4 cm · ângulo central = 60°</text>
    </svg>`;
  }
  if (!question?.diagrama && visual === "losango" && index === 0) {
    return `<svg viewBox="0 0 480 240" role="img" aria-label="Losango com quatro lados de cinco centímetros"><rect x="4" y="4" width="472" height="232" rx="20" fill="#fff"/><path d="M240 25 425 120 240 215 55 120Z" fill="#eee9ff" stroke="#7157d9" stroke-width="5"/><text x="130" y="54" text-anchor="middle">5 cm</text><text x="350" y="54" text-anchor="middle">5 cm</text><text x="130" y="196" text-anchor="middle">5 cm</text><text x="350" y="196" text-anchor="middle">5 cm</text></svg>`;
  }
  if (!question?.diagrama && visual === "area-composta" && index === 1) {
    return `<svg viewBox="0 0 480 240" role="img" aria-label="Duas áreas retangulares somadas"><rect x="4" y="4" width="472" height="232" rx="20" fill="#fff"/><path d="M45 65h270v130H45Z" fill="#e8f8f1" stroke="#2b9b74" stroke-width="5"/><path d="M315 117h120v78H315Z" fill="#eee9ff" stroke="#7157d9" stroke-width="5"/><text x="180" y="220" text-anchor="middle">10 × 6 = 60 cm²</text><text x="375" y="220" text-anchor="middle">4 × 3 = 12 cm²</text><text x="240" y="35" text-anchor="middle">60 + 12 = 72 cm²</text></svg>`;
  }
  if (!question?.diagrama && visual === "comparar-areas" && index === 0) {
    return `<svg viewBox="0 0 480 240" role="img" aria-label="Comparação numérica entre as áreas de um quadrado e um círculo">
      <rect x="4" y="4" width="472" height="232" rx="20" fill="#fff"/><path d="M50 48h150v150H50Z" fill="#eee9ff" stroke="#7157d9" stroke-width="5"/>
      <circle cx="355" cy="123" r="75" fill="#fff5d7" stroke="#d49a18" stroke-width="5"/><path d="M355 123h75" stroke="#7157d9" stroke-width="5"/>
      <text x="125" y="220" text-anchor="middle">lado 6 cm → A = 36 cm²</text><text x="355" y="220" text-anchor="middle">r = 3 cm → A = 28,26 cm²</text>
    </svg>`;
  }
  const spec = question?.diagrama || getGeometryWorkedSpecs(visual)[index] || getGeometryWorkedSpecs(visual)[0];
  return createGeometryQuestionDiagram(spec);
}

function createGeometryCardDiagram(visual, index, title) {
  const open = (label) => `<svg viewBox="0 0 220 112" role="img" aria-label="${label}"><rect x="1" y="1" width="218" height="110" rx="12" fill="#fff" fill-opacity=".78"/>`;
  const close = "</svg>";
  const triangle = (points, stroke = "#7157d9", fill = "#eee9ff") => `<path d="${trianglePath(points)}" fill="${fill}" stroke="${stroke}" stroke-width="3"/>`;

  if (visual === "triangulo-lados") {
    const specs = [
      triangleFromBaseAngles(45, 87, 130, 60, 60),
      triangleFromBaseAngles(45, 87, 130, 68, 68),
      triangleFromBaseAngles(45, 87, 130, 43, 71),
    ];
    const labels = ["5 cm", "7 · 7 · 4 cm", "4 · 5 · 6 cm"];
    return `${open(`${title}: medidas dos lados`)}${triangle(specs[index] || specs[0])}<text x="110" y="105" text-anchor="middle">${labels[index] || labels[0]}</text>${close}`;
  }

  if (visual === "triangulo-angulos") {
    if (index === 1) return `${open("Triângulo retângulo de 30, 60 e 90 graus")}<path d="M45 88V25h110Z" fill="#e7f2ff" stroke="#3278c8" stroke-width="3"/><path d="M45 74h14v14" fill="none" stroke="#df7a30" stroke-width="3"/><text x="31" y="63">90°</text><text x="110" y="105" text-anchor="middle">30° + 60° + 90°</text>${close}`;
    const spec = index === 2
      ? triangleFromBaseAngles(35, 87, 150, 25, 35)
      : triangleFromBaseAngles(35, 87, 150, 50, 60);
    const labels = index === 2 ? ["25°", "120°", "35°"] : ["50°", "70°", "60°"];
    const apex = spec.points[1];
    return `${open(`${title}: ângulos medidos`)}${triangle(spec, index === 2 ? "#df7a30" : "#2b9b74", index === 2 ? "#fff0e4" : "#e8f8f1")}<text x="39" y="102">${labels[0]}</text><text x="${geometryRound(apex.x)}" y="${geometryRound(apex.y + 18)}" text-anchor="middle">${labels[1]}</text><text x="181" y="102" text-anchor="end">${labels[2]}</text>${close}`;
  }

  if (visual === "quadrilateros-tipos") {
    const figures = [
      '<path d="M70 18h80v80H70Z" fill="#eee9ff" stroke="#7157d9" stroke-width="4"/>',
      '<path d="M45 30h130v68H45Z" fill="#e8f8f1" stroke="#2b9b74" stroke-width="4"/>',
      '<path d="M110 12 174 56 110 100 46 56Z" fill="#e7f2ff" stroke="#3278c8" stroke-width="4"/>',
      '<path d="M38 96 68 25h84l30 71Z" fill="#fff5d7" stroke="#d49a18" stroke-width="4"/>',
    ];
    return `${open(title)}${figures[index] || figures[0]}${close}`;
  }

  if (visual === "triangulo-segmentos") {
    const base = '<path d="M30 92 98 18 190 92Z" fill="#f7f4ff" stroke="#7157d9" stroke-width="3"/>';
    const marks = [
      '<path d="M98 18 110 92" stroke="#df7a30" stroke-width="4"/><path d="M102 92h16" stroke="#3278c8" stroke-width="3"/>',
      '<path d="M98 18v74" stroke="#2b9b74" stroke-width="4"/><path d="M98 79h13v13" fill="none" stroke="#df7a30" stroke-width="3"/>',
      '<path d="M98 18 103.6 92" stroke="#3278c8" stroke-width="4"/><path d="M83 30q14 11 27 1" fill="none" stroke="#df7a30" stroke-width="3"/>',
      '<path d="M110 7v98" stroke="#d49a18" stroke-width="4" stroke-dasharray="6 4"/><path d="M110 79h13v13" fill="none" stroke="#df7a30" stroke-width="3"/>',
    ];
    return `${open(title)}${base}${marks[index] || marks[0]}${close}`;
  }

  if (visual === "poligonos-nomes") {
    const pair = [[3, 4], [5, 6], [7, 8], [9, 10]][index] || [3, 4];
    const first = regularPolygonPoints(65, 55, 35, pair[0]);
    const second = regularPolygonPoints(157, 55, 35, pair[1]);
    return `${open(`${pair[0]} e ${pair[1]} lados`)}<path d="${polygonPath(first)}" fill="#eee9ff" stroke="#7157d9" stroke-width="3"/><path d="${polygonPath(second)}" fill="#e8f8f1" stroke="#2b9b74" stroke-width="3"/><text x="65" y="105" text-anchor="middle">${pair[0]} lados</text><text x="157" y="105" text-anchor="middle">${pair[1]} lados</text>${close}`;
  }

  if (visual === "construcao-angulos") {
    const angles = [90, 60, 45, 30];
    const angle = angles[index] || 90;
    const radians = angle * Math.PI / 180;
    const endX = 42 + 70 * Math.cos(radians);
    const endY = 92 - 70 * Math.sin(radians);
    return `${open(`Construção exata de ${angle} graus`)}<path d="M42 92h145M42 92 ${geometryRound(endX)} ${geometryRound(endY)}" stroke="#7157d9" stroke-width="4" stroke-linecap="round"/><path d="M70 92 A28 28 0 0 0 ${geometryRound(42 + 28 * Math.cos(radians))} ${geometryRound(92 - 28 * Math.sin(radians))}" fill="none" stroke="#df7a30" stroke-width="4"/><text x="110" y="108" text-anchor="middle">${angle}°</text>${close}`;
  }

  if (visual === "escala-area") {
    const shapes = [
      '<path d="M18 52h55v40H18ZM118 52h110v40H118Z" transform="scale(.9 1)" fill="#eee9ff" stroke="#7157d9" stroke-width="3"/>',
      '<path d="M16 60h50v30H16ZM105 30h100v60H105Z" fill="#e8f8f1" stroke="#2b9b74" stroke-width="3"/>',
      '<path d="M16 68h30v20H16ZM92 28h90v60H92Z" fill="#e7f2ff" stroke="#3278c8" stroke-width="3"/>',
    ];
    return `${open(title)}${shapes[index] || shapes[0]}${close}`;
  }

  if (visual === "circulo-area") {
    return `${open(title)}<circle cx="110" cy="55" r="40" fill="#fff5d7" stroke="#d49a18" stroke-width="4"/><path d="M110 55h40" stroke="#7157d9" stroke-width="4"/><circle cx="110" cy="55" r="4" fill="#7157d9"/><text x="130" y="48">r</text>${close}`;
  }

  if (visual === "volume-capacidade" || visual === "unidades") {
    return `${open(title)}<path d="M35 38h95v55H35ZM35 38l28-19h95v55l-28 19M130 38l28-19M130 93l28-19" fill="#e7f2ff" fill-opacity=".75" stroke="#3278c8" stroke-width="3"/><text x="176" y="61" text-anchor="middle">1 dm³</text><text x="176" y="82" text-anchor="middle">= 1 L</text>${close}`;
  }

  return createGeometryWorkedDiagram(visual, index);
}

function geometryQuestionFigureMarkup(question) {
  if (question?.diagrama) return createGeometryQuestionDiagram(question.diagrama);
  if (question?.visualGeometria) return createGeometryWorkedDiagram(question.visualGeometria, 0, question, true);
  return "";
}

// Figura de abertura do APRENDER: um exemplo do assunto que não repete a figura da questão,
// nem os desenhos dos cartões e do "Exemplo parecido" que aparecem logo abaixo.
function pickGeometryLessonFigure(guide, question) {
  const safe = (build) => { try { return build(); } catch { return ""; } };
  const normalize = (markup) => String(markup).replace(/s+/g, " ").trim();
  const taken = new Set([normalize(geometryQuestionFigureMarkup(question))]);
  (guide.quadro || []).forEach((item, index) => taken.add(normalize(safe(() => createGeometryWorkedDiagram(guide.visual, index)))));
  (guide.secoes || []).forEach((section) => {
    if (!section.figura) return;
    taken.add(normalize(safe(() => (section.figura.guia
      ? createGeometryWorkedDiagram(section.figura.guia, section.figura.indice || 0)
      : createGeometryQuestionDiagram(section.figura)))));
  });
  const candidates = [safe(() => createGeometryWorkedDiagram(guide.visual, 0, null, true))];
  for (let index = 0; index < 4; index += 1) candidates.push(safe(() => createGeometryWorkedDiagram(guide.visual, index)));
  return candidates.find((markup) => markup.includes("<svg") && !taken.has(normalize(markup))) || "";
}

function renderGeometryVisualLesson(guide, question) {
  const lessonFigure = pickGeometryLessonFigure(guide, question);
  if (lessonFigure) {
    const figure = document.createElement("div");
    figure.className = "geometry-main-figure";
    const figureTitle = document.createElement("strong");
    const figureHint = document.createElement("span");
    const figureDiagram = document.createElement("div");
    figureTitle.textContent = "Exemplo visual com valores";
    figureHint.textContent = "Observe as medidas no desenho antes de aplicar a regra.";
    figureDiagram.className = "geometry-main-worked-diagram";
    figureDiagram.innerHTML = lessonFigure;
    figure.append(figureTitle, figureHint, figureDiagram);
    learnIllustration.appendChild(figure);
  }

  if (!guide.quadro?.length) return;

  const reference = document.createElement("section");
  reference.className = "geometry-reference";
  const heading = document.createElement("div");
  heading.className = "learn-visual-heading";
  heading.innerHTML = "<strong>Veja, compare e aprenda</strong><span>Use o desenho e os cartões juntos para reconhecer cada caso.</span>";
  const grid = document.createElement("div");
  grid.className = "geometry-reference-grid";

  guide.quadro.forEach((item, index) => {
    const card = document.createElement("article");
    card.className = `geometry-reference-card tone-${item.tom || ["roxo", "verde", "azul", "laranja"][index % 4]}`;
    const title = document.createElement("strong");
    const text = document.createElement("p");
    title.textContent = item.titulo;
    text.textContent = item.texto;
    const diagram = document.createElement("div");
    diagram.className = "geometry-card-diagram";
    diagram.innerHTML = createGeometryWorkedDiagram(guide.visual, index);
    card.append(title, text, diagram);
    if (item.exemplo) appendMiniExample(card, item.exemplo);
    grid.appendChild(card);
  });

  reference.append(heading, grid);
  learnIllustration.appendChild(reference);
}

function renderLearnGuide() {
  const question = quizQuestions[currentQuestion];
  const guide = window.decolaBanco?.guias.get(question.aprender) || obterGuiaAprender(question);
  if (!guide) return;

  const isPortuguese = question.materia === PORTUGUESE_SUBJECT;
  const isGeometry = question.materia === GEOMETRY_SUBJECT;
  learnPanel.classList.toggle("is-portuguese-guide", isPortuguese);
  learnPanel.classList.toggle("is-geometry-guide", isGeometry);
  learnKicker.textContent = isGeometry ? "AULA VISUAL · CONTEÚDO COMPLETO" : "GUIA DE APRENDIZAGEM";

  learnTitle.textContent = guide.titulo;
  learnIntro.textContent = guide.introducao;
  learnIllustration.replaceChildren();
  if (isPortuguese) renderPortugueseConceptMap(guide);
  else if (isGeometry) renderGeometryVisualLesson(guide, question);
  else learnIllustration.innerHTML = createLearnIllustration(question.materia, guide.visual);

  learnSections.replaceChildren();
  guide.secoes.forEach((section, sectionIndex) => {
    const article = document.createElement("article");
    article.className = `learn-section tone-${section.tom || ["roxo", "verde", "azul"][sectionIndex % 3]}`;
    const heading = document.createElement("div");
    const number = document.createElement("span");
    const title = document.createElement("h4");
    const text = document.createElement("p");
    heading.className = "learn-section-heading";
    number.className = "learn-section-number";
    number.textContent = String(sectionIndex + 1).padStart(2, "0");
    title.textContent = section.titulo;
    text.textContent = section.texto;
    heading.append(number, title);
    article.append(heading, text);
    if (section.termos?.length) {
      const keywords = document.createElement("div");
      keywords.className = "learn-keywords";
      section.termos.forEach((keyword) => {
        const chip = document.createElement("span");
        chip.textContent = keyword;
        keywords.appendChild(chip);
      });
      article.appendChild(keywords);
    }
    if (section.exemplos?.length) {
      const exampleLabel = document.createElement("strong");
      const list = document.createElement("ul");
      exampleLabel.textContent = "Exemplos paralelos";
      section.exemplos.forEach((example) => {
        const item = document.createElement("li");
        const [sentence, ...analysis] = example.split("→");
        const sentenceText = document.createElement("span");
        sentenceText.className = "example-sentence";
        sentenceText.textContent = sentence.trim();
        item.appendChild(sentenceText);
        if (analysis.length) {
          const connector = document.createElement("span");
          const result = document.createElement("span");
          connector.className = "example-connector";
          connector.textContent = "então";
          result.className = "example-result";
          result.textContent = analysis.join("→").trim();
          item.append(connector, result);
        }
        list.appendChild(item);
      });
      article.append(exampleLabel, list);
    }
    if (section.figura) {
      const exampleFigure = document.createElement("div");
      exampleFigure.className = "learn-example-figure";
      exampleFigure.innerHTML = section.figura.guia
        ? createGeometryWorkedDiagram(section.figura.guia, section.figura.indice || 0)
        : createGeometryQuestionDiagram(section.figura);
      article.appendChild(exampleFigure);
    }
    if (section.microquestao) {
      const micro = section.microquestao;
      const prompt = document.createElement("p");
      const options = document.createElement("div");
      const localFeedback = document.createElement("p");
      const retry = document.createElement("button");
      prompt.textContent = micro.pergunta;
      options.className = "answer-list";
      options.setAttribute("role", "radiogroup");
      options.setAttribute("aria-label", "Alternativas da microquestão de fixação");
      localFeedback.className = "feedback";
      localFeedback.setAttribute("aria-live", "polite");
      retry.type = "button";
      retry.className = "secondary-button";
      retry.textContent = "Tentar novamente";
      retry.hidden = true;

      const resetMicroquestion = () => {
        options.querySelectorAll(".answer-button").forEach((button) => {
          button.disabled = false;
          button.classList.remove("is-selected", "is-correct", "is-wrong");
          button.setAttribute("aria-checked", "false");
        });
        localFeedback.textContent = "";
        localFeedback.className = "feedback";
        retry.hidden = true;
      };

      micro.alternativas.forEach((alternative, alternativeIndex) => {
        const option = document.createElement("button");
        const letter = document.createElement("span");
        const copy = document.createElement("span");
        option.type = "button";
        option.className = "answer-button";
        option.setAttribute("role", "radio");
        option.setAttribute("aria-checked", "false");
        letter.className = "answer-letter";
        letter.textContent = String.fromCharCode(65 + alternativeIndex);
        copy.textContent = alternative;
        option.append(letter, copy);
        option.addEventListener("click", () => {
          const correct = alternativeIndex === micro.correta;
          options.querySelectorAll(".answer-button").forEach((button) => {
            button.disabled = true;
            button.setAttribute("aria-checked", "false");
          });
          option.setAttribute("aria-checked", "true");
          option.classList.add(correct ? "is-correct" : "is-wrong");
          localFeedback.classList.add(correct ? "is-correct" : "is-wrong");
          localFeedback.textContent = correct ? micro.feedbackCorreto : micro.feedbackErro;
          retry.hidden = false;
        });
        options.appendChild(option);
      });
      retry.addEventListener("click", resetMicroquestion);
      article.append(prompt, options, localFeedback, retry);
    }
    learnSections.appendChild(article);
  });

  learnPanel.hidden = false;
  learnButton.setAttribute("aria-expanded", "true");
  learnButton.classList.add("is-open");
  learnPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function toggleLearnGuide() {
  if (!learnPanel.hidden) {
    closeLearnGuide();
    return;
  }
  const banco = window.decolaBanco;
  const question = quizQuestions[currentQuestion];
  if (!banco?.carregarGuia || banco.guias.has(question.aprender)) {
    renderLearnGuide();
    return;
  }
  // Busca o Aprender no banco; se a pessoa já mudou de questão, não abre.
  learnButton.setAttribute("aria-busy", "true");
  banco.carregarGuia(question).then(() => {
    learnButton.removeAttribute("aria-busy");
    if (quizQuestions[currentQuestion] === question && learnPanel.hidden) renderLearnGuide();
  });
}

function createGeometryQuestionDiagram(spec) {
  const open = (label) => `<svg viewBox="0 0 480 240" role="img" aria-label="${label}"><rect x="4" y="4" width="472" height="232" rx="20" fill="#fff"/>`;
  const close = "</svg>";
  const label = (x, y, value, anchor = "middle") => `<text x="${x}" y="${y}" text-anchor="${anchor}">${value}</text>`;

  if (spec.tipo === "triangulo-angulos-calculo") {
    const shape = spec.forma || [50, 70, 60];
    const leftRadians = shape[0] * Math.PI / 180;
    const rightRadians = shape[2] * Math.PI / 180;
    const heightPerWidth = Math.tan(leftRadians) * Math.tan(rightRadians) / (Math.tan(leftRadians) + Math.tan(rightRadians));
    const width = Math.min(350, 140 / heightPerWidth);
    const triangle = triangleFromBaseAngles((480 - width) / 2, 190, width, shape[0], shape[2]);
    const [left, apex, right] = triangle.points;
    return `${open("Triângulo com ângulos indicados")}
      <path d="${trianglePath(triangle)}" fill="#eee9ff" stroke="#7157d9" stroke-width="5"/>
      <path d="${geometryAngleArc(left, apex, right)} ${geometryAngleArc(apex, left, right)} ${geometryAngleArc(right, apex, left)}" fill="none" stroke="#df7a30" stroke-width="4"/>
      ${(() => {
        const spots = [[left, apex, right], [apex, left, right], [right, apex, left]].map(([vertex, pointA, pointB]) => geometryAngleLabelPoint(vertex, pointA, pointB));
        // Base estreita: os rótulos dos ângulos da base vão para baixo, fora da figura, para não se sobreporem.
        if (Math.abs(spots[2].x - spots[0].x) < 46) {
          return label(geometryRound(left.x - 6), geometryRound(left.y + 22), spec.angulos[0], "end")
            + label(spots[1].x, spots[1].y, spec.angulos[1])
            + label(geometryRound(right.x + 6), geometryRound(right.y + 22), spec.angulos[2], "start");
        }
        return spots.map((spot, index) => label(spot.x, spot.y, spec.angulos[index])).join("");
      })()}${close}`;
  }

  if (spec.tipo === "triangulo-area") return `${open("Triângulo com base e altura indicadas")}
    <path d="M55 190 245 38 425 190Z" fill="#eee9ff" stroke="#7157d9" stroke-width="5"/>
    <path d="M245 38V190" stroke="#2b9b74" stroke-width="5" stroke-dasharray="9 7"/>${geometryRightAngleMarker({ x: 245, y: 190 }, { x: 245, y: 38 }, { x: 425, y: 190 }, 20)}
    ${label(240, 222, spec.base)}${label(256, 132, spec.altura, "start")}${spec.area ? label(100, 64, spec.area, "start") : ""}${close}`;

  if (spec.tipo === "triangulo-altura") return `${open("Altura perpendicular ao lado oposto")}
    <path d="M55 195 235 35 425 195Z" fill="#e7f2ff" stroke="#3278c8" stroke-width="5"/>
    <path d="M235 35V195" stroke="#7157d9" stroke-width="5" stroke-dasharray="9 7"/>${geometryRightAngleMarker({ x: 235, y: 195 }, { x: 235, y: 35 }, { x: 425, y: 195 }, 20)}
    ${label(235, 25, "A")}${label(43, 215, "B")}${label(437, 215, "C")}${label(262, 181, spec.rotulo || "90°", "start")}${label(250, 112, spec.nome ?? "altura", "start")}${close}`;

  if (spec.tipo === "triangulo-isosceles") {
    const vertexAngle = Number.parseFloat(spec.vertice);
    const readLength = (text) => {
      const value = Number.parseFloat(String(text ?? "").replace(",", "."));
      return Number.isFinite(value) && !String(text).includes("°") ? value : null;
    };
    const perimeterMatch = `${spec.perimetro || ""} ${spec.base || ""}`.match(/P\s*=\s*([\d.,]+)/);
    const baseLength = readLength(spec.base);
    const legLength = readLength(spec.esquerda)
      ?? (perimeterMatch && baseLength ? (Number.parseFloat(perimeterMatch[1].replace(",", ".")) - baseLength) / 2 : null);
    let baseAngle = 48;
    if (Number.isFinite(vertexAngle)) baseAngle = (180 - vertexAngle) / 2;
    else if (baseLength && legLength && baseLength < 2 * legLength) baseAngle = Math.acos(baseLength / 2 / legLength) * 180 / Math.PI;
    const maxWidth = 350;
    const width = Math.min(maxWidth, 290 / Math.tan(baseAngle * Math.PI / 180));
    const triangle = triangleFromBaseAngles((480 - width) / 2, 190, width, baseAngle, baseAngle);
    const [left, apex, right] = triangle.points;
    const angleInset = Math.min(35, width / 4);
    const triangleCenter = { x: (left.x + apex.x + right.x) / 3, y: (left.y + apex.y + right.y) / 3 };
    const sideLabel = (pointA, pointB) => {
      const middle = { x: (pointA.x + pointB.x) / 2, y: (pointA.y + pointB.y) / 2 };
      const dx = middle.x - triangleCenter.x;
      const dy = middle.y - triangleCenter.y;
      const length = Math.hypot(dx, dy) || 1;
      return { x: geometryRound(middle.x + dx / length * 34), y: geometryRound(middle.y + dy / length * 34 + 5) };
    };
    const leftSideLabel = sideLabel(left, apex);
    const rightSideLabel = sideLabel(apex, right);
    return `${open("Triângulo isósceles com medidas indicadas")}
      <path d="${trianglePath(triangle)}" fill="#e8f8f1" stroke="#2b9b74" stroke-width="5"/>
      ${geometrySideTicks(left, apex, 1)}${geometrySideTicks(apex, right, 1)}
      ${(() => {
        const apexSpot = geometryAngleLabelPoint(apex, left, right, 40);
        const leftSpot = geometryAngleLabelPoint(left, apex, right, 40);
        const rightSpot = geometryAngleLabelPoint(right, apex, left, 40);
        const narrow = Math.abs(rightSpot.x - leftSpot.x) < 46;
        const sides = spec.medidasLados || !spec.vertice;
        const leftText = sides
          ? label(leftSideLabel.x, leftSideLabel.y, spec.esquerda || "")
          : narrow ? label(geometryRound(left.x - 6), geometryRound(left.y + 22), spec.esquerda || "", "end") : label(leftSpot.x, leftSpot.y, spec.esquerda || "");
        const rightText = sides
          ? label(rightSideLabel.x, rightSideLabel.y, spec.direita || "")
          : narrow ? label(geometryRound(right.x + 6), geometryRound(right.y + 22), spec.direita || "", "start") : label(rightSpot.x, rightSpot.y, spec.direita || "");
        return label(apexSpot.x, apexSpot.y, spec.vertice || "") + leftText + rightText;
      })()}${spec.base ? label(240, 220, spec.base) : ""}${spec.perimetro ? label(25, 25, spec.perimetro, "start") : ""}${close}`;
  }

  if (spec.tipo === "triangulo-lados-calculo") {
    const lengths = spec.lados.map((text) => {
      const value = Number.parseFloat(String(text).replace(",", "."));
      return Number.isFinite(value) ? value : null;
    });
    const known = lengths.filter((value) => value !== null);
    let [leftSide, rightSide, baseSide] = lengths;
    if (known.length === 2) {
      // Lado desconhecido desenhado dentro do intervalo |p − q| < x < p + q.
      const representative = Math.max(...known);
      if (leftSide === null) leftSide = representative;
      else if (rightSide === null) rightSide = representative;
      else baseSide = representative;
    }
    let points = [{ x: 65, y: 190 }, { x: 230, y: 35 }, { x: 420, y: 190 }];
    const sides = [leftSide, rightSide, baseSide];
    if (sides.every((value) => value > 0) && leftSide + rightSide > baseSide && leftSide + baseSide > rightSide && rightSide + baseSide > leftSide) {
      const apexX = (leftSide ** 2 - rightSide ** 2 + baseSide ** 2) / (2 * baseSide);
      const apexY = Math.sqrt(Math.max(leftSide ** 2 - apexX ** 2, 0));
      const minX = Math.min(0, apexX);
      const maxX = Math.max(baseSide, apexX);
      const scale = Math.min(360 / (maxX - minX), 150 / apexY);
      const offsetX = 240 - ((minX + maxX) / 2) * scale;
      points = [
        { x: offsetX, y: 190 },
        { x: offsetX + apexX * scale, y: 190 - apexY * scale },
        { x: offsetX + baseSide * scale, y: 190 },
      ];
    }
    const [left, apex, right] = points;
    const centroid = { x: (left.x + apex.x + right.x) / 3, y: (left.y + apex.y + right.y) / 3 };
    const outside = (pointA, pointB) => {
      const middle = { x: (pointA.x + pointB.x) / 2, y: (pointA.y + pointB.y) / 2 };
      const dx = middle.x - centroid.x;
      const dy = middle.y - centroid.y;
      const length = Math.hypot(dx, dy) || 1;
      return { x: geometryRound(middle.x + dx / length * 32), y: geometryRound(middle.y + dy / length * 32 + 5) };
    };
    const leftLabel = outside(left, apex);
    const rightLabel = outside(apex, right);
    return `${open("Triângulo com medidas dos lados")}
    <path d="M${geometryPoint(left)} L${geometryPoint(apex)} L${geometryPoint(right)} Z" fill="#fff5d7" stroke="#d49a18" stroke-width="5"/>
    ${label(leftLabel.x, leftLabel.y, spec.lados[0])}${label(rightLabel.x, rightLabel.y, spec.lados[1])}${label(geometryRound((left.x + right.x) / 2), 218, spec.lados[2])}${close}`;
  }

  if (spec.tipo === "segmentos-degenerados") return `${open("Três segmentos alinhados que não formam um triângulo")}
    <path d="M55 118H235" stroke="#7157d9" stroke-width="8" stroke-linecap="round"/>
    <path d="M235 118H425" stroke="#2b9b74" stroke-width="8" stroke-linecap="round"/>
    <path d="M55 181H425" stroke="#d49a18" stroke-width="8" stroke-linecap="round"/>
    ${label(145, 101, spec.partes[0])}${label(330, 101, spec.partes[1])}${label(240, 211, spec.total)}${close}`;

  if (spec.tipo === "triangulo-externo") {
    const leftAngle = Number.parseFloat(spec.internos[0]);
    const apexAngle = Number.parseFloat(spec.internos[1]);
    const rightAngle = 180 - leftAngle - apexAngle;
    const leftTangent = Math.tan(leftAngle * Math.PI / 180);
    const rightTangent = Math.tan(rightAngle * Math.PI / 180);
    const heightPerWidth = leftTangent * rightTangent / (leftTangent + rightTangent);
    const width = Math.min(315, 135 / heightPerWidth);
    const triangle = triangleFromBaseAngles(45, 185, width, leftAngle, rightAngle);
    const [left, apex, right] = triangle.points;
    const extension = { x: 462, y: right.y };
    return `${open("Triângulo exato com ângulo externo")}
      <path d="${trianglePath(triangle)}" fill="#eee9ff" stroke="#7157d9" stroke-width="5"/><path d="M${geometryPoint(right)} L${geometryPoint(extension)}" stroke="#7157d9" stroke-width="5"/>
      <path d="${geometryAngleArc(left, apex, right)} ${geometryAngleArc(apex, left, right)} ${geometryAngleArc(right, apex, extension, 38)}" fill="none" stroke="#df7a30" stroke-width="4"/>
      ${[[left, apex, right, spec.internos[0]], [apex, left, right, spec.internos[1]], [right, apex, left, `${rightAngle}°`]].map(([vertex, pointA, pointB, text]) => {
        const point = geometryAngleLabelPoint(vertex, pointA, pointB);
        return label(point.x, point.y, text);
      }).join("")}${label(geometryAngleLabelPoint(right, apex, extension, 46).x, geometryAngleLabelPoint(right, apex, extension, 46).y, spec.externo)}${close}`;
  }

  if (spec.tipo === "triangulo-tres-externos") {
    // Percurso esquerda → direita → topo → esquerda: cada lado é prolongado no mesmo sentido,
    // formando um ângulo externo por vértice (a soma dos três é 360°).
    const internos = spec.medidas.map((externo) => 180 - externo);
    const leftAngle = internos[0];
    const rightAngle = internos[1];
    const leftTangent = Math.tan(leftAngle * Math.PI / 180);
    const rightTangent = Math.tan(rightAngle * Math.PI / 180);
    const ratio = leftTangent * rightTangent / (leftTangent + rightTangent);
    const width = Math.min(280, 112 / ratio);
    const triangle = triangleFromBaseAngles((480 - width) / 2 - 10, 168, width, leftAngle, rightAngle);
    const [left, apex, right] = triangle.points;
    const extend = (from, to, length) => {
      const size = Math.hypot(to.x - from.x, to.y - from.y) || 1;
      return { x: to.x + (to.x - from.x) / size * length, y: to.y + (to.y - from.y) / size * length };
    };
    const rightExtension = extend(left, right, 80);
    const apexExtension = extend(right, apex, 52);
    const leftExtension = extend(apex, left, 52);
    const spots = [
      geometryAngleLabelPoint(left, leftExtension, right, 46),
      geometryAngleLabelPoint(right, rightExtension, apex, 46),
      geometryAngleLabelPoint(apex, apexExtension, left, 46),
    ];
    return `${open("Triângulo com um ângulo externo em cada vértice, todos no mesmo sentido")}
      <path d="${trianglePath(triangle)}" fill="#eee9ff" stroke="#7157d9" stroke-width="5"/>
      <path d="M${geometryPoint(right)}L${geometryPoint(rightExtension)}M${geometryPoint(apex)}L${geometryPoint(apexExtension)}M${geometryPoint(left)}L${geometryPoint(leftExtension)}" fill="none" stroke="#7157d9" stroke-width="5" stroke-linecap="round" stroke-dasharray="10 7"/>
      <path d="${geometryAngleArc(left, leftExtension, right, 30)} ${geometryAngleArc(right, rightExtension, apex, 30)} ${geometryAngleArc(apex, apexExtension, left, 30)}" fill="none" stroke="#df7a30" stroke-width="4"/>
      ${spots.map((spot, index) => {
        const vertex = [left, right, apex][index];
        const dx = spot.x - vertex.x;
        if (dx < -8) return label(geometryRound(spot.x + 14), spot.y, spec.externos[index], "end");
        if (dx > 8) return label(geometryRound(spot.x - 14), spot.y, spec.externos[index], "start");
        return label(spot.x, spot.y, spec.externos[index]);
      }).join("")}${close}`;
  }

  if (spec.tipo === "angulo-interno-externo") {
    const interior = Number.parseFloat(spec.interno);
    const angle = Number.isFinite(interior) ? interior : (Number(spec.forma) || 68);
    const vertex = { x: 220, y: 190 };
    const radians = angle * Math.PI / 180;
    const tip = { x: vertex.x + 160 * Math.cos(radians), y: vertex.y - 160 * Math.sin(radians) };
    const right = { x: 445, y: 190 };
    const left = { x: 35, y: 190 };
    const interiorLabel = geometryAngleLabelPoint(vertex, right, tip, 58);
    const exteriorLabel = geometryAngleLabelPoint(vertex, tip, left, 58);
    return `${open("Ângulos interno e externo adjacentes e suplementares")}
    <path d="M35 190H445M${geometryPoint(vertex)} L${geometryPoint(tip)}" fill="none" stroke="#7157d9" stroke-width="6" stroke-linecap="round"/>
    <path d="${geometryAngleArc(vertex, right, tip, 40)} ${geometryAngleArc(vertex, tip, left, 34)}" fill="none" stroke="#df7a30" stroke-width="4"/>
    ${label(exteriorLabel.x, exteriorLabel.y, spec.externo)}${label(interiorLabel.x, interiorLabel.y, spec.interno)}${label(220, 218, "vértice comum")}${close}`;
  }

  if (spec.tipo === "triangulos-congruentes") return `${open("Dois triângulos congruentes com correspondência de vértices e lados")}
    <path d="M35 190 120 45 205 190Z M275 190 360 45 445 190Z" fill="#e7f2ff" stroke="#3278c8" stroke-width="5"/>
    ${label(25, 211, spec.primeiro[0])}${label(120, 35, spec.primeiro[1])}${label(215, 211, spec.primeiro[2])}
    ${label(265, 211, spec.segundo[0])}${label(360, 35, spec.segundo[1])}${label(455, 211, spec.segundo[2])}
    ${spec.lados[0].startsWith("AB") ? label(70, 158, spec.lados[0], "start") : label(170, 158, spec.lados[0], "end")}${spec.lados[1].startsWith("DE") ? label(310, 158, spec.lados[1], "start") : label(410, 158, spec.lados[1], "end")}
    <path d="${spec.lados[0].startsWith("AB") ? "M72 112l12-7M312 112l12-7" : "M152 112l12 7M392 112l12 7"}" stroke="#df7a30" stroke-width="5" stroke-linecap="round"/>${close}`;

  if (spec.tipo === "triangulos-retangulos-congruentes") return `${open("Dois triângulos retângulos congruentes com catetos correspondentes")}
    <path d="M35 195H205V45ZM275 195H445V45Z" fill="#e8f8f1" stroke="#2b9b74" stroke-width="5"/>
    ${geometryRightAngleMarker({ x: 205, y: 195 }, { x: 205, y: 45 }, { x: 35, y: 195 }, 24)}${geometryRightAngleMarker({ x: 445, y: 195 }, { x: 445, y: 45 }, { x: 275, y: 195 }, 24)}
    ${label(120, 220, spec.catetos[0])}${label(360, 220, spec.catetos[1])}
    <path d="M115 187v16M355 187v16" stroke="#df7a30" stroke-width="5" stroke-linecap="round"/>${close}`;

  if (spec.tipo === "incentro-distancias") return `${open("Incentro com distâncias perpendiculares e iguais aos lados")}
    <path d="M55 200 240 30 425 200Z" fill="#fff5d7" stroke="#d49a18" stroke-width="5"/>
    <circle cx="240" cy="139" r="8" fill="#7157d9"/><text x="252" y="134">I</text>
    <path d="M240 139V200M240 139 294.3 79.9M240 139 185.7 79.9" fill="none" stroke="#3278c8" stroke-width="4"/>
    ${geometryRightAngleMarker({ x: 240, y: 200 }, { x: 240, y: 139 }, { x: 425, y: 200 }, 17, "#df7a30", 3)}
    ${geometryRightAngleMarker({ x: 294.3, y: 79.9 }, { x: 240, y: 139 }, { x: 425, y: 200 }, 13, "#df7a30", 3)}
    ${geometryRightAngleMarker({ x: 185.7, y: 79.9 }, { x: 240, y: 139 }, { x: 55, y: 200 }, 13, "#df7a30", 3)}
    ${label(272, 174, spec.distancias[0], "start")}${label(270, 135, spec.distancias[1], "start")}${close}`;

  if (spec.tipo === "circuncentro-raios") return `${open("Circuncentro equidistante dos três vértices")}
    <circle cx="240" cy="125" r="100" fill="#f7f4ff" stroke="#7157d9" stroke-width="4"/>
    <path d="M240 25 145 157 335 157Z" fill="#e7f2ff" stroke="#3278c8" stroke-width="5"/>
    <circle cx="240" cy="125" r="7" fill="#df7a30"/><text x="251" y="121">O</text>
    <path d="M240 125 240 25M240 125 145 157M240 125 335 157" stroke="#df7a30" stroke-width="4"/>
    ${label(20, 34, spec.raios[0], "start")}${label(20, 60, spec.raios[1], "start")}${label(240, 18, "A")}${label(132, 170, "B")}${label(348, 170, "C")}${close}`;

  if (spec.tipo === "equilatero-circunferencias") return `${open("Triângulo equilátero com circunferências inscrita e circunscrita")}
    <circle cx="240" cy="125" r="104" fill="#f7f4ff" stroke="#7157d9" stroke-width="4"/>
    <path d="M240 21 150 177 330 177Z" fill="#fff5d7" fill-opacity=".7" stroke="#d49a18" stroke-width="5"/>
    <circle cx="240" cy="125" r="52" fill="none" stroke="#2b9b74" stroke-width="4"/>
    <path d="M240 125V21M240 125V177" stroke="#3278c8" stroke-width="4"/>
    ${label(271, 72, spec.raioExterno, "start")}${label(251, 160, spec.raioInterno, "start")}${close}`;

  if (spec.tipo === "mediana") return `${open("Mediana dividindo o lado oposto ao meio")}
    <path d="M55 190 235 35 425 190Z" fill="#eee9ff" stroke="#7157d9" stroke-width="5"/><path d="M235 35 240 190" stroke="#3278c8" stroke-width="5"/>
    <circle cx="240" cy="190" r="7" fill="#df7a30"/><path d="M145 180v20M335 180v20" stroke="#df7a30" stroke-width="4"/>
    ${label(145, 212, spec.partes[0])}${label(335, 212, spec.partes[1])}${spec.total ? label(240, 232, `lado inteiro = ${spec.total}`) : ""}${close}`;

  if (spec.tipo === "bissetriz") {
    const total = Number.parseFloat(spec.total);
    const angle = Number.isFinite(total) && total > 0 && total < 180 ? total : 100;
    const half = angle * Math.PI / 360;
    let height = 150;
    let halfWidth = height * Math.tan(half);
    if (halfWidth > 185) {
      halfWidth = 185;
      height = halfWidth / Math.tan(half);
    }
    const apex = { x: 240, y: 190 - height };
    const left = { x: 240 - halfWidth, y: 190 };
    const right = { x: 240 + halfWidth, y: 190 };
    const foot = { x: 240, y: 190 };
    const radius = Math.min(110, Math.max(58, 26 / Math.sin(half / 2)));
    const labelAt = (direction) => ({ x: geometryRound(apex.x + Math.sin(direction) * radius), y: geometryRound(apex.y + Math.cos(direction) * radius + 5) });
    const leftLabel = labelAt(-half / 2);
    const rightLabel = labelAt(half / 2);
    return `${open("Bissetriz dividindo um ângulo em duas partes iguais")}
    <path d="M${geometryPoint(left)} L${geometryPoint(apex)} L${geometryPoint(right)} Z" fill="#e7f2ff" stroke="#3278c8" stroke-width="5"/><path d="M${geometryPoint(apex)} L${geometryPoint(foot)}" stroke="#7157d9" stroke-width="5"/>
    <path d="${geometryAngleArc(apex, left, foot, 34)} ${geometryAngleArc(apex, foot, right, 34)}" fill="none" stroke="#df7a30" stroke-width="4"/>
    ${label(leftLabel.x, leftLabel.y, spec.partes[0])}${label(rightLabel.x, rightLabel.y, spec.partes[1])}${spec.total ? label(240, geometryRound(Math.max(apex.y - 10, 20)), spec.total) : ""}${close}`;
  }

  if (spec.tipo === "baricentro") return `${open("Mediana dividida pelo baricentro na razão dois para um")}
    <path d="M70 190 240 30 410 190Z" fill="#f7f4ff" stroke="#7157d9" stroke-width="5"/><path d="M240 30V190" stroke="#3278c8" stroke-width="5"/>
    <circle cx="240" cy="136.667" r="9" fill="#df7a30"/>
    ${label(250, 114, spec.vg, "start")}${label(250, 172, spec.gm, "start")}${spec.total ? label(70, 25, `mediana = ${spec.total}`, "start") : ""}${label(240, 220, "M · ponto médio")}${close}`;

  if (spec.tipo === "mediatriz") return `${open("Ponto sobre a mediatriz de um segmento")}
    <path d="M70 180h340" stroke="#7157d9" stroke-width="6"/><path d="M240 30v190" stroke="#2b9b74" stroke-width="5" stroke-dasharray="8 6"/>${geometryRightAngleMarker({ x: 240, y: 180 }, { x: 240, y: 30 }, { x: 410, y: 180 }, 20)}
    <path d="M240 45 70 180M240 45 410 180" stroke="#3278c8" stroke-width="4"/><circle cx="240" cy="45" r="7" fill="#df7a30"/>
    ${label(120, 92, spec.distancias[0])}${label(360, 92, spec.distancias[1])}${label(62, 205, spec.extremos?.[0] || "A")}${label(418, 205, spec.extremos?.[1] || "B")}${spec.partes ? `<path d="M155 172v16M325 172v16" stroke="#df7a30" stroke-width="4" stroke-linecap="round"/>${label(155, 205, spec.partes[0])}${label(325, 205, spec.partes[1])}` : ""}${close}`;

  if (spec.tipo === "retangulo") return `${open("Retângulo com medidas indicadas")}
    <path d="M85 45h310v145H85Z" fill="#e8f8f1" stroke="#2b9b74" stroke-width="5"/>${geometryRightAngleMarker({ x: 85, y: 190 }, { x: 85, y: 45 }, { x: 395, y: 190 }, 20)}${geometryRightAngleMarker({ x: 395, y: 190 }, { x: 395, y: 45 }, { x: 85, y: 190 }, 20)}
    ${label(240, 220, spec.base)}${label(97, 100, spec.altura, "start")}${spec.interno ? label(240, 125, spec.interno) : ""}${close}`;

  if (spec.tipo === "equilatero-eixo") {
    const side = 200;
    const height = side * Math.sqrt(3) / 2;
    const left = { x: 240 - side / 2, y: 200 };
    const right = { x: 240 + side / 2, y: 200 };
    const apex = { x: 240, y: 200 - height };
    const foot = { x: 240, y: 200 };
    return `${open("Triângulo equilátero com eixo de simetria")}
    <path d="M${geometryPoint(left)} L${geometryPoint(apex)} L${geometryPoint(right)} Z" fill="#e7f2ff" stroke="#3278c8" stroke-width="5"/>
    <path d="M${geometryPoint(apex)} L${geometryPoint(foot)}" stroke="#7157d9" stroke-width="5" stroke-dasharray="9 6"/>${geometryRightAngleMarker(foot, apex, right, 16)}
    ${geometrySideTicks(left, apex, 1)}${geometrySideTicks(apex, right, 1)}${geometrySideTicks(left, foot, 2)}${geometrySideTicks(foot, right, 2)}
    ${label(190, 222, spec.partes?.[0] || "")}${label(290, 222, spec.partes?.[1] || "")}${spec.lado ? label(geometryRound((left.x + apex.x) / 2 - 34), geometryRound((left.y + apex.y) / 2), spec.lado) : ""}${close}`;
  }

  if (spec.tipo === "retangulo-ortocentro") return `${open("Triângulo retângulo cujos catetos são alturas e se encontram no vértice reto")}
    <path d="M110 195H390L110 40Z" fill="#e8f8f1" stroke="#2b9b74" stroke-width="5"/>
    <path d="M110 195V40M110 195H390" stroke="#7157d9" stroke-width="6"/>${geometryRightAngleMarker({ x: 110, y: 195 }, { x: 110, y: 40 }, { x: 390, y: 195 }, 20)}
    <circle cx="110" cy="195" r="8" fill="#df7a30"/>
    ${label(92, 120, "altura", "end")}${label(250, 222, "altura")}${label(104, 218, "ortocentro", "end")}${close}`;

  if (spec.tipo === "construcao-mediatriz") {
    const a = { x: 130, y: 150 };
    const b = { x: 350, y: 150 };
    const radius = spec.raio || 150;
    const half = (b.x - a.x) / 2;
    const rise = Math.sqrt(Math.max(radius * radius - half * half, 0));
    const top = { x: 240, y: geometryRound(150 - rise) };
    const bottom = { x: 240, y: geometryRound(150 + rise) };
    const arc = (center, from, to) => {
      const point = (deg) => ({ x: center.x + radius * Math.cos(deg * Math.PI / 180), y: center.y - radius * Math.sin(deg * Math.PI / 180) });
      return `M${geometryPoint(point(from))} A${radius} ${radius} 0 0 0 ${geometryPoint(point(to))}`;
    };
    const angleA = Math.atan2(rise, half) * 180 / Math.PI;
    return `${open("Construção da mediatriz com dois arcos de mesma abertura")}
    <path d="M${geometryPoint(a)} L${geometryPoint(b)}" stroke="#7157d9" stroke-width="6" stroke-linecap="round"/>
    <path d="${arc(a, angleA + 12, angleA - 12)} ${arc(a, -angleA + 12, -angleA - 12)} ${arc(b, 180 - angleA - 12, 180 - angleA + 12)} ${arc(b, 180 + angleA - 12, 180 + angleA + 12)}" fill="none" stroke="#3278c8" stroke-width="4" stroke-dasharray="7 5"/>
    <path d="M240 ${Math.max(top.y - 12, 12)}V${Math.min(bottom.y + 12, 228)}" stroke="#2b9b74" stroke-width="5" stroke-dasharray="9 6"/>${geometryRightAngleMarker({ x: 240, y: 150 }, top, b, 14)}
    <circle cx="240" cy="${top.y}" r="6" fill="#df7a30"/><circle cx="240" cy="${bottom.y}" r="6" fill="#df7a30"/>
    ${label(118, 175, "A")}${label(362, 175, "B")}${label(185, 145, spec.segmento || "")}${label(258, 58, spec.abertura || "", "start")}${close}`;
  }

  if (spec.tipo === "pentagono-casa") {
    // Quadrado de lado 90 com triângulo equilátero em cima: cinco lados iguais, ângulos 90°, 90°, 150°, 150° e 60°.
    const side = 100;
    const bottomLeft = { x: 240 - side / 2, y: 210 };
    const bottomRight = { x: 240 + side / 2, y: 210 };
    const topLeft = { x: bottomLeft.x, y: bottomLeft.y - side };
    const topRight = { x: bottomRight.x, y: bottomRight.y - side };
    const apex = { x: 240, y: topLeft.y - side * Math.sqrt(3) / 2 };
    const points = [bottomLeft, topLeft, apex, topRight, bottomRight];
    const ticks = points.map((point, index) => geometrySideTicks(point, points[(index + 1) % points.length], 1)).join("");
    const angleLabels = points.map((vertex, index) => {
      const spot = geometryAngleLabelPoint(vertex, points[(index + 4) % 5], points[(index + 1) % 5], 24);
      return label(spot.x, spot.y, ["90°", "150°", "60°", "150°", "90°"][index]);
    }).join("");
    return `${open("Pentágono com cinco lados iguais e ângulos diferentes")}
    <path d="${polygonPath(points)}" fill="#eee9ff" stroke="#7157d9" stroke-width="5"/>${ticks}${angleLabels}
    ${label(320, 120, "lados iguais", "start")}${label(320, 146, "ângulos diferentes", "start")}${close}`;
  }

  if (spec.tipo === "comprimento") return `${open("Segmento com uma única dimensão")}
    <path d="M80 130H400" stroke="#2b9b74" stroke-width="7" stroke-linecap="round"/><path d="M80 112v36M400 112v36" stroke="#df7a30" stroke-width="5" stroke-linecap="round"/>
    ${label(240, 112, spec.valor)}${spec.detalhe ? label(240, 172, spec.detalhe) : ""}${close}`;

  if (spec.tipo === "quadrado") return `${open("Quadrado com quatro lados iguais e medida indicada")}
    <path d="M145 25h190v190H145Z" fill="#eee9ff" stroke="#7157d9" stroke-width="5"/>${geometryRightAngleMarker({ x: 145, y: 215 }, { x: 145, y: 25 }, { x: 335, y: 215 }, 20)}
    ${label(240, 235, spec.lado)}${label(136, 125, spec.lado, "end")}${spec.interno ? label(240, 125, spec.interno) : ""}${close}`;

  if (spec.tipo === "trapezio-calculo") return `${open("Trapézio com bases e altura indicadas")}
    <path d="M55 190 135 45h210l80 145Z" fill="#fff5d7" stroke="#d49a18" stroke-width="5"/><path d="M135 45v145" stroke="#2b9b74" stroke-width="5" stroke-dasharray="8 6"/>${geometryRightAngleMarker({ x: 135, y: 190 }, { x: 135, y: 45 }, { x: 425, y: 190 }, 20)}
    ${label(240, 35, spec.baseMenor)}${label(240, 220, spec.baseMaior)}${label(164, 120, spec.altura, "start")}${spec.area ? label(275, 125, spec.area) : ""}${close}`;

  if (spec.tipo === "losango-calculo") return `${open("Losango com diagonais indicadas")}
    <path d="M240 25 425 120 240 215 55 120Z" fill="#eee9ff" stroke="#7157d9" stroke-width="5"/><path d="M55 120h370M240 25v190" stroke="#2b9b74" stroke-width="5" stroke-dasharray="8 6"/>${geometryRightAngleMarker({ x: 240, y: 120 }, { x: 425, y: 120 }, { x: 240, y: 215 }, 18)}
    ${label(335, 109, spec.diagonalMaior)}${label(250, 160, spec.diagonalMenor, "start")}${close}`;

  if (spec.tipo === "quadrilatero-angulos-calculo") {
    const specifiedShape = Number(spec.forma);
    const angle = Number.isFinite(specifiedShape) ? specifiedShape : Number.parseFloat(spec.angulos[0]);
    const side = 140;
    const offsetX = side * Math.cos(angle * Math.PI / 180);
    const offsetY = side * Math.sin(angle * Math.PI / 180);
    const leftTopX = 70 + offsetX;
    const topY = 190 - offsetY;
    const rightTopX = 410 + offsetX;
    return `${open("Paralelogramo exato com ângulos opostos iguais e consecutivos suplementares")}
      <path d="M70 190 ${geometryPoint({ x: leftTopX, y: topY })} ${geometryPoint({ x: rightTopX, y: topY })} 410 190Z" fill="#e7f2ff" stroke="#3278c8" stroke-width="5"/>
      ${(() => {
        // Rótulo junto ao seu canto: alinhado ao lado inclinado, logo acima da base ou abaixo do topo.
        const sideX = (bottomX, topX, y) => topX + (bottomX - topX) * ((y - topY) / (190 - topY));
        const bottomY = 176;
        const upperY = geometryRound(topY + 26);
        return label(geometryRound(Math.max(70, sideX(70, leftTopX, bottomY - 6)) + 14), bottomY, spec.angulos[0], "start")
          + label(geometryRound(Math.max(leftTopX, sideX(70, leftTopX, upperY - 6)) + 14), upperY, spec.angulos[1], "start")
          + label(geometryRound(Math.min(rightTopX, sideX(410, rightTopX, upperY - 6)) - 14), upperY, spec.angulos[2], "end")
          + label(geometryRound(Math.min(410, sideX(410, rightTopX, bottomY - 6)) - 14), bottomY, spec.angulos[3], "end");
      })()}${close}`;
  }

  if (spec.tipo === "quadrilatero-quatro-angulos") {
    // Vértices: 0 inferior esquerdo, 1 superior esquerdo, 2 superior direito, 3 inferior direito.
    const parsed = spec.angulos.map((text) => Number.parseFloat(text));
    const requested = Array.isArray(spec.forma) ? spec.forma : parsed;
    const isValid = requested.length === 4
      && requested.every((value) => value > 0 && value < 180)
      && Math.abs(requested.reduce((sum, value) => sum + value, 0) - 360) < 0.5;
    const [a0, a1, , a3] = isValid ? requested : [80, 90, 100, 90];
    const rad = (degrees) => degrees * Math.PI / 180;
    const topDirection = rad(a0 - (180 - a1));
    const rightDirection = rad(180 - a3);
    let best = null;
    for (let leftSide = 2; leftSide <= 14; leftSide += 0.25) {
      const p1 = { x: leftSide * Math.cos(rad(a0)), y: leftSide * Math.sin(rad(a0)) };
      const rx = 10 - p1.x;
      const ry = -p1.y;
      const det = Math.sin(topDirection - rightDirection);
      if (Math.abs(det) < 1e-9) continue;
      const topSide = (-rx * Math.sin(rightDirection) + ry * Math.cos(rightDirection)) / det;
      const p2 = { x: p1.x + topSide * Math.cos(topDirection), y: p1.y + topSide * Math.sin(topDirection) };
      const rightSide = Math.hypot(p2.x - 10, p2.y);
      const rightOk = (p2.x - 10) * Math.cos(rightDirection) + p2.y * Math.sin(rightDirection) > 0;
      if (topSide <= 0.5 || rightSide <= 0.5 || !rightOk) continue;
      const lengths = [10, leftSide, topSide, rightSide];
      const score = Math.min(...lengths) / Math.max(...lengths);
      if (!best || score > best.score) best = { score, points: [{ x: 0, y: 0 }, p1, p2, { x: 10, y: 0 }] };
    }
    const raw = best ? best.points : [{ x: 0, y: 0 }, { x: 1, y: 6 }, { x: 10, y: 5 }, { x: 10, y: 0 }];
    const xs = raw.map((point) => point.x);
    const ys = raw.map((point) => point.y);
    const scale = Math.min(360 / (Math.max(...xs) - Math.min(...xs)), 160 / (Math.max(...ys) - Math.min(...ys)));
    const centerX = (Math.max(...xs) + Math.min(...xs)) / 2;
    const centerY = (Math.max(...ys) + Math.min(...ys)) / 2;
    const points = raw.map((point) => ({ x: 240 + (point.x - centerX) * scale, y: 120 - (point.y - centerY) * scale }));
    const arcs = points.map((vertex, index) => geometryAngleArc(vertex, points[(index + 3) % 4], points[(index + 1) % 4], 24)).join(" ");
    const labels = points.map((vertex, index) => {
      const unit = (point) => {
        const length = Math.hypot(point.x - vertex.x, point.y - vertex.y) || 1;
        return { x: (point.x - vertex.x) / length, y: (point.y - vertex.y) / length };
      };
      const first = unit(points[(index + 3) % 4]);
      const second = unit(points[(index + 1) % 4]);
      const bisector = { x: first.x + second.x, y: first.y + second.y };
      const length = Math.hypot(bisector.x, bisector.y) || 1;
      return label(geometryRound(vertex.x + bisector.x / length * 48), geometryRound(vertex.y + bisector.y / length * 48 + 5), spec.angulos[index]);
    }).join("");
    return `${open("Quadrilátero convexo com seus quatro ângulos internos indicados")}
    <path d="${polygonPath(points)}" fill="#e7f2ff" stroke="#3278c8" stroke-width="5"/>
    <path d="${arcs}" fill="none" stroke="#df7a30" stroke-width="4"/>
    ${labels}${close}`;
  }

  if (spec.tipo === "paralelogramo-simples") return `${open("Paralelogramo ABCD com lados opostos paralelos")}
    <path d="M95 185 155 55H385L325 185Z" fill="#e7f2ff" stroke="#3278c8" stroke-width="5"/>
    ${label(82, 208, "A")}${label(338, 208, "B")}${label(398, 50, "C")}${label(142, 50, "D")}${close}`;

  if (spec.tipo === "paralelogramo-lados-calculo") return `${open("Paralelogramo com os lados opostos destacados e suas medidas")}
    <path d="M70 190 135 50H410L345 190Z" fill="#e7f2ff" stroke="#3278c8" stroke-width="5"/>
    <path d="M266 42v16M202 182v16" stroke="#df7a30" stroke-width="5" stroke-linecap="round"/>
    ${label(272, 35, spec.lados[0])}${label(207, 222, spec.lados[1])}
    ${label(122, 43, "A")}${label(423, 48, "B")}${label(357, 211, "C")}${label(56, 211, "D")}${label(240, 128, "AB = DC")}${close}`;

  if (spec.tipo === "paralelogramo-diagonais-calculo") return `${open("Paralelogramo com uma diagonal dividida em duas partes congruentes")}
    <path d="M70 190 135 50H410L345 190Z" fill="#f7f4ff" stroke="#7157d9" stroke-width="5"/>
    <path d="M70 190 410 50M135 50 345 190" stroke="#3278c8" stroke-width="5"/>
    <circle cx="240" cy="120" r="8" fill="#df7a30"/>
    <path d="M211 122l8 15M261 103l8 15" stroke="#df7a30" stroke-width="4" stroke-linecap="round"/>
    ${label(145, 112, spec.segmentos[0])}${label(335, 145, spec.segmentos[1])}${label(240, 146, "M")}${close}`;

  if (spec.tipo === "retangulo-diagonais") return `${open("Retângulo cujas diagonais se cortam ao meio")}
    <path d="M70 45H410V195H70Z" fill="#e8f8f1" stroke="#2b9b74" stroke-width="5"/>
    <path d="M70 45 410 195M410 45 70 195" stroke="#3278c8" stroke-width="5"/>
    <circle cx="240" cy="120" r="8" fill="#df7a30"/>
    <path d="M151 73l-6 14M329 153l-6 14" stroke="#df7a30" stroke-width="4"/>
    ${label(240, 33, `diagonal = ${spec.diagonal}`)}${label(156, 111, spec.metades[0])}${label(324, 151, spec.metades[1])}${close}`;

  if (spec.tipo === "quadrado-diagonal") return `${open("Diagonal do quadrado bissetando um ângulo reto")}
    <path d="M130 25H350V215H130Z" fill="#eee9ff" stroke="#7157d9" stroke-width="5"/>
    <path d="M130 215 350 25" stroke="#3278c8" stroke-width="5"/>
    ${geometryRightAngleMarker({ x: 130, y: 215 }, { x: 130, y: 25 }, { x: 350, y: 215 }, 25)}<path d="M130 180A35 35 0 0 1 155 190M155 190A35 35 0 0 1 165 215" fill="none" stroke="#df7a30" stroke-width="4"/>
    ${label(154, 174, spec.partes[0])}${label(177, 205, spec.partes[1])}${label(112, 228, spec.total)}${close}`;

  if (spec.tipo === "trapezio-angulos") {
    const bottomAngle = Number(spec.forma) || 72;
    const bottomLeft = { x: 45, y: 200 };
    const height = 145;
    const inset = height / Math.tan(bottomAngle * Math.PI / 180);
    const topLeft = { x: bottomLeft.x + inset, y: 55 };
    const topRight = { x: 435 - inset, y: 55 };
    const bottomRight = { x: 435, y: 200 };
    return `${open("Trapézio com bases paralelas e ângulos suplementares no mesmo lado")}
      <path d="M${geometryPoint(bottomLeft)} ${geometryPoint(topLeft)} ${geometryPoint(topRight)} ${geometryPoint(bottomRight)}Z" fill="#fff5d7" stroke="#d49a18" stroke-width="5"/>
      <path d="${geometryAngleArc(bottomLeft, topLeft, bottomRight, 31)} ${geometryAngleArc(topLeft, bottomLeft, topRight, 31)}" fill="none" stroke="#3278c8" stroke-width="4"/>
      ${spec.isosceles ? `${geometrySideTicks(bottomLeft, topLeft, 1)}${geometrySideTicks(topRight, bottomRight, 1)}` : ""}
      ${label(geometryAngleLabelPoint(bottomLeft, topLeft, bottomRight, 58).x, geometryAngleLabelPoint(bottomLeft, topLeft, bottomRight, 58).y, spec.angulos[0])}${label(geometryAngleLabelPoint(topLeft, bottomLeft, topRight, 58).x, geometryAngleLabelPoint(topLeft, bottomLeft, topRight, 58).y, spec.angulos[1])}${label(240, 38, "bases paralelas")}${close}`;
  }

  if (spec.tipo === "paralelogramo") return `${open("Paralelogramo com base e altura indicadas")}
    <path d="M55 190 125 45h280l-70 145Z" fill="#e8f8f1" stroke="#2b9b74" stroke-width="5"/><path d="M125 45v145" stroke="#7157d9" stroke-width="5" stroke-dasharray="8 6"/>${geometryRightAngleMarker({ x: 125, y: 190 }, { x: 125, y: 45 }, { x: 335, y: 190 }, 20)}
    ${label(235, 220, spec.base)}${label(151, 120, spec.altura, "start")}${close}`;

  if (spec.tipo === "hexagono-inscrito") {
    const center = { x: 220, y: 120 };
    const points = regularPolygonPoints(center.x, center.y, 76, 6, 0);
    const radiusVertex = points[0];
    const sideVertex = points[1];
    const radiusLabel = spec.raio === "r" ? "r" : `r = ${spec.raio || "r"}`;
    const sideLabel = spec.lado === "?" ? "lado = ?" : spec.lado || "lado";
    const angleLabel = geometryAngleLabelPoint(center, radiusVertex, sideVertex, 36);
    return `${open("Hexágono regular inscrito com centro, raio e lado consecutivo indicados")}
      <circle cx="${center.x}" cy="${center.y}" r="76" fill="#f8fbff" stroke="#bcd5f4" stroke-width="4"/>
      <path d="${polygonPath(points)}" fill="#e7f2ff" fill-opacity=".7" stroke="#3278c8" stroke-width="5"/>
      <path d="M${geometryPoint(center)} L${geometryPoint(radiusVertex)} M${geometryPoint(center)} L${geometryPoint(sideVertex)}" stroke="#2b9b74" stroke-width="4"/>
      <path d="M${geometryPoint(radiusVertex)} L${geometryPoint(sideVertex)}" stroke="#df7a30" stroke-width="5"/>
      <path d="${geometryAngleArc(center, radiusVertex, sideVertex, 23)}" fill="none" stroke="#df7a30" stroke-width="3"/>
      <circle cx="${center.x}" cy="${center.y}" r="5" fill="#7157d9"/>
      ${label(207, 138, "O")}${label(258, 105, radiusLabel, "start")}${label(318, 165, sideLabel, "start")}${label(angleLabel.x, angleLabel.y, "60°")}${close}`;
  }

  if (spec.tipo === "poligono-calculo") {
    if (spec.ocultarLados) return `${open("Polígono com quantidade desconhecida de lados")}
      <path d="M95 178 62 120 95 62 174 34M306 34 385 62 418 120 385 178 306 206" fill="none" stroke="#7157d9" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="220" cy="34" r="5" fill="#7157d9"/><circle cx="240" cy="34" r="5" fill="#7157d9"/><circle cx="260" cy="34" r="5" fill="#7157d9"/>
      ${label(240, 112, spec.centro || "n lados")}${label(240, 140, spec.detalhe)}${label(240, 228, "descubra n sem contar o desenho")}${close}`;
    if (spec.diagonais) {
      const vertices = regularPolygonPoints(150, 122, 96, spec.n);
      const pairs = [];
      vertices.forEach((_, i) => vertices.forEach((__, j) => {
        const adjacent = Math.abs(i - j) === 1 || Math.abs(i - j) === spec.n - 1;
        if (j <= i || adjacent) return;
        if (spec.diagonais === "uma" && !(i === 0 && j === 2)) return;
        if (spec.diagonais === "vertice" && i !== 0) return;
        pairs.push([vertices[i], vertices[j]]);
      }));
      const lines = pairs.map(([a, b]) => `M${geometryPoint(a)} L${geometryPoint(b)}`).join(" ");
      return `${open(`Polígono de ${spec.n} lados com diagonais`)}<path d="${polygonPath(vertices)}" fill="#eee9ff" stroke="#7157d9" stroke-width="5"/>
      <path d="${lines}" stroke="#df7a30" stroke-width="4" stroke-linecap="round"/><circle cx="${geometryRound(vertices[0].x)}" cy="${geometryRound(vertices[0].y)}" r="7" fill="#2b9b74"/>
      ${label(355, 108, spec.centro || `${spec.n} lados`)}${spec.detalhe ? label(355, 138, spec.detalhe) : ""}${close}`;
    }
    const points = regularPolygonPoints(240, 120, spec.n > 12 ? 92 : 100, spec.n);
    return `${open(`Polígono regular de ${spec.n} lados`)}<path d="${polygonPath(points)}" fill="#eee9ff" stroke="#7157d9" stroke-width="5"/>
      ${label(240, 112, spec.centro || `${spec.n} lados`)}${spec.detalhe ? label(240, 138, spec.detalhe) : ""}${close}`;
  }

  if (spec.tipo === "poligono-central-interno") {
    const points = regularPolygonPoints(240, 120, 100, spec.n);
    const vertex = points[0];
    const previous = points[points.length - 1];
    const next = points[1];
    return `${open("Polígono regular com ângulo central e ângulo interno")}
      <path d="${polygonPath(points)}" fill="#eee9ff" stroke="#7157d9" stroke-width="5"/>
      <path d="M240 120 ${geometryPoint(vertex)}M240 120 ${geometryPoint(next)}" stroke="#3278c8" stroke-width="4"/>
      <path d="${geometryAngleArc({ x: 240, y: 120 }, vertex, next, 24)} ${geometryAngleArc(vertex, previous, next, 27)}" fill="none" stroke="#df7a30" stroke-width="4"/>
      ${(() => {
        const center = { x: 240, y: 120 };
        const bisector = { x: (vertex.x + next.x) / 2 - center.x, y: (vertex.y + next.y) / 2 - center.y };
        const size = Math.hypot(bisector.x, bisector.y) || 1;
        const arcMiddle = { x: geometryRound(center.x + bisector.x / size * 24), y: geometryRound(center.y + bisector.y / size * 24) };
        const interiorLabel = geometryAngleLabelPoint(vertex, previous, next, 52);
        return `<path d="M${arcMiddle.x} ${arcMiddle.y} L286 132" stroke="#df7a30" stroke-width="2"/>`
          + label(290, 140, spec.central, "start") + label(interiorLabel.x - 20, interiorLabel.y, spec.interno);
      })()}${close}`;
  }

  if (spec.tipo === "construcao-perpendicular-neutra") {
    const state = spec.estado || "base";
    const hasAB = ["pontos-ab", "arcos-comuns", "reta-perpendicular", "marcador-90", "verificacao", "final"].includes(state);
    const hasArcs = ["arcos-comuns", "reta-perpendicular", "marcador-90", "verificacao", "final"].includes(state);
    const hasPerpendicular = ["reta-perpendicular", "marcador-90", "verificacao", "final"].includes(state);
    const hasMarker = ["marcador-90", "verificacao", "final"].includes(state);
    const showVerification = ["verificacao", "final"].includes(state);
    const isFinal = state === "final";
    const O = { x: 240, y: 190 };
    const A = { x: 150, y: 190 };
    const B = { x: 330, y: 190 };
    const commonRadius = 130;
    const P = { x: 240, y: O.y - Math.sqrt(commonRadius ** 2 - (O.x - A.x) ** 2) };
    const aria = isFinal ? "Construção concluída com duas retas perpendiculares e quatro ângulos de noventa graus"
      : hasMarker ? "Reta construída com marcador de ângulo reto"
        : hasPerpendicular ? "Reta auxiliar passando pelos pontos O e P"
          : hasArcs ? "Arcos de mesmo raio com centros A e B encontrando-se em P"
            : hasAB ? "Pontos A e B equidistantes de O"
            : "Reta inicial com um ponto O marcado";
    return `${open(aria)}
      <path d="M45 190H435" fill="none" stroke="#7157d9" stroke-width="5" stroke-linecap="round"/>
      <circle cx="240" cy="190" r="7" fill="#df7a30"/>
      ${label(258, 210, "O", "start")}
      ${hasAB ? `<path d="M${geometryPoint(A)} A90 90 0 0 1 ${geometryPoint(B)}" fill="none" stroke="#a8b7c8" stroke-width="3" stroke-dasharray="7 6"/>
        <circle cx="${A.x}" cy="${A.y}" r="5" fill="#3278c8"/><circle cx="${B.x}" cy="${B.y}" r="5" fill="#3278c8"/>
        ${label(A.x, 218, "A")}${label(B.x, 218, "B")}` : ""}
      ${hasArcs ? `<path d="M280 190 A${commonRadius} ${commonRadius} 0 0 0 ${geometryPoint(P)} M200 190 A${commonRadius} ${commonRadius} 0 0 1 ${geometryPoint(P)}" fill="none" stroke="#3278c8" stroke-width="4" stroke-dasharray="8 6"/>
        <circle cx="${geometryRound(P.x)}" cy="${geometryRound(P.y)}" r="6" fill="#3278c8"/>${label(P.x, P.y - 14, "P")}` : ""}
      ${hasPerpendicular ? `<path d="M240 35V225" fill="none" stroke="#7157d9" stroke-width="5" stroke-linecap="round"/>` : ""}
      ${hasMarker ? `${geometryRightAngleMarker(O, B, P, 18, "#df7a30", 4)}${label(276, 158, "90°")}` : ""}
      ${showVerification ? label(365, 30, "4 × 90° = 360°") : ""}
      ${isFinal ? `${label(385, 178, "r")}${label(253, 45, "s")}` : ""}${close}`;
  }

  if (spec.tipo === "angulo-inicial-neutro") {
    const total = Number(spec.angulo) === 60 ? 60 : 90;
    const state = spec.estado || "base";
    const hasDivider = state !== "base";
    const hasEqualParts = ["partes-iguais", "substituicao", "resultado", "verificacao", "final"].includes(state);
    const hasSubstitution = ["substituicao", "resultado", "verificacao", "final"].includes(state);
    const hasResult = ["resultado", "verificacao", "final"].includes(state);
    const hasVerification = ["verificacao", "final"].includes(state);
    const isFinal = state === "final";
    const origin = { x: 100, y: 190 };
    const baseEnd = { x: 430, y: 190 };
    const rayEnd = {
      x: origin.x + 165 * Math.cos(total * Math.PI / 180),
      y: origin.y - 165 * Math.sin(total * Math.PI / 180),
    };
    const halfEnd = {
      x: origin.x + 190 * Math.cos(total * Math.PI / 360),
      y: origin.y - 190 * Math.sin(total * Math.PI / 360),
    };
    const totalLabel = geometryAngleLabelPoint(origin, baseEnd, rayEnd, 62);
    const firstLabel = geometryAngleLabelPoint(origin, baseEnd, halfEnd, 85);
    const secondLabel = geometryAngleLabelPoint(origin, halfEnd, rayEnd, 85);
    const half = total / 2;
    const aria = isFinal ? `Ângulo de ${total} graus dividido em duas partes iguais de ${half} graus`
      : hasResult ? `Duas partes iguais calculadas a partir do ângulo de ${total} graus`
        : hasDivider ? `Ângulo de ${total} graus com uma semirreta interna auxiliar`
          : `Ângulo inicial de ${total} graus`;
    return `${open(aria)}
      <path d="M${geometryPoint(origin)} L${geometryPoint(baseEnd)} M${geometryPoint(origin)} L${geometryPoint(rayEnd)}" fill="none" stroke="#7157d9" stroke-width="5" stroke-linecap="round"/>
      <path d="${geometryAngleArc(origin, baseEnd, rayEnd, 38)}" fill="none" stroke="#df7a30" stroke-width="4"/>
      ${label(totalLabel.x, totalLabel.y, `${total}°`)}
      ${hasDivider ? `<path d="M${geometryPoint(origin)} L${geometryPoint(halfEnd)}" fill="none" stroke="#3278c8" stroke-width="5" stroke-linecap="round"/>` : ""}
      ${hasEqualParts && !hasResult ? `${label(firstLabel.x, firstLabel.y, "α")}${label(secondLabel.x, secondLabel.y, "β")}` : ""}
      ${hasSubstitution && !hasResult ? label(300, 218, `α = β = ${total}° ÷ 2`) : ""}
      ${hasResult ? `${label(firstLabel.x, firstLabel.y, `${half}°`)}${label(secondLabel.x, secondLabel.y, `${half}°`)}` : ""}
      ${hasResult && !hasVerification ? label(300, 218, `${total}° ÷ 2 = ${half}°`) : ""}
      ${hasVerification ? label(300, 218, `${half}° + ${half}° = ${total}°`) : ""}
      ${isFinal ? label(360, 45, "bissetriz") : ""}${close}`;
  }

  if (spec.tipo === "construcao-60-neutra") {
    const state = spec.estado || "primeiro-arco";
    const order = ["primeiro-arco", "segundo-arco", "triangulo", "oq-r", "op-r", "pq-r", "lados-congruentes", "classificacao", "angulo-60", "verificacao", "final"];
    const atLeast = (target) => order.indexOf(state) >= order.indexOf(target);
    const showSecond = atLeast("segundo-arco");
    const showTriangle = atLeast("triangulo");
    const showOQ = atLeast("oq-r");
    const showOP = atLeast("op-r");
    const showPQ = atLeast("pq-r");
    const showCombined = atLeast("lados-congruentes");
    const showClassification = atLeast("classificacao");
    const showAngle = atLeast("angulo-60");
    const showVerification = atLeast("verificacao");
    const isFinal = state === "final";
    const O = { x: 90, y: 190 };
    const radius = 120;
    const Q = { x: O.x + radius, y: O.y };
    const P = { x: O.x + radius / 2, y: O.y - radius * Math.sqrt(3) / 2 };
    const firstArcEnd = { x: O.x + radius * Math.cos(85 * Math.PI / 180), y: O.y - radius * Math.sin(85 * Math.PI / 180) };
    const angleSpot = geometryAngleLabelPoint(O, Q, P, 56);
    const verificationOSpot = geometryAngleLabelPoint(O, Q, P, 48);
    const apexAngleSpot = geometryAngleLabelPoint(P, O, Q, 48);
    const qAngleSpot = geometryAngleLabelPoint(Q, P, O, 48);
    const aria = isFinal
      ? "Construção concluída com triângulo equilátero e ângulo de sessenta graus"
      : showAngle ? "Ângulo interno calculado após demonstrar três lados congruentes"
        : showTriangle ? "Três segmentos construídos por dois arcos de mesma abertura"
        : showSecond
          ? "Dois arcos de mesma abertura com uma interseção marcada"
          : "Semirreta de origem O e primeiro arco com ponto Q marcado";
    return `${open(aria)}
      <path d="M${geometryPoint(O)}H435" fill="none" stroke="#7157d9" stroke-width="5" stroke-linecap="round"/>
      <path d="M${geometryPoint(Q)} A${radius} ${radius} 0 0 0 ${geometryPoint(firstArcEnd)}" fill="none" stroke="#3278c8" stroke-width="4" stroke-dasharray="8 6"/>
      <circle cx="${geometryRound(O.x)}" cy="${geometryRound(O.y)}" r="6" fill="#df7a30"/><circle cx="${geometryRound(Q.x)}" cy="${geometryRound(Q.y)}" r="6" fill="#df7a30"/>
      ${label(O.x, 218, "O")}${label(Q.x, 218, "Q")}
      ${showSecond ? `<path d="M${geometryPoint(O)} A${radius} ${radius} 0 0 1 ${geometryPoint(P)}" fill="none" stroke="#2b9b74" stroke-width="4" stroke-dasharray="8 6"/><circle cx="${geometryRound(P.x)}" cy="${geometryRound(P.y)}" r="6" fill="#df7a30"/>${label(P.x, P.y - 14, "P")}` : ""}
      ${showTriangle ? `<path d="M${geometryPoint(O)} L${geometryPoint(P)} L${geometryPoint(Q)}" fill="none" stroke="#7157d9" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>` : ""}
      ${showOQ ? `<path d="M150 184V196" stroke="#df7a30" stroke-width="4"/>${label(150, 214, "OQ = r")}` : ""}
      ${showOP ? `<path d="M114.804 135.038L125.196 141.038" stroke="#df7a30" stroke-width="4"/>${label(105, 133, "OP = r", "end")}` : ""}
      ${showPQ ? `<path d="M185.196 135.038L174.804 141.038" stroke="#df7a30" stroke-width="4"/>${label(195, 133, "PQ = r", "start")}` : ""}
      ${showCombined && !showClassification ? label(330, 65, "OP = OQ = PQ") : ""}
      ${showClassification && !isFinal ? label(335, 65, "triângulo equilátero") : ""}
      ${showAngle ? `<path d="${geometryAngleArc(O, Q, P, 34)}" fill="none" stroke="#df7a30" stroke-width="4"/>${label(showVerification ? verificationOSpot.x : angleSpot.x, showVerification ? verificationOSpot.y : angleSpot.y, "60°")}` : ""}
      ${showVerification ? `<path d="${geometryAngleArc(P, O, Q, 27)} ${geometryAngleArc(Q, P, O, 27)}" fill="none" stroke="#df7a30" stroke-width="4"/>
        ${label(apexAngleSpot.x, apexAngleSpot.y, "60°")}${label(qAngleSpot.x, qAngleSpot.y, "60°")}${label(330, 30, "60° + 60° + 60° = 180°")}` : ""}
      ${isFinal ? label(335, 65, "Alternativa B — triângulo equilátero") : ""}${close}`;
  }

  if (spec.tipo === "construcao-angulo-60") {
    const vertex = { x: 80, y: 190 };
    const radius = 110;
    const firstPoint = { x: vertex.x + radius, y: vertex.y };
    const secondPoint = { x: vertex.x + radius * Math.cos(Math.PI / 3), y: vertex.y - radius * Math.sin(Math.PI / 3) };
    const rayEnd = { x: vertex.x + 175 * Math.cos(Math.PI / 3), y: vertex.y - 175 * Math.sin(Math.PI / 3) };
    const polar = (center, degrees) => ({ x: center.x + radius * Math.cos(degrees * Math.PI / 180), y: center.y - radius * Math.sin(degrees * Math.PI / 180) });
    const firstArcEnd = polar(vertex, 78);
    const secondArcStart = polar(firstPoint, 100);
    const secondArcEnd = polar(firstPoint, 140);
    const angleLabel = geometryAngleLabelPoint(vertex, firstPoint, secondPoint, 46);
    return `${open("Construção de sessenta graus mantendo a abertura do compasso")}
    <path d="M${geometryPoint(vertex)} L430 ${vertex.y}M${geometryPoint(vertex)} L${geometryPoint(rayEnd)}" fill="none" stroke="#7157d9" stroke-width="5" stroke-linecap="round"/>
    <path d="M${geometryPoint(firstPoint)} A${radius} ${radius} 0 0 0 ${geometryPoint(firstArcEnd)}M${geometryPoint(secondArcStart)} A${radius} ${radius} 0 0 0 ${geometryPoint(secondArcEnd)}" fill="none" stroke="#3278c8" stroke-width="4" stroke-dasharray="8 6"/>
    <circle cx="${geometryRound(firstPoint.x)}" cy="${geometryRound(firstPoint.y)}" r="7" fill="#df7a30"/><circle cx="${geometryRound(secondPoint.x)}" cy="${geometryRound(secondPoint.y)}" r="7" fill="#df7a30"/>
    <path d="${geometryAngleArc(vertex, firstPoint, secondPoint, 30)}" fill="none" stroke="#df7a30" stroke-width="4"/>
    ${label(angleLabel.x, angleLabel.y, "60°")}${label(geometryRound(firstPoint.x), 218, "1ª interseção")}${label(geometryRound(secondPoint.x + 40), geometryRound(secondPoint.y - 45), "2ª interseção", "start")}${label(320, 120, "arcos de mesma abertura")}${close}`;
  }

  if (spec.tipo === "construcao-angulo") {
    const isRight = spec.angulo === "90°";
    const rayEnd = isRight ? { x: 90, y: 35 } : spec.angulo === "45°" ? { x: 250, y: 35 } : { x: 90 + 160 * Math.sqrt(3), y: 35 };
    const ray = `M90 195 ${geometryPoint(rayEnd)}`;
    const guide = isRight ? "" : spec.angulo === "45°" ? '<path d="M90 195V35" stroke="#a8b7c8" stroke-width="4" stroke-dasharray="8 6"/>' : '<path d="M90 195 172 53" stroke="#a8b7c8" stroke-width="4" stroke-dasharray="8 6"/>';
    return `${open(`Construção geométrica de ${spec.angulo}`)}
      <path d="M35 195H445 ${ray}" fill="none" stroke="#7157d9" stroke-width="5" stroke-linecap="round"/>${guide}
      <path d="${geometryAngleArc({ x: 90, y: 195 }, { x: 445, y: 195 }, rayEnd, 45)}" fill="none" stroke="#df7a30" stroke-width="4"/>
      ${label(geometryAngleLabelPoint({ x: 90, y: 195 }, { x: 445, y: 195 }, rayEnd, 66).x, geometryAngleLabelPoint({ x: 90, y: 195 }, { x: 445, y: 195 }, rayEnd, 66).y, spec.angulo)}${label(255, 220, spec.etapa || "construção", "middle")}${close}`;
  }

  if (spec.tipo === "recipiente-capacidade") return `${open("Recipiente relacionando volume e capacidade")}
    <path d="M110 35H370L345 205H135Z" fill="#e7f2ff" stroke="#3278c8" stroke-width="6"/>
    <path d="M128 145H352L345 205H135Z" fill="#bfe9ff"/><path d="M128 145H352" stroke="#2b9b74" stroke-width="4" stroke-dasharray="8 6"/>
    ${label(240, 95, `volume = ${spec.volume}`)}${label(240, 180, `capacidade = ${spec.capacidade}`)}${close}`;

  if (spec.tipo === "bloco") return `${open("Bloco retangular com três dimensões")}
    <path d="M75 80h230v115H75ZM75 80l65-42h230v115l-65 42M305 80l65-42M305 195l65-42" fill="#e7f2ff" fill-opacity=".75" stroke="#3278c8" stroke-width="5"/>
    ${label(190, 224, spec.comprimento)}${label(352, 194, spec.largura, "start")}${label(66, 142, spec.altura, "end")}${spec.preenchimento ? label(210, 140, spec.preenchimento) : ""}${close}`;

  if (spec.tipo === "retangulo-triangulo") return `${open("Figura composta por retângulo e triângulo sem sobreposição")}
    <path d="M50 75H250V195H50Z" fill="#e8f8f1" stroke="#2b9b74" stroke-width="5"/>
    <path d="M250 195V115L370 195Z" fill="#fff5d7" stroke="#d49a18" stroke-width="5"/>
    <path d="M250 115V195" stroke="#df7a30" stroke-width="5"/>${geometryRightAngleMarker({ x: 250, y: 195 }, { x: 250, y: 115 }, { x: 370, y: 195 }, 16, "#df7a30", 3)}
    ${label(150, 220, spec.retangulo[0])}${label(32, 140, spec.retangulo[1])}${label(310, 220, spec.triangulo[0])}${label(262, 160, spec.triangulo[1], "start")}${close}`;

  if (spec.tipo === "circulo-quadrado") return `${open("Círculo e quadrado com medidas indicadas")}
    <circle cx="125" cy="125" r="88" fill="#fff5d7" stroke="#d49a18" stroke-width="5"/><circle cx="125" cy="125" r="6" fill="#7157d9"/><path d="M125 125H213" stroke="#7157d9" stroke-width="5"/>
    <path d="M280 37H456V213H280Z" fill="#eee9ff" stroke="#7157d9" stroke-width="5"/>
    ${label(169, 114, `r = ${spec.raio}`)}${label(368, 232, `lado = ${spec.lado}`)}${close}`;

  if (spec.tipo === "cubo") return `${open("Cubo com aresta indicada")}
    <path d="M115 65h190v140H115ZM115 65l55-35h190v140l-55 35M305 65l55-35M305 205l55-35" fill="#eee9ff" fill-opacity=".8" stroke="#7157d9" stroke-width="5"/>
    ${label(210, 230, spec.aresta)}${label(346, 202, spec.aresta, "start")}${spec.interno ? label(210, 140, spec.interno) : ""}${close}`;

  if (spec.tipo === "circulo-calculo") return `${open("Círculo com raio ou diâmetro indicado")}
    <circle cx="240" cy="120" r="92" fill="#fff5d7" stroke="#d49a18" stroke-width="5"/><circle cx="240" cy="120" r="7" fill="#7157d9"/>
    <path d="${spec.diametro ? "M148 120h184" : "M240 120h92"}" stroke="#7157d9" stroke-width="6"/>
    ${label(spec.diametro ? 240 : 286, 108, spec.diametro || spec.raio)}${close}`;

  if (spec.tipo === "area-composta-calculo") return `${open("Figura composta com recorte retangular")}
    <path d="M55 35h370v170H55Z" fill="#e8f8f1" stroke="#2b9b74" stroke-width="5"/><path d="M305 125h120v80H305Z" fill="#fff" stroke="#df7a30" stroke-width="5" stroke-dasharray="8 6"/>
    ${label(240, 230, spec.base)}${label(35, 120, spec.altura)}${label(365, 118, spec.recorte)}${close}`;

  if (spec.tipo === "reservatorio") return `${open("Reservatório com nível de preenchimento")}
    <path d="M105 ${spec.nivelY}h270v${210 - spec.nivelY}H105Z" fill="#bfe9ff"/><path d="M105 30h270v180H105Z" fill="none" stroke="#3278c8" stroke-width="6"/>
    <path d="M105 ${spec.nivelY}h270" stroke="#3278c8" stroke-width="4" stroke-dasharray="9 6"/>${label(240, 128, spec.percentual)}${label(240, 232, spec.capacidade)}${close}`;

  return "";
}

function validateGeometryQuestionDiagrams() {
  const geometryQuestions = perguntas.filter((question) => question.materia === "Geometria — 8º ano");
  const invalid = [];

  geometryQuestions.forEach((question, index) => {
    try {
      const markup = question.diagrama
        ? createGeometryQuestionDiagram(question.diagrama)
        : question.visualGeometria
          ? createGeometryWorkedDiagram(question.visualGeometria, 0, question, true)
          : "";
      if (!markup.includes("<svg") || !markup.includes("</svg>")) {
        invalid.push({ index, question: question.pergunta, reason: "SVG vazio ou incompleto" });
      }
    } catch (error) {
      invalid.push({ index, question: question.pergunta, reason: error.message });
    }
  });

  return {
    total: geometryQuestions.length,
    valid: geometryQuestions.length - invalid.length,
    invalid,
  };
}

const geometryQuestionDiagramAudit = validateGeometryQuestionDiagrams();
document.documentElement.dataset.geometryDiagramAudit = `${geometryQuestionDiagramAudit.valid}/${geometryQuestionDiagramAudit.total}`;
if (geometryQuestionDiagramAudit.invalid.length) {
  console.error("Falha na auditoria dos diagramas das questões de Geometria", geometryQuestionDiagramAudit.invalid);
}

function renderQuestion() {
  const question = quizQuestions[currentQuestion];
  selectedAnswer = null;
  answerConfirmed = false;
  feedback.textContent = "";
  feedback.className = "feedback";
  nextButton.disabled = true;
  nextButton.textContent = "Confirmar resposta";
  closeLearnGuide();

  questionCounter.textContent = `Pergunta ${currentQuestion + 1} de ${quizQuestions.length}`;
  progressBar.style.width = `${((currentQuestion + 1) / quizQuestions.length) * 100}%`;
  questionSubject.textContent = displaySubject(question.materia);
  questionDifficulty.hidden = !question.dificuldade;
  questionDifficulty.textContent = question.dificuldade || "";
  questionDifficulty.dataset.level = question.dificuldade || "";
  if (questionType) {
    const singular = { Cálculos: "Cálculo", Conceitos: "Conceito", Problemas: "Problema", "Formato ENEM": "Formato ENEM" };
    questionType.hidden = !question.tipo;
    questionType.textContent = getQuestionTypes(question).map((type) => singular[type] || type).join(" · ");
    questionType.dataset.type = question.tipo || "";
  }
  questionChapter.textContent = question.capitulo;
  const sourceReference = question.pagina === "Prova Final"
    ? question.pagina
    : `pág. ${question.pagina}`;
  questionContent.textContent = `${question.conteudo} · ${sourceReference}`;
  const hasSourceText = Boolean(question.textoBase?.trim());
  sourceText.hidden = !hasSourceText;
  sourceTextContent.textContent = hasSourceText ? question.textoBase : "";
  questionText.textContent = question.pergunta;
  const hasGeometryDiagram = Boolean(question.diagrama || question.visualGeometria);
  questionGeometry.hidden = !hasGeometryDiagram;
  questionGeometry.innerHTML = question.diagrama
    ? createGeometryQuestionDiagram(question.diagrama)
    : question.visualGeometria
      ? createGeometryWorkedDiagram(question.visualGeometria, 0, question, true)
      : "";
  answerList.replaceChildren();

  question.alternativas.forEach((answer, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer-button";
    button.setAttribute("role", "radio");
    button.setAttribute("aria-checked", "false");
    button.innerHTML = `<span class="answer-letter">${String.fromCharCode(65 + index)}</span><span></span>`;
    button.lastElementChild.textContent = answer;
    button.addEventListener("click", () => selectAnswer(index, button));
    answerList.appendChild(button);
  });
}

function selectAnswer(index, selectedButton) {
  if (answerConfirmed) return;

  selectedAnswer = index;
  answerList.querySelectorAll(".answer-button").forEach((button) => {
    button.classList.remove("is-selected");
    button.setAttribute("aria-checked", "false");
  });
  selectedButton.classList.add("is-selected");
  selectedButton.setAttribute("aria-checked", "true");
  nextButton.disabled = false;
  saveProgress();
}

function confirmOrAdvance() {
  if (selectedAnswer === null) return;

  if (!answerConfirmed) {
    confirmAnswer();
    return;
  }

  currentQuestion += 1;
  if (currentQuestion < quizQuestions.length) {
    renderQuestion();
    saveProgress();
  } else {
    showResults();
  }
}

function confirmAnswer() {
  const question = quizQuestions[currentQuestion];
  const isCorrect = selectedAnswer === question.correta;
  answerConfirmed = true;

  if (isCorrect) {
    score += 1;
  } else {
    wrongAnswers += 1;
  }

  recordQuestionPerformance(question, isCorrect);
  updateQuizStats();
  revealConfirmedAnswer();
  saveProgress();
}

function revealConfirmedAnswer() {
  const question = quizQuestions[currentQuestion];
  const buttons = answerList.querySelectorAll(".answer-button");

  buttons.forEach((button) => {
    button.disabled = true;
  });

  buttons[question.correta]?.classList.add("is-correct");

  if (selectedAnswer === question.correta) {
    feedback.classList.add("is-correct");
    feedback.textContent = `Correto! ${question.explicacao}`;
  } else {
    buttons[selectedAnswer]?.classList.add("is-wrong");
    feedback.classList.add("is-wrong");
    feedback.textContent = `Vamos revisar: ${question.explicacao}`;
  }

  nextButton.textContent = currentQuestion === quizQuestions.length - 1
    ? "Ver meu resultado"
    : "Próxima pergunta";
}

function showResults() {
  const percentage = Math.round((score / quizQuestions.length) * 100);
  scoreValue.textContent = `${score}/${quizQuestions.length}`;
  wrongScoreValue.textContent = wrongAnswers;

  if (percentage === 100) {
    resultMessage.textContent = "Você acertou tudo. Excelente trabalho!";
  } else if (percentage >= 70) {
    resultMessage.textContent = "Ótimo resultado! Você está dominando este conteúdo.";
  } else if (percentage >= 50) {
    resultMessage.textContent = "Bom começo! Revise as explicações e tente mais uma vez.";
  } else {
    resultMessage.textContent = "Cada tentativa faz parte do aprendizado. Continue praticando!";
  }

  showScreen(resultScreen);
  saveProgress("result");
}

function updateHomeState() {
  materialStatus.textContent = `${perguntas.length} questões disponíveis`;
}

startButton.addEventListener("click", openSetup);
beginQuizButton.addEventListener("click", () => buildQuiz());
saveProvaButton?.addEventListener("click", saveNamedProva);
provaNameInput?.addEventListener("keydown", (event) => {
  if (event.key === "Enter") saveNamedProva();
});
provaNameInput?.addEventListener("input", () => {
  provaNameInput.removeAttribute("aria-invalid");
  provaSaveHint.classList.remove("is-error");
  provaSaveHint.textContent = PROVA_SAVE_HINT;
});
nextButton.addEventListener("click", confirmOrAdvance);
// "Tentar novamente": prova salva recomeça com as mesmas questões; sem nome, sorteia outra.
restartButton.addEventListener("click", () => (activeProvaId ? restartProva(activeProvaId) : buildQuiz()));
learnButton.addEventListener("click", toggleLearnGuide);
closeLearnButton.addEventListener("click", closeLearnGuide);
performanceContentFilter.addEventListener("change", renderPerformance);
performanceStatusFilter.addEventListener("change", renderPerformance);
performanceSearch.addEventListener("input", renderPerformance);

document.querySelector("#performance-prova-clear")?.addEventListener("click", openPerformance);
document.querySelector("#performance-prova-back")?.addEventListener("click", openProvas);

document.querySelectorAll("[data-open-provas]").forEach((button) => {
  button.addEventListener("click", openProvas);
});

document.querySelectorAll("[data-open-performance]").forEach((button) => {
  button.addEventListener("click", openPerformance);
});

amountButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectedAmount = button.dataset.amount;
    amountButtons.forEach((item) => {
      const isSelected = item === button;
      item.classList.toggle("is-selected", isSelected);
      item.setAttribute("aria-checked", String(isSelected));
    });
  });
});

difficultyButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectedDifficulty = button.dataset.difficulty;
    difficultyButtons.forEach((item) => {
      const isSelected = item === button;
      item.classList.toggle("is-selected", isSelected);
      item.setAttribute("aria-checked", String(isSelected));
    });
    updateAvailableCount();
  });
});

typeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectedQuestionType = button.dataset.questionType;
    typeButtons.forEach((item) => {
      const isSelected = item === button;
      item.classList.toggle("is-selected", isSelected);
      item.setAttribute("aria-checked", String(isSelected));
    });
    updateAvailableCount();
  });
});

document.querySelectorAll("[data-go-home]").forEach((button) => {
  button.addEventListener("click", () => showScreen(welcomeScreen));
});

document.querySelector(".brand").addEventListener("click", (event) => {
  event.preventDefault();
  showScreen(welcomeScreen);
});

resumeQuizButton?.addEventListener("click", restoreProgress);

populateSubjects();
updateHomeState();
clearSavedProgress();
updateResumeQuizButton();

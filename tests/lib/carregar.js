// Carrega o conteúdo do banco no Node, sem navegador, do mesmo jeito que o site: banco.js monta
// questões, mapa e Aprender a partir dos documentos baixados (lib/banco.js); resolucao*.js montam os passos.
// Também calcula os itens da ordem de revisão (agents/ordem-revisao-geometria.md).
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.join(__dirname, "..", "..");
const TYPES = ["Conceitos", "Cálculos", "Problemas", "Formato ENEM"];
const ORDER_TYPES = ["Conceitos", "Cálculos", "Problemas"];

// Elemento falso: aceita qualquer propriedade ou chamada, para os scripts de tela não quebrarem.
function fakeElement() {
  const target = function () {};
  return new Proxy(target, {
    get: (_, key) => {
      if (key === Symbol.toPrimitive) return () => "";
      if (key === "classList") return { add() {}, remove() {}, toggle() {}, contains: () => false };
      if (key === "dataset" || key === "style") return {};
      if (key === "querySelectorAll") return () => [];
      if (key === "hidden" || key === "disabled") return false;
      return fakeElement();
    },
    set: () => true,
    apply: () => fakeElement(),
  });
}

function load() {
  const sources = ["banco.js", "resolucao-calculo.js", "resolucao.js"];

  const noop = () => {};
  const context = {
    console: { log: noop, warn: noop, error: noop },
    document: { readyState: "complete", querySelector: () => fakeElement(), querySelectorAll: () => [], addEventListener: noop, createElement: () => fakeElement(), body: fakeElement() },
    localStorage: { getItem: () => null, setItem: noop, removeItem: noop },
    MutationObserver: class { observe() {} disconnect() {} },
    matchMedia: () => ({ matches: false, addEventListener: noop }),
  };
  context.window = context;
  context.DECOLA_DOCS = require("./banco.js").documentos();
  vm.createContext(context);
  const code = sources.map((file) => fs.readFileSync(path.join(root, file), "utf8")).join("\n;\n");
  vm.runInContext(code + "\n;this.__perguntas = perguntas;", context);

  // Mapa da matéria no banco: capítulos → conteúdos → assuntos.
  const chapters = context.decolaBanco.mapas["Matemática"] || [];
  const topics = chapters.flatMap((chapter) => chapter.conteudos.flatMap((content) => content.assuntos.map((topic) => ({ capitulo: chapter.nome, conteudo: content.nome, ...topic }))));
  const typesOf = (question) => question.tipos || [question.tipo];
  // Código da questão no banco. O histórico antigo usa question.chaves (getQuestionStorageId em script.js).
  const storageKey = (question) => question.id;
  const geometry = context.__perguntas.filter((question) => question.materia === "Matemática");

  // Itens da ordem de revisão: capítulo → conteúdo → assunto → Conceitos, Cálculos, Problemas.
  const items = [];
  for (const topic of topics) {
    for (const type of ORDER_TYPES) {
      const questions = geometry.filter((question) => question.assunto === topic.nome && typesOf(question).includes(type));
      if (questions.length) items.push({ numero: items.length + 1, tipo: type, capitulo: topic.capitulo, conteudo: topic.conteudo, assunto: topic.nome, questoes: questions });
    }
  }

  return {
    context,
    perguntas: context.__perguntas,
    geometry,
    chapters,
    topics,
    items,
    typesOf,
    storageKey,
    TYPES,
    guide: (question) => context.decolaBanco.guias.get(question.aprender),
    steps: (question) => (context.decolaResolucao ? context.decolaResolucao.buildSteps(question) : []),
    hasResolution: (question) => Boolean(question.passosResolucao?.length || question.resolucao || question.tipo === "Cálculos" || question.calculo),
  };
}

// Seleção pela linha de comando: número de item, "todas" ou código de uma questão.
function select(data, arg) {
  if (!arg || arg === "todas") return { titulo: "Todas as questões de Matemática", questoes: data.geometry };
  if (/^\d+$/.test(arg)) {
    const item = data.items[Number(arg) - 1];
    if (!item) throw new Error(`Item ${arg} não existe. Itens: 1 a ${data.items.length}.`);
    return { titulo: `Item ${item.numero} — ${item.tipo} — ${item.assunto}`, questoes: item.questoes };
  }
  // Aceita o código do banco ou a chave antiga (id antigo ou enunciado).
  const question = data.perguntas.find((q) => q.id === arg || q.chaves?.prova === arg);
  if (!question) throw new Error(`Nenhuma questão com código "${arg}".`);
  return { titulo: `Questão ${arg}`, questoes: [question] };
}

module.exports = { load, select, root };

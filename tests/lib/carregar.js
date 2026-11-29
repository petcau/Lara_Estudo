// Carrega os dados do site no Node, sem navegador: questões, estrutura de Geometria,
// guias do Aprender e o montador de passos da resolução.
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
  const html = fs.readFileSync(path.join(root, "portal.html"), "utf8");
  const sources = [...html.matchAll(/<script src="([^"?]+)/g)]
    .map((match) => match[1])
    .filter((file) => !/(^|\/)(script|decola)\.js$/.test(file));

  const noop = () => {};
  const context = {
    console: { log: noop, warn: noop, error: noop },
    document: { querySelector: () => fakeElement(), querySelectorAll: () => [], addEventListener: noop, createElement: () => fakeElement(), body: fakeElement() },
    localStorage: { getItem: () => null, setItem: noop, removeItem: noop },
    MutationObserver: class { observe() {} disconnect() {} },
    matchMedia: () => ({ matches: false, addEventListener: noop }),
  };
  context.window = context;
  vm.createContext(context);
  const code = sources.map((file) => fs.readFileSync(path.join(root, file), "utf8")).join("\n;\n");
  vm.runInContext(code + "\n;this.__perguntas = perguntas;", context);

  const structure = context.estruturaGeometriaEnem;
  const chapters = structure.capitulos || structure;
  const contentName = (content) => (typeof content === "string" ? content : content.nome || content.titulo);
  const typesOf = (question) => question.tipos || [question.tipo];
  // Mesma chave do site para provas salvas e desempenho (getQuestionStorageId em script.js).
  const storageKey = (question) => question.id || question.pergunta;
  const geometry = context.__perguntas.filter((question) => /Geometria/.test(question.materia));

  // Itens da ordem de revisão: capítulo → conteúdo → Conceitos, Cálculos, Problemas.
  const items = [];
  for (const chapter of chapters) {
    for (const content of chapter.conteudos || chapter.assuntos || []) {
      const name = contentName(content);
      for (const type of ORDER_TYPES) {
        const questions = geometry.filter((question) => question.conteudo === name && typesOf(question).includes(type));
        if (questions.length) items.push({ numero: items.length + 1, tipo: type, capitulo: chapter.nome || chapter.titulo, conteudo: name, questoes: questions });
      }
    }
  }

  return {
    context,
    perguntas: context.__perguntas,
    geometry,
    chapters,
    contentName,
    items,
    typesOf,
    storageKey,
    TYPES,
    guide: (question) => (typeof context.obterGuiaAprender === "function" ? context.obterGuiaAprender(question) : undefined),
    steps: (question) => (context.decolaResolucao ? context.decolaResolucao.buildSteps(question) : []),
    hasResolution: (question) => Boolean(question.passosResolucao?.length || question.resolucao || question.tipo === "Cálculos" || question.calculo),
  };
}

// Seleção pela linha de comando: número de item, "todas" ou id/chave de uma questão.
function select(data, arg) {
  if (!arg || arg === "todas") return { titulo: "Todas as questões de Geometria", questoes: data.geometry };
  if (/^\d+$/.test(arg)) {
    const item = data.items[Number(arg) - 1];
    if (!item) throw new Error(`Item ${arg} não existe. Itens: 1 a ${data.items.length}.`);
    return { titulo: `Item ${item.numero} — ${item.tipo} — ${item.conteudo}`, questoes: item.questoes };
  }
  const question = data.perguntas.find((q) => data.storageKey(q) === arg);
  if (!question) throw new Error(`Nenhuma questão com id "${arg}".`);
  return { titulo: `Questão ${arg}`, questoes: [question] };
}

module.exports = { load, select, root };

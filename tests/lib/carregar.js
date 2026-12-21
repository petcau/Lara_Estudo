// Carrega o conteúdo do banco no Node, sem navegador, do mesmo jeito que o site: banco.js monta
// questões, mapa e Aprender a partir dos documentos baixados (lib/banco.js); resolucao.js monta os passos.
// Com uma proposta (lib/proposta.js), carrega o banco como ficaria depois de publicá-la.
// Também calcula os itens da ordem de revisão (agents/ordem-revisao.md): "mat-8" é o item 8 de Matemática.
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

// Documentos do banco, com a proposta aplicada quando houver.
function documentos(arquivo) {
  const docs = require("./banco.js").documentos();
  if (!arquivo) return { docs, proposta: null };
  const lib = require("./proposta.js");
  const proposta = lib.ler(arquivo);
  return { docs: lib.aplicar(docs, proposta).docs, proposta };
}

// Arquivo da proposta passado com --proposta, se houver.
function propostaDosArgumentos(args) {
  const index = args.indexOf("--proposta");
  return index >= 0 ? args[index + 1] : undefined;
}

function load({ proposta: arquivo } = {}) {
  const sources = ["banco.js", "resolucao.js"];

  const noop = () => {};
  const context = {
    console: { log: noop, warn: noop, error: noop },
    document: { readyState: "complete", querySelector: () => fakeElement(), querySelectorAll: () => [], addEventListener: noop, createElement: () => fakeElement(), body: fakeElement() },
    localStorage: { getItem: () => null, setItem: noop, removeItem: noop },
    MutationObserver: class { observe() {} disconnect() {} },
    matchMedia: () => ({ matches: false, addEventListener: noop }),
  };
  context.window = context;
  const { docs, proposta } = documentos(arquivo);
  context.DECOLA_DOCS = docs;
  vm.createContext(context);
  const code = sources.map((file) => fs.readFileSync(path.join(root, file), "utf8")).join("\n;\n");
  vm.runInContext(code + "\n;this.__perguntas = perguntas;", context);

  // Mapa de cada matéria no banco: capítulos → conteúdos → assuntos.
  const materias = context.decolaBanco.materias;
  const topics = materias.flatMap((materia) => materia.capitulos.flatMap((chapter) => chapter.conteudos.flatMap((content) =>
    content.assuntos.map((topic) => ({ sigla: materia.sigla, materia: materia.nome, capitulo: chapter.nome, conteudo: content.nome, ...topic })))));
  const typesOf = (question) => question.tipos || [question.tipo];
  // Código da questão no banco. O histórico antigo usa question.chaves (getQuestionStorageId em script.js).
  const storageKey = (question) => question.id;
  const questoes = context.__perguntas;

  // Itens da ordem de revisão, por matéria: capítulo → conteúdo → assunto → Conceitos, Cálculos, Problemas.
  const items = [];
  for (const materia of materias) {
    let numero = 0;
    for (const topic of topics.filter((item) => item.sigla === materia.sigla)) {
      for (const type of ORDER_TYPES) {
        const questions = questoes.filter((question) => question.id.startsWith(topic.codigo) && typesOf(question).includes(type));
        if (questions.length) items.push({ id: `${materia.sigla}-${++numero}`, numero, tipo: type, materia: materia.nome, capitulo: topic.capitulo, conteudo: topic.conteudo, assunto: topic.nome, questoes: questions });
      }
    }
  }

  return {
    context,
    perguntas: questoes,
    proposta,
    materias,
    topics,
    items,
    typesOf,
    storageKey,
    TYPES,
    guide: (question) => context.decolaBanco.guias.get(question.aprender),
    steps: (question) => (context.decolaResolucao ? context.decolaResolucao.buildSteps(question) : []),
    hasResolution: (question) => Boolean(question.passosResolucao?.length),
  };
}

// Seleção pela linha de comando: item ("mat-8"; só o número vale para Matemática), sigla da matéria,
// "todas", "proposta" (as questões da proposta) ou código de uma questão.
function select(data, arg) {
  if (!arg && data.proposta) arg = "proposta";
  if (!arg || arg === "todas") return { titulo: "Todas as questões do banco", questoes: data.perguntas };
  if (arg === "proposta") {
    if (!data.proposta) throw new Error("Use --proposta <arquivo> para selecionar as questões da proposta.");
    const codigos = new Set(Object.keys(data.proposta.questoes));
    const aprender = new Set(Object.keys(data.proposta.aprender));
    // Questões novas ou alteradas e as que usam um Aprender alterado.
    return { titulo: `Proposta: ${data.proposta.titulo || "sem título"}`, questoes: data.perguntas.filter((q) => codigos.has(q.id) || aprender.has(q.aprender)) };
  }
  if (/^[a-z]{3}$/.test(arg)) {
    const questoes = data.perguntas.filter((q) => q.id.startsWith(arg));
    return { titulo: `Matéria ${arg}`, questoes };
  }
  const itemId = /^\d+$/.test(arg) ? `mat-${arg}` : arg;
  if (/^[a-z]{3}-\d+$/.test(itemId)) {
    const item = data.items.find((entry) => entry.id === itemId);
    if (!item) throw new Error(`Item ${itemId} não existe. Veja: node tests/extrair-item.js --lista`);
    return { titulo: `Item ${item.id} — ${item.tipo} — ${item.assunto}`, questoes: item.questoes };
  }
  // Aceita o código do banco ou a chave antiga (id antigo ou enunciado).
  const question = data.perguntas.find((q) => q.id === arg || q.chaves?.prova === arg);
  if (!question) throw new Error(`Nenhuma questão com código "${arg}".`);
  return { titulo: `Questão ${arg}`, questoes: [question] };
}

module.exports = { load, select, root, propostaDosArgumentos };

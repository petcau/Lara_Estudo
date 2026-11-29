// Reconta as questões de Geometria por capítulo, conteúdo e tipo, na ordem de geometria-enem.js.
// Uso: node tests/contagem-geometria.js
// Serve para conferir agents/ordem-revisao-geometria.md e agents/plano-criacao-geometria.md.
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "portal.html"), "utf8");
// Carrega os arquivos de dados na ordem do portal, sem a lógica de tela.
const sources = [...html.matchAll(/<script src="([^"?]+)/g)]
  .map((match) => match[1])
  .filter((file) => !/(^|\/)(script|decola|resolucao|resolucao-calculo)\.js$/.test(file));

const noop = () => {};
const context = {
  console,
  document: { querySelector: () => null, querySelectorAll: () => [], addEventListener: noop },
  localStorage: { getItem: () => null, setItem: noop, removeItem: noop },
};
context.window = context;
vm.createContext(context);
const code = sources.map((file) => fs.readFileSync(path.join(root, file), "utf8")).join("\n;\n");
vm.runInContext(code + "\n;this.__perguntas = perguntas;", context);

const questions = context.__perguntas.filter((question) => /Geometria/.test(question.materia));
const structure = context.estruturaGeometriaEnem;
const chapters = structure.capitulos || structure;
const typesOf = (question) => question.tipos || [question.tipo];
const TYPES = ["Conceitos", "Cálculos", "Problemas", "Formato ENEM"];

let item = 0;
const empty = [];
const order = [];
for (const chapter of chapters) {
  console.log(`\n${chapter.nome || chapter.titulo}`);
  for (const content of chapter.conteudos || chapter.assuntos || []) {
    const name = typeof content === "string" ? content : content.nome || content.titulo;
    const inContent = questions.filter((question) => question.conteudo === name);
    const counts = TYPES.map((type) => [type, inContent.filter((question) => typesOf(question).includes(type)).length]);
    console.log(`  ${String(inContent.length).padStart(3)}  ${name}  (${counts.filter(([, n]) => n).map(([t, n]) => `${t} ${n}`).join(", ") || "vazio"})`);
    if (!inContent.length) empty.push(name);
    counts.filter(([type, n]) => n && type !== "Formato ENEM").forEach(([type, n]) => order.push(`${++item}. ${type} — ${name}: ${n}`));
  }
}

const unclassified = questions.filter((question) => !chapters.some((chapter) =>
  (chapter.conteudos || chapter.assuntos || []).some((content) => (typeof content === "string" ? content : content.nome || content.titulo) === question.conteudo)));

console.log("\nOrdem de revisão (Conceitos, Cálculos, Problemas):");
order.forEach((line) => console.log("  " + line));
console.log(`\nTotal: ${questions.length} questões | ${TYPES.map((type) => `${type} ${questions.filter((q) => typesOf(q).includes(type)).length}`).join(" | ")}`);
console.log(`Assuntos vazios: ${empty.length}`);
console.log(`Questões fora da estrutura: ${unclassified.length}${unclassified.length ? " → " + unclassified.map((q) => q.id).join(", ") : ""}`);
// Mesma chave usada pelo site para provas salvas e desempenho: id ou, sem id, o texto do enunciado.
const keys = questions.map((question) => question.id || question.pergunta);
const duplicated = keys.filter((key, index) => keys.indexOf(key) !== index);
console.log(`Sem campo id (histórico preso ao texto do enunciado): ${questions.filter((question) => !question.id).length}`);
console.log(`Chaves repetidas: ${duplicated.length}${duplicated.length ? " → " + [...new Set(duplicated)].map((key) => String(key).slice(0, 60)).join(" | ") : ""}`);
process.exitCode = unclassified.length || duplicated.length ? 1 : 0;

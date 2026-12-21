// Reconta as questões de Matemática do banco por capítulo, conteúdo, assunto e tipo, na ordem do mapa.
// Uso: node tests/contagem-geometria.js
const { load } = require("./lib/carregar.js");

const data = load();
const questions = data.geometry;
const TYPES = data.TYPES;

let item = 0;
const empty = [];
const order = [];
for (const chapter of data.chapters) {
  console.log(`\n${chapter.nome}`);
  for (const content of chapter.conteudos) {
    console.log(`  ${content.nome}`);
    for (const topic of content.assuntos) {
      const inTopic = questions.filter((question) => question.assunto === topic.nome);
      const counts = TYPES.map((type) => [type, inTopic.filter((question) => data.typesOf(question).includes(type)).length]);
      console.log(`    ${String(inTopic.length).padStart(3)}  ${topic.nome}  (${counts.filter(([, n]) => n).map(([t, n]) => `${t} ${n}`).join(", ") || "vazio"})`);
      if (!inTopic.length) empty.push(topic.nome);
      counts.filter(([type, n]) => n && type !== "Formato ENEM").forEach(([type, n]) => order.push(`${++item}. ${type} — ${topic.nome}: ${n}`));
    }
  }
}

const names = new Set(data.topics.map((topic) => topic.nome));
const unclassified = questions.filter((question) => !names.has(question.assunto));
const keys = questions.map(data.storageKey);
const duplicated = keys.filter((key, index) => keys.indexOf(key) !== index);

console.log("\nOrdem de revisão (Conceitos, Cálculos, Problemas):");
order.forEach((line) => console.log("  " + line));
console.log(`\nTotal: ${questions.length} questões | ${TYPES.map((type) => `${type} ${questions.filter((q) => data.typesOf(q).includes(type)).length}`).join(" | ")}`);
console.log(`Assuntos vazios: ${empty.length}`);
console.log(`Questões fora do mapa: ${unclassified.length}${unclassified.length ? " → " + unclassified.map((q) => q.id).join(", ") : ""}`);
console.log(`Códigos repetidos: ${duplicated.length}${duplicated.length ? " → " + [...new Set(duplicated)].join(", ") : ""}`);
process.exitCode = unclassified.length || duplicated.length ? 1 : 0;

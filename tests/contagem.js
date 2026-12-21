// Reconta as questões do banco por matéria, capítulo, conteúdo, assunto e tipo, na ordem do mapa.
// Uso:
//   node tests/contagem.js                       → matérias que já têm questões
//   node tests/contagem.js mat                   → uma matéria, com os assuntos vazios
//   node tests/contagem.js --proposta <arquivo>  → como ficará depois de publicar a proposta
// Serve para atualizar agents/ordem-revisao.md e agents/plano-criacao.md.
const { load, propostaDosArgumentos } = require("./lib/carregar.js");

const args = process.argv.slice(2);
const data = load({ proposta: propostaDosArgumentos(args) });
const sigla = args.find((arg, index) => /^[a-z]{3}$/.test(arg) && args[index - 1] !== "--proposta");
const TYPES = data.TYPES;
// Meta de cada assunto (agents/plano-criacao.md).
const META = { Conceitos: 2, "Cálculos": 2, Problemas: 2 };
const countTypes = (list) => Object.fromEntries(TYPES.map((type) => [type, list.filter((q) => data.typesOf(q).includes(type)).length]));

const below = [];
for (const materia of data.materias) {
  const doMateria = data.perguntas.filter((q) => q.id.startsWith(materia.sigla));
  if (sigla ? materia.sigla !== sigla : !doMateria.length) continue;
  const topics = data.topics.filter((topic) => topic.sigla === materia.sigla);
  console.log(`\n=== ${materia.nome} (${materia.sigla}): ${doMateria.length} questões, ${topics.filter((t) => doMateria.some((q) => q.id.startsWith(t.codigo))).length} de ${topics.length} assuntos com questões`);
  for (const chapter of materia.capitulos) {
    console.log(`\n${chapter.nome}`);
    for (const content of chapter.conteudos) {
      console.log(`  ${content.nome}`);
      for (const topic of content.assuntos) {
        const inTopic = doMateria.filter((q) => q.id.startsWith(topic.codigo));
        const counts = countTypes(inTopic);
        console.log(`    ${String(inTopic.length).padStart(3)}  ${topic.codigo}  ${topic.nome}  (${TYPES.filter((t) => counts[t]).map((t) => `${t} ${counts[t]}`).join(", ") || "vazio"})`);
        const missing = Object.entries(META).filter(([type, goal]) => counts[type] < goal).map(([type, goal]) => `${type} ${goal - counts[type]}`);
        if (inTopic.length && missing.length) below.push(`${topic.codigo}  ${topic.nome} (${inTopic.length}): faltam ${missing.join(", ")}`);
      }
    }
  }
  console.log(`\nItens da ordem de revisão de ${materia.nome}:`);
  data.items.filter((item) => item.id.startsWith(materia.sigla)).forEach((item) => console.log(`  ${item.id}. ${item.tipo} — ${item.assunto}: ${item.questoes.length}`));
}

const codes = data.perguntas.map(data.storageKey);
const duplicated = codes.filter((code, index) => codes.indexOf(code) !== index);
const known = new Set(data.topics.map((topic) => topic.codigo));
const outside = data.perguntas.filter((q) => !known.has(q.id.slice(0, 6)));

console.log(`\nAssuntos com questões abaixo da meta (${Object.entries(META).map(([t, n]) => `${n} ${t}`).join(", ")}):`);
below.forEach((line) => console.log(`  ${line}`));
const all = countTypes(data.perguntas);
console.log(`\nTotal: ${data.perguntas.length} questões | ${TYPES.map((type) => `${type} ${all[type]}`).join(" | ")}`);
console.log(`Questões fora do mapa: ${outside.length}${outside.length ? " → " + outside.map((q) => q.id).join(", ") : ""}`);
console.log(`Códigos repetidos: ${duplicated.length}${duplicated.length ? " → " + [...new Set(duplicated)].join(", ") : ""}`);
process.exitCode = outside.length || duplicated.length ? 1 : 0;

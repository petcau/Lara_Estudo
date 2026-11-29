// Imprime só o material de um item (ou de uma questão) para entregar a um agente,
// em vez de ele ler script.js, learning-guides.js e os arquivos de questões inteiros.
// Uso:
//   node tests/extrair-item.js 3                 → item 3 completo
//   node tests/extrair-item.js 3 --sem-aprender  → sem o Aprender
//   node tests/extrair-item.js 3 --sem-resolucao → sem a resolução
//   node tests/extrair-item.js <id>              → uma questão
//   node tests/extrair-item.js --lista           → lista os itens com quantidade
const { load, select } = require("./lib/carregar.js");

const args = process.argv.slice(2);
const data = load();
if (args.includes("--lista") || !args.length) {
  data.items.forEach((item) => console.log(`${String(item.numero).padStart(2)}. ${item.tipo} — ${item.conteudo} (${item.questoes.length})`));
  process.exit(0);
}
const target = args.find((arg) => !arg.startsWith("--"));
const withLearn = !args.includes("--sem-aprender");
const withSolution = !args.includes("--sem-resolucao");
const { titulo, questoes } = select(data, target);
const letters = "ABCD";
const clean = (text) => String(text ?? "").replace(/\s+/g, " ").trim();
const out = [`# ${titulo}`, `${questoes.length} questão(ões)`];

questoes.forEach((question, index) => {
  out.push("", `## ${index + 1}. ${question.id ? `id ${question.id}` : "sem id (histórico preso ao enunciado)"}`);
  out.push(`Classificação: ${question.capitulo} › ${question.conteudo} | ${data.typesOf(question).join(", ")} | ${question.dificuldade || "sem dificuldade"}`);
  if (question.capituloLivro) out.push(`Livro: ${question.capituloLivro} › ${question.conteudoLivro}`);
  const origin = [question.aprenderId && `aprenderId ${question.aprenderId}`, question.guiaGeometria && `guia ${question.guiaGeometria}`, question.visualGeometria && `figura ${question.visualGeometria}`].filter(Boolean);
  if (origin.length) out.push(`Origem: ${origin.join(" | ")}`);
  out.push(`Enunciado: ${clean(question.pergunta)}`);
  (question.alternativas || []).forEach((alternative, alt) => out.push(`  ${letters[alt]}) ${clean(alternative)}${alt === question.correta ? "  ✓" : ""}`));
  if (question.explicacao) out.push(`Explicação: ${clean(question.explicacao)}`);

  if (withLearn) {
    const guide = data.guide(question);
    if (!guide) out.push("Aprender: (nenhum)");
    else {
      out.push(`Aprender: ${clean(guide.titulo)} — ${clean(guide.introducao)}`);
      (guide.secoes || []).forEach((section, number) => {
        out.push(`  [card ${number + 1}] ${clean(section.titulo)}: ${clean(section.texto)}`);
        if (section.termos?.length) out.push(`    destaque: ${section.termos.map(clean).join(" | ")}`);
        (section.exemplos || []).forEach((example) => out.push(`    exemplo: ${clean(typeof example === "string" ? example : JSON.stringify(example))}`));
        if (section.microquestao) {
          const micro = section.microquestao;
          out.push(`    microquestão: ${clean(micro.pergunta)}`);
          micro.alternativas.forEach((alternative, alt) => out.push(`      ${letters[alt]}) ${clean(alternative)}${alt === micro.correta ? "  ✓" : ""}`));
          out.push(`      se acertar: ${clean(micro.feedbackCorreto)}`, `      se errar: ${clean(micro.feedbackErro)}`);
        }
      });
    }
  }

  if (withSolution && data.hasResolution(question)) {
    const steps = data.steps(question);
    const kind = question.passosResolucao?.length ? "escrita à mão" : "automática (resolucao-calculo.js)";
    out.push(`Resolução ${kind}, ${steps.length} passos:`);
    steps.forEach((step, number) => {
      const line = (step.lines || []).slice(-1)[0];
      out.push(`  ${number + 1}. ${clean(step.title)} — ${clean(step.narrative)}${line && step.newLine ? `  ⟶  ${clean(line)}` : ""}`);
    });
  }
});

console.log(out.join("\n"));

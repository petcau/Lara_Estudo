// Imprime só o material de um item (ou de uma questão) para entregar a um agente,
// a partir do banco, em vez de ele ler o banco inteiro.
// Uso:
//   node tests/extrair-item.js mat-3                 → item 3 completo
//   node tests/extrair-item.js mat-3 --sem-aprender  → sem o Aprender
//   node tests/extrair-item.js mat-3 --sem-resolucao → sem a resolução
//   node tests/extrair-item.js <código>          → uma questão
//   node tests/extrair-item.js --proposta <arquivo>  → as questões da proposta, como ficarão no banco
//   node tests/extrair-item.js --lista           → lista os itens com quantidade
//   node tests/extrair-item.js mat-3 --json > propostas/mat-3.json
//                                                → o item no formato de proposta, para o Criador editar
const { load, select, propostaDosArgumentos } = require("./lib/carregar.js");
// Primeiro argumento que não é opção nem valor de opção.
const alvoDosArgumentos = (args) => args.find((arg, index) => !arg.startsWith("--") && !["--proposta", "--larguras"].includes(args[index - 1]));

const args = process.argv.slice(2);
const data = load({ proposta: propostaDosArgumentos(args) });
if (args.includes("--lista") || !args.length) {
  data.items.forEach((item) => console.log(`${item.id.padStart(6)}. ${item.tipo} — ${item.assunto} (${item.questoes.length})`));
  process.exit(0);
}
const target = alvoDosArgumentos(args);
const withLearn = !args.includes("--sem-aprender");
const withSolution = !args.includes("--sem-resolucao");
const { titulo, questoes } = select(data, target);

// Formato de proposta (tests/lib/proposta.js): as questões e os Aprender como estão no banco, sem o controle.
if (args.includes("--json")) {
  const docs = data.context.DECOLA_DOCS;
  // Campos numa ordem de leitura: os conhecidos primeiro, nesta ordem; alternativas de A a E.
  const ORDEM = ["titulo", "materia", "assunto", "id", "tipo", "papel", "nivel", "tipos", "texto", "enunciado", "pergunta", "figura", "origem",
    "alternativas", "correta", "feedbackCorreto", "feedbackErro", "explicacao", "destaque", "apoio", "modelo", "itens", "exemplo",
    "resolucao", "expressao", "foco", "rotuloFigura", "estadoVisual", "aprender", "cards", "A", "B", "C", "D", "E"];
  const ordenar = (valor) => {
    if (Array.isArray(valor)) return valor.map(ordenar);
    if (!valor || typeof valor !== "object") return valor;
    const peso = (chave) => (ORDEM.includes(chave) ? ORDEM.indexOf(chave) : ORDEM.length);
    return Object.fromEntries(Object.keys(valor).sort((x, y) => peso(x) - peso(y) || x.localeCompare(y)).map((chave) => [chave, ordenar(valor[chave])]));
  };
  const semControle = ({ status, versao, editadaPor, atualizadaEm, chavesAntigas, ...resto }) => ordenar(resto);
  const saida = { titulo: titulo.replace(/^Item /, ""), autor: "", itens: {}, textos: {}, questoes: {}, aprender: {} };
  for (const question of questoes) {
    const doc = docs[`questoes/${question.id.slice(0, 6)}`];
    const dados = doc.questoes[question.id];
    saida.questoes[question.id] = semControle(dados);
    if (dados.texto) (saida.textos[question.id.slice(0, 6)] ||= {})[dados.texto] = doc.textos[dados.texto];
    if (dados.aprender && docs[`aprender/${dados.aprender}`]) saida.aprender[dados.aprender] = semControle(docs[`aprender/${dados.aprender}`]);
  }
  console.log(JSON.stringify(saida, null, 2));
  process.exit(0);
}
const letters = "ABCD";
const clean = (text) => String(text ?? "").replace(/\s+/g, " ").trim();
const out = [`# ${titulo}`, `${questoes.length} questão(ões)`];

questoes.forEach((question, index) => {
  out.push("", `## ${index + 1}. código ${question.id} | Aprender ${question.aprender}`);
  out.push(`Classificação: ${question.capitulo} › ${question.conteudo} › ${question.assunto} | ${data.typesOf(question).join(", ")} | ${question.dificuldade || "sem dificuldade"}`);
  if (question.visualGeometria) out.push(`Figura de modelo: ${question.visualGeometria}`);
  if (question.diagrama) out.push(`Figura: ${JSON.stringify(question.diagrama)}`);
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
    out.push(`Resolução, ${steps.length} passos:`);
    steps.forEach((step, number) => {
      const line = (step.lines || []).slice(-1)[0];
      out.push(`  ${number + 1}. ${clean(step.title)} — ${clean(step.narrative)}${line && step.newLine ? `  ⟶  ${clean(line)}` : ""}`);
    });
  }
});

console.log(out.join("\n"));

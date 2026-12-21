// Verifica automaticamente as regras mecânicas dos contratos dos agentes.
// Uso:
//   node tests/validar-questoes.js                       → todas as questões do banco
//   node tests/validar-questoes.js mat-3                 → item 3 de Matemática (agents/ordem-revisao.md)
//   node tests/validar-questoes.js mat                   → uma matéria
//   node tests/validar-questoes.js <código>              → uma questão (código do banco ou chave antiga)
//   node tests/validar-questoes.js --proposta <arquivo>  → o banco com a proposta aplicada; confere o formato
//                                                          da proposta e valida as questões que ela toca
// Termina com código 1 se houver ERRO. AVISO aponta o que ainda não segue os contratos,
// mas não bloqueia (por exemplo, Aprender ainda sem microquestão).
const { load, select, propostaDosArgumentos } = require("./lib/carregar.js");
// Primeiro argumento que não é opção nem valor de opção.
const alvoDosArgumentos = (args) => args.find((arg, index) => !arg.startsWith("--") && !["--proposta", "--larguras"].includes(args[index - 1]));

const args = process.argv.slice(2);
const arquivoProposta = propostaDosArgumentos(args);
const data = load({ proposta: arquivoProposta });
const { titulo, questoes } = select(data, alvoDosArgumentos(args));

// Formato da proposta (códigos, mapa, campos de controle), antes das regras de cada questão.
const formatErrors = arquivoProposta
  ? require("./lib/proposta.js").conferir(require("./lib/banco.js").documentos(), data.proposta, { forcar: args.includes("--forcar") })
  : [];
const norm = (text) => String(text ?? "").normalize("NFC").replace(/\s+/g, " ").trim();
const bare = (text) => norm(text).replace(/[\s.,:;]/g, "").toLowerCase();
const same = (text) => norm(text).toLowerCase();
const validTypes = new Set(data.TYPES);
const topicNames = new Set(data.topics.map((topic) => topic.nome));

// Chaves repetidas no site inteiro, não só no recorte.
const keyCount = new Map();
data.perguntas.forEach((question) => keyCount.set(data.storageKey(question), (keyCount.get(data.storageKey(question)) || 0) + 1));

const report = [];
let errors = formatErrors.length;
let warnings = 0;
const stats = { micro: 0, armadilha: 0, resolucao: 0 };

for (const question of questoes) {
  const erro = [];
  const aviso = [];
  const key = data.storageKey(question);
  const answer = question.alternativas?.[question.correta];

  // Questão
  if (!norm(question.pergunta)) erro.push("enunciado vazio");
  const nAlt = Array.isArray(question.alternativas) ? question.alternativas.length : 0;
  if (nAlt !== 5 && nAlt !== 4) erro.push(`precisa de 5 alternativas (tem ${nAlt})`);
  else if (new Set(question.alternativas.map(same)).size !== nAlt) erro.push("alternativas repetidas");
  if (nAlt === 4) aviso.push("tem 4 alternativas: a revisão deve acrescentar a quinta");
  if (!Number.isInteger(question.correta) || answer === undefined) erro.push(`gabarito inválido (${question.correta})`);
  if (!norm(question.explicacao) && !question.passosResolucao?.length) erro.push("sem explicação nem resolução");
  if (keyCount.get(key) > 1) erro.push("código repetido");
  if (!question.dificuldade) aviso.push("sem dificuldade");

  // Classificação
  {
    if (!topicNames.has(question.assunto)) erro.push(`assunto fora do mapa da matéria: "${question.assunto}"`);
    const types = data.typesOf(question);
    const unknown = types.filter((type) => !validTypes.has(type));
    if (unknown.length) erro.push(`tipo desconhecido: ${unknown.join(", ")}`);
    if (!types.includes("Conceitos") && !types.includes("Cálculos")) erro.push("precisa ser Conceitos ou Cálculos");
  }

  // Aprender
  let guide;
  try { guide = data.guide(question); } catch (error) { erro.push(`Aprender quebrou: ${error.message}`); }
  if (!guide) erro.push("sem Aprender");
  const sections = guide?.secoes || [];
  const microSection = sections.find((section) => section.microquestao);
  if (microSection) {
    stats.micro += 1;
    const micro = microSection.microquestao;
    if (sections.indexOf(microSection) !== 1) erro.push("microquestão deve ser o segundo card");
    if (!Array.isArray(micro.alternativas) || micro.alternativas.length !== 4) erro.push("microquestão precisa de 4 alternativas");
    else if (new Set(micro.alternativas.map(same)).size !== 4) erro.push("microquestão com alternativas repetidas");
    if (!Number.isInteger(micro.correta) || micro.alternativas?.[micro.correta] === undefined) erro.push("microquestão com gabarito inválido");
    if (!norm(micro.feedbackCorreto) || !norm(micro.feedbackErro)) erro.push("microquestão sem feedback de acerto e de erro");
    if (bare(micro.pergunta) === bare(question.pergunta)) erro.push("microquestão igual à questão principal");
  } else if (guide) {
    aviso.push("Aprender sem microquestão no segundo card");
  }
  const trap = sections.find((section) => /armadilha/i.test(section.titulo || ""));
  if (trap) {
    stats.armadilha += 1;
    if (norm(trap.texto).length < 80) aviso.push("armadilha curta: deve mostrar o erro, por que parece certo, por que está errado e o correto");
  }
  const first = sections[0];
  if (first && microSection && !(first.termos || []).some((term) => /[=⇒⇔∈∥⟂≅~<>≤≥≠]/.test(term))) {
    aviso.push("primeiro card sem relação matemática completa destacada (com =, ⇒ etc.)");
  }

  // Resolução
  if (data.hasResolution(question)) {
    stats.resolucao += 1;
    let steps = [];
    try { steps = data.steps(question); } catch (error) { erro.push(`resolução quebrou: ${error.message}`); }
    if (steps.length < 2) erro.push("resolução com menos de 2 passos");
    const finalStep = steps[steps.length - 1];
    if (finalStep?.answer !== undefined && answer !== undefined && bare(finalStep.answer) !== bare(answer)) {
      erro.push(`passo final responde "${finalStep.answer}", gabarito é "${answer}"`);
    }
    steps.forEach((step, index) => {
      if (/[+−×÷=(-]\s*:?$/.test(norm(step.narrative))) erro.push(`passo ${index + 1}: texto termina em operador`);
    });
    // Resposta antecipada: o valor da resposta aparece antes dos dois últimos passos e não está no enunciado.
    const value = bare(answer);
    if (value && !bare(question.pergunta).includes(value)) {
      const early = steps.slice(0, -2).findIndex((step) => bare(`${step.narrative} ${(step.lines || []).slice(-1)[0] || ""}`).includes(value));
      if (early >= 0) aviso.push(`resposta "${answer}" aparece já no passo ${early + 1} de ${steps.length}`);
    }
    const generic = steps.filter((step) => /^(Calcule|Resolva|Faça)$/i.test(norm(step.title))).length;
    if (generic) aviso.push(`${generic} passo(s) com título genérico ("Calcule")`);
  }

  errors += erro.length;
  warnings += aviso.length;
  if (erro.length || aviso.length) report.push({ key, erro, aviso });
}

console.log(titulo);
formatErrors.forEach((message) => console.log(`ERRO  proposta: ${message}`));
console.log(`Questões verificadas: ${questoes.length} | com microquestão: ${stats.micro} | com armadilha: ${stats.armadilha} | com resolução: ${stats.resolucao}`);
for (const { key, erro, aviso } of report) {
  console.log(`\n• ${String(key).slice(0, 90)}`);
  erro.forEach((message) => console.log(`  ERRO  ${message}`));
  aviso.forEach((message) => console.log(`  AVISO ${message}`));
}
console.log(`\nResultado: ${questoes.length} questão(ões) verificada(s); ${errors} erro(s) e ${warnings} aviso(s)${report.length ? ` em ${report.length} questão(ões) com apontamentos` : ""}.`);
process.exitCode = errors ? 1 : 0;

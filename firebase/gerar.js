// Gera os documentos do Firestore (mapa de todas as matérias, questões de Geometria) a partir dos arquivos de trabalho.
// Uso: node firebase/gerar.js        → grava em tmp-revisao/firestore.json (fora do git)
// Os códigos ficam em firebase/codigos-<matéria>.json e nunca mudam. Questão nova precisa ganhar código lá antes.
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.join(__dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const codigos = JSON.parse(read("firebase/codigos-mat.json"));

const sources = require("../tests/lib/fontes.js");
const noop = () => {};
const context = {
  console,
  document: { querySelector: () => null, querySelectorAll: () => [], addEventListener: noop },
  localStorage: { getItem: () => null, setItem: noop, removeItem: noop },
};
context.window = context;
vm.createContext(context);
vm.runInContext(sources.map(read).join("\n;\n") + "\n;this.__q = perguntas; this.__guia = obterGuiaAprender;", context);
const questions = context.__q.filter((q) => /Geometria/.test(q.materia));

const LETRAS = ["A", "B", "C", "D", "E"];
const letras = (lista) => Object.fromEntries(lista.map((texto, i) => [LETRAS[i], texto]));
const chaveProva = (q) => q.id || q.pergunta;
const chaveDesempenho = (q) => q.id || [q.materia, q.capituloLivro || q.capitulo, q.conteudoLivro || q.conteudo, q.pergunta].join("|||");
const controle = () => ({ status: "publicada", versao: 1, editadaPor: "agente", atualizadaEm: new Date() });
const semVazios = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined));
const exigir = (valor, aviso) => { if (!valor) throw new Error(aviso); return valor; };

// materias/{matéria}: o mapa de estrutura-enem.js. O asterisco marca conteúdo que não é texto oficial.
const SIGLAS = {
  "Língua Portuguesa": "por",
  Literatura: "lit",
  Inglês: "ing",
  Espanhol: "esp",
  Artes: "art",
  "Educação Física": "edf",
  "Tecnologias da Informação e Comunicação": "tic",
  Redação: "red",
  História: "his",
  Geografia: "geo",
  Filosofia: "fil",
  Sociologia: "soc",
  Matemática: "mat",
  Física: "fis",
  Química: "qui",
  Biologia: "bio"
};
const docs = {};
let area, sigla, mapa, capitulo, nMateria = 0, nCap = 0, nCon = 0;
for (const linha of read("estrutura-enem.js").split(/\r?\n/)) {
  if (linha.startsWith("@ ")) area = linha.slice(2).trim();
  else if (linha.startsWith("# ")) {
    const nome = linha.slice(2).trim();
    sigla = exigir(SIGLAS[nome], `Matéria sem sigla: ${nome}`);
    mapa = JSON.parse(read(`firebase/codigos-${sigla}.json`));
    docs[`materias/${sigla}`] = { nome, area, ordem: ++nMateria, ativo: true, matriz: "Inep 2026", itens: {} };
    nCap = 0;
  } else if (linha.startsWith("## ")) {
    capitulo = linha.slice(3).trim();
    docs[`materias/${sigla}`].itens[exigir(mapa.capitulos[capitulo], `Capítulo sem código: ${capitulo}`)] = { tipo: "capitulo", pai: sigla, ordem: ++nCap, oficial: true, ativo: true, nome: capitulo };
    nCon = 0;
  } else if (linha.startsWith("- ")) {
    const { itens } = docs[`materias/${sigla}`];
    const [titulo, assuntos = ""] = linha.slice(2).split(" :: ").map((t) => t.trim());
    const nome = titulo.replace(/ \*$/, "");
    const caminho = `${capitulo} > ${nome}`;
    const conteudo = exigir(mapa.conteudos[caminho], `Conteúdo sem código: ${caminho}`);
    itens[conteudo] = { tipo: "conteudo", pai: mapa.capitulos[capitulo], ordem: ++nCon, oficial: nome === titulo, ativo: true, nome };
    assuntos.split(";").filter(Boolean).forEach((texto, i) => {
      const assunto = texto.trim();
      itens[exigir(mapa.assuntos[`${caminho} > ${assunto}`], `Assunto sem código: ${assunto}`)] = { tipo: "assunto", pai: conteudo, ordem: i + 1, oficial: false, ativo: true, nome: assunto };
    });
  }
}
const { itens } = docs["materias/mat"];

// aprender/{aprender}: os quatro blocos atuais, o caminho e o quadro viram cards.
const cardsDoGuia = (guia) => {
  const [ideia, teste, estrategia, armadilha] = guia.secoes;
  const micro = teste.microquestao;
  const cards = [
    { tipo: "texto", papel: "ideia", titulo: ideia.titulo, texto: ideia.texto, destaque: ideia.termos[0], apoio: guia.visual ? { figura: { origem: "modelo", tipo: guia.visual } } : undefined },
    { tipo: "questao", papel: "pratica", titulo: teste.titulo, pergunta: micro.pergunta, alternativas: letras(micro.alternativas), correta: LETRAS[micro.correta], feedbackCorreto: micro.feedbackCorreto, feedbackErro: micro.feedbackErro },
    { tipo: "esquema", papel: "explicacao", titulo: "Caminho do raciocínio", texto: guia.introducao, modelo: "etapas", itens: guia.diagrama.map((titulo) => ({ titulo })) },
    { tipo: "texto", papel: "explicacao", titulo: estrategia.titulo, texto: estrategia.texto },
  ];
  if (guia.quadro.length) cards.push({ tipo: "esquema", papel: "explicacao", titulo: "Quadro de consulta", modelo: "comparacao", itens: guia.quadro.map(({ titulo, texto, exemplo }) => ({ titulo, texto, exemplo })) });
  if (armadilha) cards.push({ tipo: "texto", papel: "armadilha", titulo: armadilha.titulo, texto: armadilha.texto });
  return cards.map((card, i) => semVazios({ id: `c${i + 1}`, ...card }));
};

const guias = new Map();
const figura = (q) => {
  if (!q.diagrama) return q.visualGeometria ? { origem: "modelo", tipo: q.visualGeometria } : undefined;
  const { tipo, ...dados } = q.diagrama;
  return { origem: "questao", tipo, dados };
};
for (const q of questions) {
  const codigo = exigir(codigos.questoes[chaveProva(q)], `Questão sem código: ${chaveProva(q)}`);
  const assunto = codigo.slice(0, 6);
  exigir(itens[assunto], `Assunto inexistente: ${assunto}`);
  const guia = context.__guia(q);
  const chaveGuia = JSON.stringify(guia);
  if (!guias.has(chaveGuia)) guias.set(chaveGuia, exigir(codigos.aprender[chaveProva(q)], `Aprender sem código: ${chaveProva(q)}`));
  const aprender = guias.get(chaveGuia);
  docs[`aprender/${aprender}`] ??= { titulo: guia.titulo, materia: "mat", assunto, ...controle(), cards: cardsDoGuia(guia) };
  const doc = (docs[`questoes/${assunto}`] ??= { materia: "mat", textos: {}, questoes: {} });
  exigir(!doc.questoes[codigo], `Código repetido: ${codigo}`);
  doc.questoes[codigo] = semVazios({
    ...controle(), nivel: q.dificuldade, tipos: q.tipos, enunciado: q.pergunta, figura: figura(q),
    alternativas: letras(q.alternativas), correta: LETRAS[q.correta], explicacao: q.explicacao,
    resolucao: q.passosResolucao.map(({ titulo, explicacao, expressao, foco, rotuloFigura, estadoVisual }) => semVazios({ titulo, explicacao, expressao, foco, rotuloFigura, estadoVisual })),
    aprender, chavesAntigas: { prova: chaveProva(q), desempenho: chaveDesempenho(q) },
  });
}

module.exports = docs;
if (require.main !== module) return;

fs.mkdirSync(path.join(root, "tmp-revisao"), { recursive: true });
fs.writeFileSync(path.join(root, "tmp-revisao/firestore.json"), JSON.stringify(docs));
const contar = (c) => Object.keys(docs).filter((k) => k.startsWith(c + "/")).length;
const maior = Object.entries(docs).map(([k, v]) => [k, Buffer.byteLength(JSON.stringify(v))]).sort((a, b) => b[1] - a[1])[0];
console.log(`materias ${contar("materias")}, itens ${Object.keys(docs).filter((k) => k.startsWith("materias/")).reduce((n, k) => n + Object.keys(docs[k].itens).length, 0)}, questoes ${contar("questoes")} documentos com ${questions.length} questões, aprender ${contar("aprender")}`);
console.log(`Maior documento: ${maior[0]}, ${Math.round(maior[1] / 1024)} KB`);

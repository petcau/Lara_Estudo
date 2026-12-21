// Proposta: o trabalho de um item antes de ir para o banco (ver agents/especificacao.md).
// Um arquivo JSON em propostas/, no formato do banco, sem os campos de controle:
// {
//   "titulo": "mat-8 — Cálculos — Quadriláteros",
//   "autor": "Codex",
//   "itens":    { "mat": { "mat090": { "tipo": "assunto", "pai": "mat58132998", "ordem": 4, "nome": "..." } } },
//   "textos":   { "mat044": { "mat12345678": { "texto": "..." } } },
//   "questoes": { "mat04412345": { "nivel", "tipos", "enunciado", "figura", "alternativas", "correta", "explicacao", "resolucao", "aprender", "texto" } },
//   "aprender": { "mat98562244": { "titulo", "materia", "assunto", "cards": [ ... ] } },
//   "desativar": [ "mat04484068" ]   (questões do banco que saem do site; o código e o histórico ficam)
// }
// Questão ou Aprender que já existe é substituído por inteiro; o controle (versão, histórico antigo) é mantido.
const fs = require("fs");
const path = require("path");

const LETRAS = ["A", "B", "C", "D", "E"];
const NIVEIS = ["Fácil", "Médio", "Difícil"];
const TIPOS = ["Conceitos", "Cálculos", "Problemas", "Formato ENEM"];
const CONTROLE = ["status", "versao", "editadaPor", "atualizadaEm", "chavesAntigas"];

function ler(arquivo) {
  const proposta = JSON.parse(fs.readFileSync(path.resolve(arquivo), "utf8"));
  for (const parte of ["itens", "textos", "questoes", "aprender"]) proposta[parte] ||= {};
  proposta.desativar ||= [];
  return proposta;
}

// Devolve os documentos do banco com a proposta aplicada, sem alterar os originais.
function aplicar(docs, proposta, agora = new Date().toISOString()) {
  const saida = JSON.parse(JSON.stringify(docs));
  const tocados = new Set();
  const novoControle = () => ({ status: "publicada", versao: 1, editadaPor: "agente", atualizadaEm: agora });
  const manterControle = (antigo) => Object.fromEntries(CONTROLE.filter((campo) => antigo[campo] !== undefined).map((campo) => [campo, antigo[campo]]));

  for (const [sigla, itens] of Object.entries(proposta.itens)) {
    const doc = saida[`materias/${sigla}`];
    if (!doc) throw new Error(`Matéria ${sigla} não existe no banco.`);
    for (const [codigo, item] of Object.entries(itens)) doc.itens[codigo] = { oficial: false, ativo: true, ...doc.itens[codigo], ...item };
    tocados.add(`materias/${sigla}`);
  }
  const docQuestoes = (assunto) => {
    const caminho = `questoes/${assunto}`;
    saida[caminho] ||= { materia: assunto.slice(0, 3), textos: {}, questoes: {} };
    tocados.add(caminho);
    return saida[caminho];
  };
  for (const [assunto, textos] of Object.entries(proposta.textos)) Object.assign(docQuestoes(assunto).textos, textos);
  for (const [codigo, questao] of Object.entries(proposta.questoes)) {
    const doc = docQuestoes(codigo.slice(0, 6));
    const antiga = doc.questoes[codigo];
    doc.questoes[codigo] = { ...(antiga ? manterControle(antiga) : novoControle()), ...questao };
  }
  for (const [codigo, aprender] of Object.entries(proposta.aprender)) {
    const antigo = saida[`aprender/${codigo}`];
    saida[`aprender/${codigo}`] = { ...(antigo ? manterControle(antigo) : novoControle()), ...aprender };
    tocados.add(`aprender/${codigo}`);
  }
  for (const codigo of proposta.desativar) {
    const doc = saida[`questoes/${codigo.slice(0, 6)}`];
    if (!doc?.questoes[codigo]) continue;
    doc.questoes[codigo] = { ...doc.questoes[codigo], status: "desativada" };
    tocados.add(`questoes/${codigo.slice(0, 6)}`);
  }
  return { docs: saida, tocados: [...tocados] };
}

// Regras de formato da proposta. As regras pedagógicas ficam em tests/validar-questoes.js.
function conferir(docs, proposta, { forcar = false } = {}) {
  const erros = [];
  const { docs: juntos } = aplicar(docs, proposta);
  const itensDe = (sigla) => juntos[`materias/${sigla}`]?.itens || {};
  for (const [sigla, itens] of Object.entries(proposta.itens)) {
    for (const [codigo, item] of Object.entries(itens)) {
      const antigo = docs[`materias/${sigla}`]?.itens[codigo];
      if (antigo && antigo.nome !== item.nome) erros.push(`${codigo}: já existe com outro nome ("${antigo.nome}"); renomear é feito direto no banco`);
      if (!["capitulo", "conteudo", "assunto"].includes(item.tipo)) erros.push(`${codigo}: tipo de item inválido`);
      const formato = item.tipo === "assunto" ? new RegExp(`^${sigla}\\d{3}$`) : new RegExp(`^${sigla}\\d{8}$`);
      if (!formato.test(codigo)) erros.push(`${codigo}: código fora do formato de ${item.tipo}`);
      const pai = item.tipo === "capitulo" ? sigla : itensDe(sigla)[item.pai];
      const paiCerto = { capitulo: null, conteudo: "capitulo", assunto: "conteudo" }[item.tipo];
      if (paiCerto && pai?.tipo !== paiCerto) erros.push(`${codigo}: o pai ${item.pai} precisa ser um ${paiCerto}`);
    }
  }
  for (const [codigo, q] of Object.entries(proposta.questoes)) {
    const assunto = codigo.slice(0, 6);
    const onde = `questão ${codigo}`;
    if (!/^[a-z]{3}\d{8}$/.test(codigo)) erros.push(`${onde}: código fora do formato (assunto + 5 dígitos)`);
    if (itensDe(codigo.slice(0, 3))[assunto]?.tipo !== "assunto") erros.push(`${onde}: o assunto ${assunto} não existe no mapa`);
    for (const campo of Object.keys(q)) if (CONTROLE.includes(campo)) erros.push(`${onde}: o campo ${campo} é do controle e não vai na proposta`);
    if (!NIVEIS.includes(q.nivel)) erros.push(`${onde}: nível deve ser ${NIVEIS.join(", ")}`);
    if (!Array.isArray(q.tipos) || !q.tipos.every((tipo) => TIPOS.includes(tipo))) erros.push(`${onde}: tipos inválidos`);
    const letras = Object.keys(q.alternativas || {}).sort();
    if (letras.join("") !== LETRAS.slice(0, letras.length).join("")) erros.push(`${onde}: alternativas devem ter as letras A, B, C, D, E, sem lacunas`);
    const tinha = Object.keys(docs[`questoes/${assunto}`]?.questoes[codigo]?.alternativas || {}).length;
    if (letras.length !== 5 && !(letras.length === 4 && tinha === 4)) erros.push(`${onde}: a questão precisa de 5 alternativas, A a E (tem ${letras.length})`);
    if (!letras.includes(q.correta)) erros.push(`${onde}: correta deve ser a letra de uma alternativa`);
    if (!juntos[`aprender/${q.aprender}`]) erros.push(`${onde}: o Aprender ${q.aprender} não existe no banco nem na proposta`);
    if (q.texto && !juntos[`questoes/${assunto}`].textos[q.texto]) erros.push(`${onde}: o texto-base ${q.texto} não existe`);
    if (q.figura && !["questao", "modelo"].includes(q.figura.origem)) erros.push(`${onde}: figura.origem deve ser "questao" ou "modelo"`);
    for (const [i, passo] of (q.resolucao || []).entries()) {
      if (!passo.titulo || !passo.explicacao) erros.push(`${onde}: passo ${i + 1} sem título ou explicação`);
    }
    const antiga = docs[`questoes/${assunto}`]?.questoes[codigo];
    if (antiga?.editadaPor === "gestor" && !forcar) erros.push(`${onde}: foi editada pelo gestor; só publicar com --forcar e autorização do usuário`);
  }
  for (const [codigo, a] of Object.entries(proposta.aprender)) {
    if (!/^[a-z]{3}\d{8}$/.test(codigo)) erros.push(`Aprender ${codigo}: código fora do formato (3 letras + 8 dígitos)`);
    for (const campo of Object.keys(a)) if (CONTROLE.includes(campo)) erros.push(`Aprender ${codigo}: o campo ${campo} é do controle e não vai na proposta`);
    if (!a.titulo || !Array.isArray(a.cards) || !a.cards.length) erros.push(`Aprender ${codigo}: precisa de título e cards`);
    if (docs[`aprender/${codigo}`]?.editadaPor === "gestor" && !forcar) erros.push(`Aprender ${codigo}: foi editado pelo gestor; só publicar com --forcar e autorização do usuário`);
  }
  if (!Array.isArray(proposta.desativar)) erros.push("desativar deve ser uma lista de códigos de questão");
  else for (const codigo of proposta.desativar) {
    const q = docs[`questoes/${codigo.slice(0, 6)}`]?.questoes[codigo];
    if (!q) erros.push(`desativar ${codigo}: a questão não existe no banco`);
    else if (q.editadaPor === "gestor" && !forcar) erros.push(`desativar ${codigo}: foi editada pelo gestor; só com --forcar e autorização do usuário`);
    if (proposta.questoes[codigo]) erros.push(`desativar ${codigo}: a questão não pode estar ao mesmo tempo em questoes e em desativar`);
  }
  return erros;
}

module.exports = { ler, aplicar, conferir, LETRAS };

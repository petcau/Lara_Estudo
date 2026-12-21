// Envia ao Firestore os documentos de tmp-revisao/firestore.json (formato { "questoes/mat044": {...} }):
// cria os que faltam e atualiza só o que mudou.
// O que o gestor editou (editadaPor: "gestor") nunca é sobrescrito, nada é apagado e materias só é criada.
// Uso: node firebase/publicar.js [filtro]      ex.: node firebase/publicar.js questoes/mat044
//      node firebase/publicar.js --conferir    compara o banco com os documentos do arquivo, sem gravar
// Usa a conta já conectada no programa do Firebase (firebase login). Nenhuma chave fica no projeto.
const { spawn, execSync } = require("child_process");
const { isDeepStrictEqual } = require("util");

const args = process.argv.slice(2);
const conferir = args.includes("--conferir");
const filtro = args.find((a) => !a.startsWith("--")) || "";
const base = "projects/decola-enem/databases/(default)/documents";

const valor = (v, campo) => {
  if (campo === "atualizadaEm") return { timestampValue: v };
  if (v === null) return { nullValue: null };
  if (Array.isArray(v)) return { arrayValue: { values: v.map((x) => valor(x)) } };
  if (typeof v === "object") return { mapValue: { fields: campos(v) } };
  if (typeof v === "boolean") return { booleanValue: v };
  if (typeof v === "number") return Number.isInteger(v) ? { integerValue: String(v) } : { doubleValue: v };
  return { stringValue: v };
};
const campos = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, valor(v, k)]));
const simples = (v) => {
  if ("mapValue" in v) return Object.fromEntries(Object.entries(v.mapValue.fields || {}).map(([k, x]) => [k, simples(x)]));
  if ("arrayValue" in v) return (v.arrayValue.values || []).map(simples);
  if ("integerValue" in v) return Number(v.integerValue);
  if ("timestampValue" in v) return v.timestampValue;
  return Object.values(v)[0];
};

// Junta o documento do banco (tem) com o gerado (novo). Devolve o resultado e o que aconteceu com cada parte.
const semControle = ({ versao, atualizadaEm, editadaPor, status, ...resto }) => JSON.stringify(ordenar(resto));
const ordenar = (v) => (Array.isArray(v) ? v.map(ordenar) : v && typeof v === "object" ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, ordenar(v[k])])) : v);
const juntarParte = (tem, novo, conta) => {
  if (!tem) { conta.novas += 1; return novo; }
  if (semControle(tem) === semControle(novo)) return tem;
  if (tem.editadaPor === "gestor") { conta.doGestor += 1; return tem; }
  conta.mudadas += 1;
  return { ...novo, status: tem.status, versao: tem.versao + 1 };
};
const juntar = (colecao, tem, novo, conta) => {
  if (colecao === "materias") return tem;
  if (colecao === "aprender") return juntarParte(tem, novo, conta);
  const questoes = { ...tem.questoes };
  for (const [codigo, q] of Object.entries(novo.questoes)) questoes[codigo] = juntarParte(questoes[codigo], q, conta);
  const textos = { ...tem.textos, ...novo.textos };
  if (semControle(textos) !== semControle(tem.textos || {})) conta.mudadas += 1;
  return { ...tem, textos, questoes };
};
module.exports = { juntar };
if (require.main !== module) return;

const docs = require("../tmp-revisao/firestore.json");
const servidor = spawn(`firebase mcp --dir "${__dirname}" --tools firestore_add_document,firestore_get_document,firestore_update_document`, { shell: true, stdio: ["pipe", "pipe", "ignore"] });
const espera = new Map();
let resto = "", numero = 0;
servidor.stdout.setEncoding("utf8");
servidor.stdout.on("data", (parte) => {
  const linhas = (resto + parte).split("\n");
  resto = linhas.pop();
  for (const linha of linhas) {
    try { const m = JSON.parse(linha); espera.get(m.id)?.(m); espera.delete(m.id); } catch { /* linha que não é resposta */ }
  }
});
const pedir = (method, params) => new Promise((ok, erro) => {
  const id = ++numero;
  const limite = setTimeout(() => erro(new Error(`Sem resposta: ${method}`)), 90000);
  espera.set(id, (m) => { clearTimeout(limite); ok(m); });
  servidor.stdin.write(JSON.stringify({ jsonrpc: "2.0", id, method, params }) + "\n");
});
const chamar = async (name, argumentos) => {
  const { result, error } = await pedir("tools/call", { name, arguments: argumentos });
  return { falhou: Boolean(error || result.isError), texto: error?.message || result.content.map((c) => c.text).join("\n"), dados: result?.structuredContent };
};

(async () => {
  await pedir("initialize", { protocolVersion: "2024-11-05", capabilities: {}, clientInfo: { name: "publicar", version: "1" } });
  servidor.stdin.write(JSON.stringify({ jsonrpc: "2.0", method: "notifications/initialized" }) + "\n");
  const total = { criados: 0, atualizados: 0, iguais: 0, diferentes: 0, erros: 0 };
  const conta = { novas: 0, mudadas: 0, doGestor: 0 };
  for (const [caminho, dados] of Object.entries(docs).filter(([k]) => k.startsWith(filtro))) {
    const [colecao, id] = caminho.split("/");
    if (conferir) {
      const r = await chamar("firestore_get_document", { name: `${base}/${caminho}` });
      const doc = r.falhou ? null : r.dados?.fields ? r.dados : JSON.parse(r.texto);
      const semData = (o) => JSON.parse(JSON.stringify(o, (k, v) => (["atualizadaEm", "versao"].includes(k) ? undefined : v)));
      const igual = doc && isDeepStrictEqual(semData(simples({ mapValue: { fields: doc.fields } })), semData(dados));
      total[igual ? "iguais" : "diferentes"] += 1;
      if (!igual) console.log("DIFERENTE", caminho, r.falhou ? r.texto.slice(0, 200) : "");
      continue;
    }
    const r = await chamar("firestore_add_document", { parent: base, collectionId: colecao, documentId: id, document: { fields: campos(dados) }, mask: { fieldPaths: ["materia"] } });
    if (!r.falhou) total.criados += 1;
    else if (/already exists/i.test(r.texto)) {
      const lido = await chamar("firestore_get_document", { name: `${base}/${caminho}` });
      const doc = lido.dados?.fields ? lido.dados : JSON.parse(lido.texto);
      const antes = conta.novas + conta.mudadas;
      const junto = juntar(colecao, simples({ mapValue: { fields: doc.fields } }), dados, conta);
      if (conta.novas + conta.mudadas === antes) { total.iguais += 1; continue; }
      const enviado = await chamar("firestore_update_document", { document: { name: `${base}/${caminho}`, fields: campos(junto) } });
      if (enviado.falhou) { total.erros += 1; console.log("ERRO", caminho, enviado.texto.slice(0, 300)); } else total.atualizados += 1;
    } else { total.erros += 1; console.log("ERRO", caminho, r.texto.slice(0, 300)); if (total.erros === 3) break; }
  }
  console.log(JSON.stringify(total), conferir ? "" : JSON.stringify(conta));
  process.exitCode = total.erros || total.diferentes ? 1 : 0;
})().catch((e) => { console.error(e.message); process.exitCode = 1; }).finally(() => {
  if (process.platform === "win32") { try { execSync(`taskkill /pid ${servidor.pid} /t /f`, { stdio: "ignore" }); } catch { /* já encerrou */ } } else servidor.kill();
  setTimeout(() => process.exit(), 300);
});

// Envia ao Firestore os documentos gerados por gerar.js. Só cria: documento que já existe é mantido como está.
// Uso: node firebase/publicar.js [filtro]      ex.: node firebase/publicar.js questoes/mat044
//      node firebase/publicar.js --conferir    compara o banco com os documentos gerados, sem gravar
// Usa a conta já conectada no programa do Firebase (firebase login). Nenhuma chave fica no projeto.
const { spawn, execSync } = require("child_process");
const { isDeepStrictEqual } = require("util");
const docs = require("../tmp-revisao/firestore.json");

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
  if ("timestampValue" in v) return "data";
  return Object.values(v)[0];
};

const servidor = spawn(`firebase mcp --dir "${__dirname}" --tools firestore_add_document,firestore_get_document`, { shell: true, stdio: ["pipe", "pipe", "ignore"] });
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
  const total = { criados: 0, mantidos: 0, iguais: 0, diferentes: 0, erros: 0 };
  for (const [caminho, dados] of Object.entries(docs).filter(([k]) => k.startsWith(filtro))) {
    const [colecao, id] = caminho.split("/");
    if (conferir) {
      const r = await chamar("firestore_get_document", { name: `${base}/${caminho}` });
      const doc = r.falhou ? null : r.dados?.fields ? r.dados : JSON.parse(r.texto);
      const igual = doc && isDeepStrictEqual(simples({ mapValue: { fields: doc.fields } }), simples({ mapValue: { fields: campos(dados) } }));
      total[igual ? "iguais" : "diferentes"] += 1;
      if (!igual) console.log("DIFERENTE", caminho, r.falhou ? r.texto.slice(0, 200) : "");
      continue;
    }
    const r = await chamar("firestore_add_document", { parent: base, collectionId: colecao, documentId: id, document: { fields: campos(dados) }, mask: { fieldPaths: ["materia"] } });
    if (!r.falhou) total.criados += 1;
    else if (/already exists/i.test(r.texto)) total.mantidos += 1;
    else { total.erros += 1; console.log("ERRO", caminho, r.texto.slice(0, 300)); if (total.erros === 3) break; }
  }
  console.log(JSON.stringify(total));
  process.exitCode = total.erros || total.diferentes ? 1 : 0;
})().catch((e) => { console.error(e.message); process.exitCode = 1; }).finally(() => {
  if (process.platform === "win32") { try { execSync(`taskkill /pid ${servidor.pid} /t /f`, { stdio: "ignore" }); } catch { /* já encerrou */ } } else servidor.kill();
  setTimeout(() => process.exit(), 300);
});

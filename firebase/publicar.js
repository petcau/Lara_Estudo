// Publica uma proposta aprovada no Firestore. Só roda no computador com o Firebase conectado
// (firebase login, conta do projeto decola-enem); as outras IAs entregam a proposta em propostas/.
// Uso:
//   node firebase/publicar.js propostas/<arquivo>.json --simular  → mostra o que mudaria, sem gravar
//   node firebase/publicar.js propostas/<arquivo>.json            → grava, regrava historico/ e faz o commit
//   --forcar  publica mesmo sobre o que o gestor editou (só com autorização do usuário)
// Passos: baixa o banco agora, confere a proposta, grava só os documentos que mudam (versão + 1 em cada
// questão ou Aprender alterado), baixa de novo para conferir, regrava esses documentos em historico/,
// move a proposta (e o parecer <proposta>.parecer.md) para propostas/publicadas/ e faz um commit. O push fica com quem publicou.
const fs = require("fs");
const path = require("path");
const { spawn, execSync, execFileSync } = require("child_process");
const { documentos } = require("../tests/lib/banco.js");
const proposta = require("../tests/lib/proposta.js");
const historico = require("./historico.js");

const args = process.argv.slice(2);
const arquivo = args.find((arg) => !arg.startsWith("--"));
const simular = args.includes("--simular");
const forcar = args.includes("--forcar");
const raiz = path.join(__dirname, "..");
const base = "projects/decola-enem/databases/(default)/documents";
if (!arquivo) {
  console.log("Uso: node firebase/publicar.js propostas/<arquivo>.json [--simular] [--forcar]");
  process.exit(1);
}

// ---------- Formato do Firestore ----------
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
const ordenar = (v) => (Array.isArray(v) ? v.map(ordenar) : v && typeof v === "object" ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, ordenar(v[k])])) : v);
const igual = (a, b) => JSON.stringify(ordenar(a)) === JSON.stringify(ordenar(b));
const semControle = ({ status, versao, editadaPor, atualizadaEm, chavesAntigas, ...resto }) => resto;

// ---------- O que muda ----------
const lida = proposta.ler(arquivo);
const antes = documentos({ atualizar: true });
const erros = proposta.conferir(antes, lida, { forcar });
if (erros.length) {
  console.log(`A proposta tem ${erros.length} erro(s):\n  ${erros.join("\n  ")}`);
  process.exit(1);
}
const agora = new Date().toISOString();
const { docs: depois, tocados } = proposta.aplicar(antes, lida, agora);
const resumo = [];
// Questão ou Aprender alterado ganha versão nova e a marca do agente; o que ficou igual mantém o controle antigo.
const marcar = (novo, antigo, nome) => {
  if (!antigo) { resumo.push(`novo: ${nome}`); return { ...novo, versao: 1, editadaPor: "agente", atualizadaEm: agora }; }
  if (igual(semControle(novo), semControle(antigo))) return antigo;
  resumo.push(`alterado: ${nome} (versão ${antigo.versao + 1})`);
  return { ...novo, versao: antigo.versao + 1, editadaPor: "agente", atualizadaEm: agora };
};
for (const caminho of tocados) {
  if (caminho.startsWith("questoes/")) {
    for (const codigo of Object.keys(lida.questoes).filter((c) => caminho === `questoes/${c.slice(0, 6)}`)) {
      depois[caminho].questoes[codigo] = marcar(depois[caminho].questoes[codigo], antes[caminho]?.questoes[codigo], `questão ${codigo}`);
    }
    for (const codigo of lida.desativar.filter((c) => caminho === `questoes/${c.slice(0, 6)}`)) {
      const antiga = antes[caminho].questoes[codigo];
      if (antiga.status === "desativada") { depois[caminho].questoes[codigo] = antiga; continue; }
      resumo.push(`desativada: questão ${codigo} (versão ${antiga.versao + 1})`);
      depois[caminho].questoes[codigo] = { ...antiga, status: "desativada", versao: antiga.versao + 1, editadaPor: "agente", atualizadaEm: agora };
    }
  } else if (caminho.startsWith("aprender/")) {
    depois[caminho] = marcar(depois[caminho], antes[caminho], `Aprender ${caminho.split("/")[1]}`);
  } else if (!igual(depois[caminho], antes[caminho])) {
    resumo.push(`mapa: ${caminho} (${Object.keys(lida.itens[caminho.split("/")[1]] || {}).join(", ")})`);
  }
}
const mudados = tocados.filter((caminho) => !igual(depois[caminho], antes[caminho]));
console.log(`Proposta: ${lida.titulo || path.basename(arquivo)}`);
console.log(resumo.length ? `  ${resumo.join("\n  ")}` : "  nada muda no banco");
if (simular || !mudados.length) process.exit(0);

// ---------- Gravação (firebase mcp, com a conta conectada no programa do Firebase) ----------
const servidor = spawn(`firebase mcp --dir "${__dirname}" --tools firestore_add_document,firestore_update_document`, { shell: true, stdio: ["pipe", "pipe", "ignore"] });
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
  return { falhou: Boolean(error || result.isError), texto: error?.message || result.content.map((c) => c.text).join("\n") };
};
const encerrar = () => {
  if (process.platform === "win32") { try { execSync(`taskkill /pid ${servidor.pid} /t /f`, { stdio: "ignore" }); } catch { /* já encerrou */ } } else servidor.kill();
};

(async () => {
  await pedir("initialize", { protocolVersion: "2024-11-05", capabilities: {}, clientInfo: { name: "publicar", version: "2" } });
  servidor.stdin.write(JSON.stringify({ jsonrpc: "2.0", method: "notifications/initialized" }) + "\n");
  for (const caminho of mudados) {
    const [colecao, id] = caminho.split("/");
    const r = antes[caminho]
      ? await chamar("firestore_update_document", { document: { name: `${base}/${caminho}`, fields: campos(depois[caminho]) } })
      : await chamar("firestore_add_document", { parent: base, collectionId: colecao, documentId: id, document: { fields: campos(depois[caminho]) } });
    if (r.falhou) throw new Error(`Falhou ao gravar ${caminho}: ${r.texto.slice(0, 300)}`);
    console.log(`  gravado: ${caminho}`);
  }
})().then(() => {
  encerrar();
  // Confere no banco, registra no histórico e faz o commit.
  const conferido = documentos({ atualizar: true });
  const diferentes = mudados.filter((caminho) => !igual(conferido[caminho], depois[caminho]));
  if (diferentes.length) throw new Error(`O banco não ficou como esperado em: ${diferentes.join(", ")}`);
  const gravados = historico.gravar(conferido, mudados);
  const destino = path.join(raiz, "propostas", "publicadas", path.basename(arquivo));
  fs.mkdirSync(path.dirname(destino), { recursive: true });
  fs.writeFileSync(destino, JSON.stringify({ ...lida, publicadaEm: agora }, null, 2) + "\n");
  if (path.resolve(arquivo) !== destino) fs.rmSync(path.resolve(arquivo));
  // O commit leva só o histórico, a proposta publicada e a remoção da original, mesmo que haja outras mudanças.
  const git = (...comando) => execFileSync("git", comando, { cwd: raiz, encoding: "utf8", stdio: ["ignore", "pipe", "inherit"] });
  const relativo = (caminho) => path.relative(raiz, caminho).replace(/\\/g, "/");
  const caminhos = [...gravados, relativo(destino)];
  if (git("ls-files", "--", relativo(path.resolve(arquivo))).trim()) caminhos.push(relativo(path.resolve(arquivo)));
  // O parecer do Revisor (<proposta>.parecer.md) acompanha a proposta.
  const parecer = path.resolve(arquivo).replace(/\.json$/, ".parecer.md");
  if (fs.existsSync(parecer)) {
    const parecerDestino = path.join(path.dirname(destino), path.basename(parecer));
    if (parecer !== parecerDestino) {
      fs.renameSync(parecer, parecerDestino);
      if (git("ls-files", "--", relativo(parecer)).trim()) caminhos.push(relativo(parecer));
    }
    caminhos.push(relativo(parecerDestino));
  }
  git("add", "-A", "--", ...caminhos);
  git("commit", "-q", "-m", `Publica no banco: ${lida.titulo || path.basename(arquivo)}\n\n${resumo.join("\n")}`, "--", ...caminhos);
  console.log(`Publicado e registrado em historico/ (${gravados.length} arquivo(s)). Falta o git push.`);
  setTimeout(() => process.exit(0), 300);
}).catch((erro) => {
  encerrar();
  console.error(erro.message);
  console.error("Confira com: node firebase/historico.js --conferir");
  setTimeout(() => process.exit(1), 300);
});

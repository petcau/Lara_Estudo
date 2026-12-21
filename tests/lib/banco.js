// Baixa do Firestore (leitura pública, sem login) as coleções materias, questoes e aprender
// e guarda em tmp-revisao/banco.json (fora do git). A cópia vale 10 minutos.
// Uso direto: node tests/lib/banco.js   → baixa de novo agora
// Nos scripts: require("./banco.js").documentos() → { "questoes/mat044": {...}, ... }
//              require("./banco.js").documentos({ atualizar: true }) → sem usar a cópia
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const arquivo = path.join(__dirname, "..", "..", "tmp-revisao", "banco.json");
const BASE = "https://firestore.googleapis.com/v1/projects/decola-enem/databases/(default)/documents";
const VALIDADE = 10 * 60 * 1000;

const simples = (valor) => {
  if (valor.mapValue) return campos(valor.mapValue.fields);
  if (valor.arrayValue) return (valor.arrayValue.values || []).map(simples);
  if ("integerValue" in valor) return Number(valor.integerValue);
  return Object.values(valor)[0];
};
const campos = (lista = {}) => Object.fromEntries(Object.entries(lista).map(([nome, valor]) => [nome, simples(valor)]));

async function baixar() {
  const docs = {};
  for (const colecao of ["materias", "questoes", "aprender"]) {
    let pagina = "";
    do {
      const resposta = await fetch(`${BASE}/${colecao}?pageSize=300${pagina && `&pageToken=${encodeURIComponent(pagina)}`}`);
      if (!resposta.ok) throw new Error(`Banco respondeu ${resposta.status} em ${colecao}`);
      const parte = await resposta.json();
      (parte.documents || []).forEach((doc) => { docs[`${colecao}/${doc.name.split("/").pop()}`] = campos(doc.fields); });
      pagina = parte.nextPageToken || "";
    } while (pagina);
  }
  fs.mkdirSync(path.dirname(arquivo), { recursive: true });
  fs.writeFileSync(arquivo, JSON.stringify(docs));
}

// atualizar: true baixa de novo agora, sem usar a cópia (firebase/publicar.js usa assim).
function documentos({ atualizar = false } = {}) {
  const recente = !atualizar && fs.existsSync(arquivo) && Date.now() - fs.statSync(arquivo).mtimeMs < VALIDADE;
  if (!recente) execFileSync(process.execPath, [__filename], { stdio: "inherit" });
  return JSON.parse(fs.readFileSync(arquivo, "utf8"));
}

module.exports = { documentos };
if (require.main === module) baixar().catch((erro) => { console.error(`Não foi possível baixar o banco: ${erro.message}`); process.exit(1); });

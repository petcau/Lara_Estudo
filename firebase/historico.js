// Cópia do banco no Git, em historico/<coleção>/<documento>.json: o histórico das publicações.
// Cada publicação (firebase/publicar.js) regrava os documentos que mudou e faz um commit;
// para ver ou desfazer uma versão, use o histórico do Git desses arquivos.
// Uso:
//   node firebase/historico.js             → regrava a cópia inteira a partir do banco
//   node firebase/historico.js --conferir  → compara a cópia com o banco (mostra mudanças feitas direto no console)
// Os arquivos são só registro: o site e os testes leem o banco, não esta pasta.
const fs = require("fs");
const path = require("path");
const { documentos } = require("../tests/lib/banco.js");

const pasta = path.join(__dirname, "..", "historico");
const ordenar = (valor) => (Array.isArray(valor) ? valor.map(ordenar)
  : valor && typeof valor === "object" ? Object.fromEntries(Object.keys(valor).sort().map((chave) => [chave, ordenar(valor[chave])])) : valor);
const texto = (doc) => JSON.stringify(ordenar(doc), null, 2) + "\n";
const arquivo = (caminho) => path.join(pasta, `${caminho}.json`);

// Grava os documentos indicados (todos, se nenhum for indicado). Devolve os arquivos gravados.
function gravar(docs, caminhos = Object.keys(docs)) {
  return caminhos.map((caminho) => {
    fs.mkdirSync(path.dirname(arquivo(caminho)), { recursive: true });
    fs.writeFileSync(arquivo(caminho), texto(docs[caminho]));
    return path.relative(path.join(__dirname, ".."), arquivo(caminho)).replace(/\\/g, "/");
  });
}

// Documentos em que o banco e a cópia diferem.
function diferencas(docs) {
  const naCopia = fs.existsSync(pasta)
    ? fs.readdirSync(pasta, { recursive: true }).map(String).filter((nome) => nome.endsWith(".json")).map((nome) => nome.replace(/\\/g, "/").replace(/\.json$/, ""))
    : [];
  const todos = new Set([...Object.keys(docs), ...naCopia]);
  return [...todos].filter((caminho) => !docs[caminho] || !fs.existsSync(arquivo(caminho)) || fs.readFileSync(arquivo(caminho), "utf8").replace(/\r\n/g, "\n") !== texto(docs[caminho])).sort();
}

module.exports = { gravar, diferencas };
if (require.main === module) {
  const docs = documentos({ atualizar: true });
  if (process.argv.includes("--conferir")) {
    const lista = diferencas(docs);
    console.log(lista.length ? `Diferentes do banco (${lista.length}):\n  ${lista.join("\n  ")}` : `Cópia igual ao banco (${Object.keys(docs).length} documentos).`);
    process.exitCode = lista.length ? 1 : 0;
  } else {
    console.log(`${gravar(docs).length} documentos gravados em historico/.`);
  }
}

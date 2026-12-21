// Gera códigos novos, que não existem no banco nem nas propostas de propostas/.
// Uso:
//   node firebase/novo-codigo.js questao mat044 [quantidade]  → mat044 + 5 dígitos
//   node firebase/novo-codigo.js aprender mat [quantidade]    → mat + 8 dígitos
//   node firebase/novo-codigo.js texto mat [quantidade]       → mat + 8 dígitos (texto-base)
//   node firebase/novo-codigo.js item mat [quantidade]        → mat + 8 dígitos (capítulo ou conteúdo)
//   node firebase/novo-codigo.js assunto mat [quantidade]     → mat + próximo número livre (mat090)
// Os códigos nunca mudam e nunca são reaproveitados. Como várias IAs trabalham ao mesmo tempo,
// firebase/publicar.js confere de novo, na hora de publicar, que o código ainda está livre.
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { documentos } = require("../tests/lib/banco.js");

const [tipo, base, quantidade = "1"] = process.argv.slice(2);
const formatos = { questao: /^[a-z]{3}\d{3}$/, aprender: /^[a-z]{3}$/, texto: /^[a-z]{3}$/, item: /^[a-z]{3}$/, assunto: /^[a-z]{3}$/ };
if (!formatos[tipo] || !formatos[tipo].test(base || "")) {
  console.log("Uso: node firebase/novo-codigo.js questao <assunto> | aprender|texto|item|assunto <matéria> [quantidade]");
  process.exit(1);
}

// Todo texto do banco e das propostas: um código já usado aparece em algum lugar como chave ou valor.
const usados = new Set();
const recolher = (valor) => {
  if (typeof valor === "string") usados.add(valor);
  else if (valor && typeof valor === "object") for (const [chave, item] of Object.entries(valor)) { usados.add(chave); recolher(item); }
};
const docs = documentos({ atualizar: true });
recolher(docs);
for (const caminho of Object.keys(docs)) usados.add(caminho.split("/")[1]);
const pasta = path.join(__dirname, "..", "propostas");
if (fs.existsSync(pasta)) {
  for (const arquivo of fs.readdirSync(pasta, { recursive: true }).filter((nome) => String(nome).endsWith(".json"))) {
    recolher(JSON.parse(fs.readFileSync(path.join(pasta, String(arquivo)), "utf8")));
  }
}

const novos = [];
if (tipo === "assunto") {
  let maior = Math.max(0, ...[...usados].filter((codigo) => new RegExp(`^${base}\\d{3}$`).test(codigo)).map((codigo) => Number(codigo.slice(3))));
  for (let i = 0; i < Number(quantidade); i++) novos.push(`${base}${String(++maior).padStart(3, "0")}`);
} else {
  const digitos = tipo === "questao" ? 5 : 8;
  while (novos.length < Number(quantidade)) {
    const codigo = base + String(crypto.randomInt(10 ** digitos)).padStart(digitos, "0");
    if (!usados.has(codigo) && !novos.includes(codigo)) novos.push(codigo);
  }
}
console.log(novos.join("\n"));

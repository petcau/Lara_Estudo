/* Decola ENEM — liga a Plataforma de Voo ao Firestore (projeto decola-enem).
   No site publicado, as questões e o Aprender vêm do banco. Se ele não responder, valem os arquivos do site.
   Aberto no computador (arquivo ou localhost), usa os arquivos, para testar antes de publicar no banco.
   Para escolher: portal.html?dados=banco ou portal.html?dados=arquivos.
   Os scripts marcados com data-depois-do-banco só começam quando as questões estão prontas. */
(() => {
  if (typeof location === "undefined" || typeof perguntas === "undefined") return;

  const BASE = "https://firestore.googleapis.com/v1/projects/decola-enem/databases/(default)/documents";
  const LETRAS = ["A", "B", "C", "D", "E"];
  const MATERIA = "Geometria — 8º ano";
  const CACHE = "decola-banco-v1";
  const VALIDADE = 10 * 60 * 1000;
  const ESPERA = 5000;
  const TEXTO_MICRO = "Resolva esta microquestão. Ela serve apenas para treinar e não altera sua pontuação ou seu progresso.";

  const pedido = new URLSearchParams(location.search).get("dados");
  const local = location.protocol === "file:" || ["localhost", "127.0.0.1"].includes(location.hostname);
  const usarBanco = pedido ? pedido === "banco" : !local;
  const estado = window.decolaBanco = { origem: "arquivos", guias: new Map(), carregarGuia: null };

  const simples = (valor) => {
    if (valor.mapValue) return campos(valor.mapValue.fields);
    if (valor.arrayValue) return (valor.arrayValue.values || []).map(simples);
    if ("integerValue" in valor) return Number(valor.integerValue);
    return Object.values(valor)[0];
  };
  const campos = (lista = {}) => Object.fromEntries(Object.entries(lista).map(([nome, valor]) => [nome, simples(valor)]));

  async function buscar(caminho) {
    const controle = new AbortController();
    const limite = setTimeout(() => controle.abort(), ESPERA);
    try {
      const resposta = await fetch(`${BASE}/${caminho}`, { signal: controle.signal });
      if (!resposta.ok) throw new Error(`Banco respondeu ${resposta.status}`);
      return await resposta.json();
    } finally {
      clearTimeout(limite);
    }
  }

  function lerCache() {
    try {
      const guardado = JSON.parse(sessionStorage.getItem(CACHE));
      return guardado && Date.now() - guardado.em < VALIDADE ? guardado.docs : null;
    } catch { return null; }
  }

  async function buscarQuestoes() {
    const guardado = lerCache();
    if (guardado) return guardado;
    const docs = {};
    let pagina = "";
    do {
      const parte = await buscar(`questoes?pageSize=100${pagina && `&pageToken=${encodeURIComponent(pagina)}`}`);
      (parte.documents || []).forEach((doc) => { docs[doc.name.split("/").pop()] = campos(doc.fields); });
      pagina = parte.nextPageToken || "";
    } while (pagina);
    try { sessionStorage.setItem(CACHE, JSON.stringify({ em: Date.now(), docs })); } catch { /* sem espaço: busca de novo na próxima página */ }
    return docs;
  }

  // Passa a questão do banco para o formato que a Plataforma já usa.
  function converter(codigo, dados, textos, atual, vizinha) {
    const alternativas = LETRAS.filter((letra) => letra in dados.alternativas).map((letra) => dados.alternativas[letra]);
    const correta = LETRAS.indexOf(dados.correta);
    const passos = (dados.resolucao || []).map((passo) => ({ ...passo }));
    if (passos.length) Object.assign(passos[passos.length - 1], { final: true, answer: alternativas[correta] });
    const questao = {
      ...(atual || { id: codigo, materia: MATERIA, capitulo: vizinha?.capitulo || "Matemática", conteudo: vizinha?.conteudo || "Outros conteúdos", pagina: "Prova Final" }),
      codigo,
      aprender: dados.aprender,
      chaves: dados.chavesAntigas,
      dificuldade: dados.nivel,
      tipos: dados.tipos || [],
      tipo: (dados.tipos || []).find((tipo) => tipo === "Conceitos" || tipo === "Cálculos") || atual?.tipo,
      pergunta: dados.enunciado,
      alternativas,
      correta,
      explicacao: dados.explicacao,
      passosResolucao: passos,
    };
    if (dados.texto && textos?.[dados.texto]) questao.textoBase = textos[dados.texto].texto;
    if (dados.figura?.origem === "questao") questao.diagrama = { tipo: dados.figura.tipo, ...dados.figura.dados };
    else {
      delete questao.diagrama;
      if (dados.figura) questao.visualGeometria = dados.figura.tipo;
      else delete questao.visualGeometria;
    }
    return questao;
  }

  function aplicar(docs) {
    const atuais = new Map(perguntas.map((questao, ordem) => [questao.id || questao.pergunta, { questao, ordem }]));
    const lista = [];
    Object.values(docs).forEach((doc) => {
      const publicadas = Object.entries(doc.questoes || {}).filter(([, dados]) => dados.status === "publicada");
      const achar = (dados) => atuais.get(dados.chavesAntigas?.prova);
      const vizinha = publicadas.map(([, dados]) => achar(dados)?.questao).find(Boolean);
      publicadas.forEach(([codigo, dados]) => {
        const atual = achar(dados);
        lista.push({ ordem: atual?.ordem ?? Infinity, questao: converter(codigo, dados, doc.textos, atual?.questao, vizinha) });
      });
    });
    if (!lista.length) throw new Error("Banco sem questões");
    lista.sort((a, b) => (a.ordem === b.ordem ? 0 : a.ordem - b.ordem));
    perguntas.splice(0, perguntas.length, ...lista.map((item) => item.questao));
  }

  // Passa os cards do Aprender para as seções que a tela atual mostra.
  function converterGuia(doc, atual) {
    const cards = doc.cards || [];
    const caminho = cards.find((card) => card.tipo === "esquema" && card.modelo === "etapas");
    const quadro = cards.find((card) => card.tipo === "esquema" && card.modelo === "comparacao");
    const tons = { ideia: "roxo", pratica: "verde", explicacao: "azul", armadilha: "amarelo" };
    const secoes = cards.filter((card) => card.tipo === "texto" || card.tipo === "questao").map((card) => {
      const secao = { titulo: card.titulo, tom: tons[card.papel], texto: card.tipo === "questao" ? TEXTO_MICRO : card.texto };
      if (card.destaque) secao.termos = [card.destaque];
      if (card.tipo === "questao") {
        const letras = LETRAS.filter((letra) => letra in card.alternativas);
        secao.microquestao = {
          pergunta: card.pergunta,
          alternativas: letras.map((letra) => card.alternativas[letra]),
          correta: letras.indexOf(card.correta),
          feedbackCorreto: card.feedbackCorreto,
          feedbackErro: card.feedbackErro,
        };
      }
      return secao;
    });
    return {
      titulo: doc.titulo,
      introducao: caminho?.texto || "",
      diagrama: (caminho?.itens || []).map((item) => item.titulo),
      secoes,
      conceitos: [],
      visual: cards[0]?.apoio?.figura?.tipo || atual?.visual,
      quadro: (quadro?.itens || []).map((item, i) => ({ ...item, ...(atual?.quadro?.[i]?.tom ? { tom: atual.quadro[i].tom } : {}) })),
    };
  }

  // Cada Aprender é buscado só quando o estudante abre. Se falhar, vale o do site.
  async function carregarGuia(questao) {
    if (!questao.aprender || estado.guias.has(questao.aprender)) return;
    try {
      const doc = campos((await buscar(`aprender/${questao.aprender}`)).fields);
      if (doc.status === "publicada") estado.guias.set(questao.aprender, converterGuia(doc, obterGuiaAprender(questao)));
    } catch (erro) {
      console.warn("Aprender: usando o arquivo do site.", erro.message);
    }
  }

  function iniciarPlataforma() {
    document.querySelectorAll("script[data-depois-do-banco]").forEach((marcado) => {
      const script = document.createElement("script");
      script.src = marcado.getAttribute("src");
      script.async = false;
      document.body.appendChild(script);
    });
  }

  async function preparar() {
    if (!usarBanco) return;
    try {
      aplicar(await buscarQuestoes());
      estado.origem = "banco";
      estado.carregarGuia = carregarGuia;
    } catch (erro) {
      console.warn("Questões: usando os arquivos do site.", erro.message);
    }
  }

  const pronto = document.readyState === "loading"
    ? new Promise((ok) => document.addEventListener("DOMContentLoaded", ok, { once: true }))
    : Promise.resolve();
  Promise.all([preparar(), pronto]).then(iniciarPlataforma);
})();

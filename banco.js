/* Decola ENEM — a Plataforma de Voo e a página Estrutura leem tudo do Firestore (projeto decola-enem):
   mapa de matérias, questões e Aprender. O site não carrega arquivos de questões.
   A última cópia baixada fica no navegador: vale por 10 minutos e serve de reserva se o banco não responder.
   Os testes (tests/) entregam os documentos prontos em window.DECOLA_DOCS; aí tudo é montado na hora, sem esperar.
   Os scripts marcados com data-depois-do-banco só começam quando as questões estão prontas. */
var perguntas = [];
window.decolaBanco = (() => {
  const BASE = "https://firestore.googleapis.com/v1/projects/decola-enem/databases/(default)/documents";
  const LETRAS = ["A", "B", "C", "D", "E"];
  const NIVEIS = ["Fácil", "Médio", "Difícil"];
  const COPIA = "decola-banco-v3";
  const VALIDADE = 10 * 60 * 1000;
  const ESPERA = 10000;
  const TEXTO_MICRO = "Resolva esta microquestão. Ela serve apenas para treinar e não altera sua pontuação ou seu progresso.";
  const estado = { materias: [], areas: [], mapas: {}, guias: new Map(), carregarGuia };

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

  async function buscarColecao(nome) {
    const docs = {};
    let pagina = "";
    do {
      const parte = await buscar(`${nome}?pageSize=100${pagina && `&pageToken=${encodeURIComponent(pagina)}`}`);
      (parte.documents || []).forEach((doc) => { docs[doc.name.split("/").pop()] = campos(doc.fields); });
      pagina = parte.nextPageToken || "";
    } while (pagina);
    return docs;
  }

  // Documentos entregues pelos testes, no formato { "questoes/mat044": {...} }.
  function docsDeTeste() {
    const separar = (nome) => Object.fromEntries(Object.entries(window.DECOLA_DOCS)
      .filter(([caminho]) => caminho.startsWith(`${nome}/`)).map(([caminho, doc]) => [caminho.split("/")[1], doc]));
    return { materias: separar("materias"), questoes: separar("questoes") };
  }

  async function buscarConteudo() {
    let copia = null;
    try { localStorage.removeItem("decola-banco-v2"); } catch { /* sem acesso ao navegador: segue */ }
    try { copia = JSON.parse(localStorage.getItem(COPIA)); } catch { /* cópia inválida: busca de novo */ }
    if (copia && Date.now() - copia.em < VALIDADE) return copia;
    try {
      const [materias, questoes] = await Promise.all([buscarColecao("materias"), buscarColecao("questoes")]);
      if (!Object.keys(questoes).length) throw new Error("Banco sem questões");
      const novo = { em: Date.now(), materias, questoes };
      try { localStorage.setItem(COPIA, JSON.stringify(novo)); } catch { /* sem espaço: segue sem cópia */ }
      return novo;
    } catch (erro) {
      if (!copia) throw erro;
      console.warn("Banco indisponível: usando a última cópia.", erro.message);
      return copia;
    }
  }

  // Capítulos → conteúdos → assuntos, na ordem definida no banco.
  function montarMapa(materia) {
    const itens = Object.entries(materia.itens || {}).filter(([, item]) => item.ativo);
    const filhos = (pai, tipo) => itens.filter(([, item]) => item.pai === pai && item.tipo === tipo)
      .sort(([, a], [, b]) => a.ordem - b.ordem);
    return (raiz) => filhos(raiz, "capitulo").map(([capitulo, { nome }]) => ({
      nome,
      conteudos: filhos(capitulo, "conteudo").map(([conteudo, item]) => ({
        nome: item.nome,
        assuntos: filhos(conteudo, "assunto").map(([codigo, assunto]) => ({ codigo, nome: assunto.nome })),
      })),
    }));
  }

  function converterQuestao(codigo, dados, textos, lugar) {
    const alternativas = LETRAS.filter((letra) => letra in dados.alternativas).map((letra) => dados.alternativas[letra]);
    const correta = LETRAS.indexOf(dados.correta);
    const passos = (dados.resolucao || []).map((passo) => ({ ...passo }));
    if (passos.length) Object.assign(passos[passos.length - 1], { final: true, answer: alternativas[correta] });
    const questao = {
      id: codigo,
      ...lugar,
      aprender: dados.aprender,
      chaves: dados.chavesAntigas,
      dificuldade: dados.nivel,
      tipos: dados.tipos || [],
      tipo: (dados.tipos || []).find((tipo) => tipo === "Conceitos" || tipo === "Cálculos"),
      pergunta: dados.enunciado,
      alternativas,
      correta,
      explicacao: dados.explicacao,
      passosResolucao: passos,
    };
    if (dados.texto && textos?.[dados.texto]) questao.textoBase = textos[dados.texto].texto;
    if (dados.figura?.origem === "questao") questao.diagrama = { tipo: dados.figura.tipo, ...dados.figura.dados };
    else if (dados.figura) questao.visualGeometria = dados.figura.tipo;
    return questao;
  }

  function aplicar({ materias, questoes }) {
    Object.entries(materias).filter(([, materia]) => materia.ativo).sort(([, a], [, b]) => a.ordem - b.ordem).forEach(([sigla, materia]) => {
      const mapa = montarMapa(materia)(sigla);
      estado.mapas[materia.nome] = mapa;
      estado.materias.push({ sigla, nome: materia.nome, area: materia.area, capitulos: mapa });
      const area = estado.areas.find((item) => item.nome === materia.area);
      if (area) area.materias.push(materia.nome);
      else estado.areas.push({ nome: materia.area, materias: [materia.nome] });
      mapa.forEach((capitulo) => capitulo.conteudos.forEach((conteudo) => conteudo.assuntos.forEach((assunto) => {
        const doc = questoes[assunto.codigo];
        const lugar = { materia: materia.nome, capitulo: capitulo.nome, conteudo: conteudo.nome, assunto: assunto.nome };
        perguntas.push(...Object.entries(doc?.questoes || {})
          .filter(([, dados]) => dados.status === "publicada")
          .sort(([a, x], [b, y]) => NIVEIS.indexOf(x.nivel) - NIVEIS.indexOf(y.nivel) || a.localeCompare(b))
          .map(([codigo, dados]) => converterQuestao(codigo, dados, doc.textos, lugar)));
      })));
    });
  }

  // Passa os cards do Aprender para as seções que a tela atual mostra.
  function converterGuia(doc) {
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
      visual: cards[0]?.apoio?.figura?.tipo,
      quadro: quadro?.itens || [],
    };
  }

  // Cada Aprender é buscado só quando o estudante abre. Sem resposta do banco, o guia fica de fora do mapa.
  async function carregarGuia(questao) {
    if (!questao.aprender || estado.guias.has(questao.aprender)) return;
    try {
      const doc = campos((await buscar(`aprender/${questao.aprender}`)).fields);
      if (doc.status === "publicada") estado.guias.set(questao.aprender, converterGuia(doc));
    } catch (erro) {
      console.warn("Aprender indisponível.", erro.message);
    }
  }

  function iniciarPlataforma() {
    return Promise.all([...document.querySelectorAll("script[data-depois-do-banco]")].map((marcado) => new Promise((pronto) => {
      const script = document.createElement("script");
      script.src = marcado.getAttribute("src");
      script.async = false;
      script.onload = script.onerror = pronto;
      document.body.appendChild(script);
    })));
  }

  function avisarFalha() {
    const naEstrutura = document.querySelector("#est-resultado");
    const aviso = document.createElement("div");
    aviso.className = "banco-aviso";
    aviso.setAttribute("role", "alert");
    aviso.innerHTML = `<strong>Não foi possível carregar ${naEstrutura ? "a estrutura" : "as questões"}.</strong><p>Confira sua conexão e tente de novo.${naEstrutura ? "" : " Suas provas salvas continuam neste navegador."}</p><button type="button" class="primary-button">Tentar de novo</button>`;
    aviso.querySelector("button").addEventListener("click", () => location.reload());
    (naEstrutura || document.querySelector("#portal-subjects"))?.replaceChildren(aviso);
    const situacao = document.querySelector("#material-status");
    if (situacao) situacao.textContent = "Questões indisponíveis agora";
  }

  async function preparar() {
    let falhou = false;
    try {
      aplicar(window.DECOLA_DOCS ? docsDeTeste() : await buscarConteudo());
      if (window.DECOLA_DOCS) {
        Object.entries(window.DECOLA_DOCS).filter(([caminho]) => caminho.startsWith("aprender/"))
          .forEach(([caminho, doc]) => estado.guias.set(caminho.split("/")[1], converterGuia(doc)));
      }
    } catch (erro) {
      falhou = true;
      console.warn("Questões indisponíveis.", erro.message);
    }
    if (document.readyState === "loading") await new Promise((ok) => document.addEventListener("DOMContentLoaded", ok, { once: true }));
    await iniciarPlataforma();
    if (falhou) avisarFalha();
    estado.pronto = true;
  }

  preparar();
  return estado;
})();

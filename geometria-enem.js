/* Estrutura de Geometria para o ENEM (Matriz de Referência do INEP: competências 2 e 3).
   Reorganiza as questões de geometria em capítulos e assuntos do ENEM. A classificação original
   do livro fica em capituloLivro/conteudoLivro, usada pelo APRENDER e pelo histórico de desempenho. */
(() => {
  const MATERIA = "Geometria — 8º ano";

  const estrutura = [
    { nome: "Capítulo 1 — Ângulos, retas e construções", assuntos: [
      { chave: "angulos-retas", nome: "Ângulos e retas paralelas cortadas por transversal" },
      { chave: "construcoes", nome: "Construções com régua e compasso" },
    ] },
    { nome: "Capítulo 2 — Triângulos", assuntos: [
      { chave: "tri-classificacao", nome: "Classificação e condição de existência" },
      { chave: "tri-angulos", nome: "Soma dos ângulos e ângulo externo" },
      { chave: "tri-isosceles", nome: "Triângulos isósceles e equiláteros" },
      { chave: "tri-congruencia", nome: "Congruência de triângulos" },
      { chave: "tri-pontos", nome: "Mediana, bissetriz, altura, mediatriz e pontos notáveis" },
    ] },
    { nome: "Capítulo 3 — Semelhança e Teorema de Tales", assuntos: [
      { chave: "tales", nome: "Teorema de Tales" },
      { chave: "semelhanca", nome: "Semelhança de triângulos" },
      { chave: "escalas", nome: "Escalas: mapas, plantas e maquetes" },
    ] },
    { nome: "Capítulo 4 — Triângulo retângulo e trigonometria", assuntos: [
      { chave: "pitagoras", nome: "Teorema de Pitágoras" },
      { chave: "trigonometria", nome: "Seno, cosseno e tangente" },
    ] },
    { nome: "Capítulo 5 — Quadriláteros e polígonos", assuntos: [
      { chave: "quadrilateros", nome: "Quadriláteros: propriedades e ângulos" },
      { chave: "poligonos-classificacao", nome: "Polígonos: nomes e classificação" },
      { chave: "poligonos-angulos", nome: "Polígonos: ângulos e diagonais" },
    ] },
    { nome: "Capítulo 6 — Circunferência e círculo", assuntos: [
      { chave: "circulo", nome: "Área do círculo e comprimento da circunferência" },
      { chave: "circunferencia-angulos", nome: "Ângulo central e ângulo inscrito" },
    ] },
    { nome: "Capítulo 7 — Áreas e perímetros", assuntos: [
      { chave: "area-triangulos", nome: "Área de triângulos" },
      { chave: "area-quadrilateros", nome: "Área e perímetro de quadriláteros" },
      { chave: "area-composta", nome: "Figuras compostas e comparação de áreas" },
    ] },
    { nome: "Capítulo 8 — Grandezas e medidas", assuntos: [
      { chave: "unidades", nome: "Unidades, conversões e capacidade" },
    ] },
    { nome: "Capítulo 9 — Geometria espacial", assuntos: [
      { chave: "volume-prismas", nome: "Volume de prismas e cubos" },
      { chave: "solidos", nome: "Pirâmide, cilindro, cone e esfera" },
      { chave: "planificacoes", nome: "Planificações, vistas e projeções" },
    ] },
    { nome: "Capítulo 10 — Localização e geometria analítica", assuntos: [
      { chave: "plano-cartesiano", nome: "Plano cartesiano e localização" },
      { chave: "reta", nome: "Distância entre pontos e equação da reta" },
    ] },
  ];

  // Assunto de cada questão (por id), definido pelo tema que a questão ensina.
  const classificacao = {
    "construcoes": {
      "geo-": [36, 67, 70, 75, 76],
      "geometry-material-": [79, 80],
    },
    "tri-classificacao": {
      "geo-": [1, 2, 3, 4, 7, 11, 12],
      "geometry-material-": [1, 2, 3, 4, 5, 21, 22, 23, 24, 25],
    },
    "tri-angulos": {
      "geo-": [5, 9, 16, 17],
      "geometry-material-": [6, 7, 26, 27, 28],
      "geometry-calculation-": [1, 2, 3, 4, 5, 6, 9, 10, 17, 18, 19],
    },
    "tri-isosceles": {
      "geo-": [14, 20, 33],
      "geometry-material-": [19, 20, 33, 34, 40],
      "geometry-calculation-": [15, 16, 20],
    },
    "tri-congruencia": {
      "geo-": [8, 13, 19],
      "geometry-material-": [8, 9, 10, 11, 12, 13, 14, 29, 30, 31, 32],
    },
    "tri-pontos": {
      "geo-": [21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 34, 35, 37, 38, 39, 40],
      "geometry-material-": [15, 16, 17, 18, 35, 36, 37, 38, 39],
      "geometry-calculation-": [21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40],
    },
    "quadrilateros": {
      "geo-": [41, 42, 43, 44, 45, 48, 53, 54, 55, 56],
      "geometry-material-": [41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71],
      "geometry-calculation-": [47, 48],
    },
    "poligonos-classificacao": {
      "geo-": [61, 62, 63, 73],
      "geometry-material-": [54, 55, 56],
    },
    "poligonos-angulos": {
      "geo-": [64, 65, 66, 68, 69, 71, 72, 74, 77, 78, 79, 80],
      "geometry-material-": [57, 58, 59, 60, 72, 73, 74, 75, 76, 77, 78],
      "geometry-calculation-": [61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80],
    },
    "circulo": {
      "geo-": [86, 92],
      "geometry-calculation-": [87, 88, 93, 94, 95, 96],
    },
    "area-triangulos": {
      "geo-": [6, 10, 15, 18],
      "geometry-calculation-": [7, 8, 11, 12, 13, 14],
    },
    "area-quadrilateros": {
      "geo-": [46, 47, 49, 50, 51, 52, 57, 58, 59, 60, 93],
      "geometry-calculation-": [41, 42, 43, 44, 45, 46, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60],
    },
    "area-composta": {
      "geo-": [94, 98, 100],
      "geometry-calculation-": [97, 98],
    },
    "unidades": {
      "geo-": [81, 82, 83, 84, 88, 90, 91, 96, 99],
      "geometry-calculation-": [99, 100],
    },
    "volume-prismas": {
      "geo-": [85, 87, 89, 95, 97],
      "geometry-calculation-": [81, 82, 83, 84, 85, 86, 89, 90, 91, 92],
    },
  };

  // Questões novas sem classificação seguem o capítulo do livro.
  const porCapituloLivro = {
    "Capítulo 8 — Triângulos": "tri-angulos",
    "Capítulo 9 — Segmentos e pontos notáveis nos triângulos": "tri-pontos",
    "Capítulo 10 — Quadriláteros": "quadrilateros",
    "Capítulo 12 — Polígonos": "poligonos-angulos",
    "Revisão complementar — Áreas, capacidade e volume": "unidades",
    "Aprofundamento — Relações e propriedades dos triângulos": "tri-pontos",
    "Aprofundamento — Quadriláteros e polígonos": "quadrilateros",
  };

  const assuntoPorId = {};
  Object.entries(classificacao).forEach(([chave, grupos]) => {
    Object.entries(grupos).forEach(([prefixo, numeros]) => {
      numeros.forEach((numero) => { assuntoPorId[prefixo + numero] = chave; });
    });
  });
  const localPorChave = {};
  estrutura.forEach((capitulo) => capitulo.assuntos.forEach((assunto) => {
    localPorChave[assunto.chave] = { capitulo: capitulo.nome, conteudo: assunto.nome };
  }));

  perguntas.forEach((questao) => {
    if (questao.materia !== MATERIA || questao.capituloLivro) return;
    const chave = assuntoPorId[questao.id || questao.aprenderId] || porCapituloLivro[questao.capitulo];
    const local = localPorChave[chave];
    if (!local) return;
    questao.capituloLivro = questao.capitulo;
    questao.conteudoLivro = questao.conteudo;
    questao.capitulo = local.capitulo;
    questao.conteudo = local.conteudo;
  });

  window.estruturaGeometriaEnem = estrutura;

  // O APRENDER foi escrito para a classificação do livro: continua recebendo ela.
  if (typeof obterGuiaAprender === "function") {
    const guiaOriginal = obterGuiaAprender;
    window.obterGuiaAprender = (questao) => (questao.conteudoLivro
      ? guiaOriginal({ ...questao, capitulo: questao.capituloLivro, conteudo: questao.conteudoLivro })
      : guiaOriginal(questao));
  }
})();

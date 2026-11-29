/* Estrutura de Geometria para o ENEM (Matriz de Referência do INEP: competências 2 e 3).
   Reorganiza as questões de geometria em capítulos e assuntos do ENEM. A classificação original
   do livro fica em capituloLivro/conteudoLivro, usada pelo APRENDER e pelo histórico de desempenho. */
(() => {
  const MATERIA = "Geometria — 8º ano";

  const estrutura = [
    { nome: "Capítulo 1 — Fundamentos da geometria plana", assuntos: [
      { chave: "f-retas", nome: "Ponto, reta, plano; posições relativas entre retas (paralelas, perpendiculares, concorrentes)" },
      { chave: "f-angulos", nome: "Ângulos: classificação, complementares e suplementares, opostos pelo vértice" },
      { chave: "f-construcoes", nome: "Construções geométricas de ângulos: perpendicular, bissetriz e 60° com régua e compasso" },
      { chave: "f-paralelas", nome: "Retas paralelas cortadas por uma transversal (alternos, correspondentes, colaterais)" },
      { chave: "f-simetria", nome: "Simetria: reflexão, rotação e translação" },
    ] },
    { nome: "Capítulo 2 — Triângulos", assuntos: [
      { chave: "t-classificacao", nome: "Classificação, condição de existência, soma dos ângulos internos, ângulo externo" },
      { chave: "t-congruencia", nome: "Congruência de triângulos (LLL, LAL, ALA, LAAo)" },
      { chave: "t-cevianas", nome: "Mediana, bissetriz, altura, mediatriz; baricentro, incentro, circuncentro e ortocentro" },
    ] },
    { nome: "Capítulo 3 — Semelhança e Teorema de Tales", assuntos: [
      { chave: "s-tales", nome: "Teorema de Tales (feixe de paralelas)" },
      { chave: "s-semelhanca", nome: "Semelhança de triângulos e razão de semelhança" },
      { chave: "s-escalas", nome: "Escalas: mapas, plantas e maquetes" },
      { chave: "s-razao", nome: "Razão entre áreas (k²) e entre volumes (k³)" },
    ] },
    { nome: "Capítulo 4 — Triângulo retângulo e trigonometria", assuntos: [
      { chave: "r-pitagoras", nome: "Teorema de Pitágoras e suas aplicações (rampas, escadas, diagonais)" },
      { chave: "r-metricas", nome: "Relações métricas no triângulo retângulo" },
      { chave: "r-trigonometria", nome: "Seno, cosseno e tangente; ângulos notáveis (30°, 45°, 60°)" },
      { chave: "r-leis", nome: "Leis dos senos e dos cossenos" },
    ] },
    { nome: "Capítulo 5 — Quadriláteros e polígonos", assuntos: [
      { chave: "q-quadrilateros", nome: "Paralelogramo, retângulo, losango, quadrado, trapézio" },
      { chave: "q-regulares", nome: "Polígonos regulares: ângulos internos e externos, diagonais" },
      { chave: "q-inscritos", nome: "Polígonos inscritos e circunscritos; ladrilhamento (pisos)" },
    ] },
    { nome: "Capítulo 6 — Circunferência e círculo", assuntos: [
      { chave: "c-elementos", nome: "Elementos: raio, diâmetro, corda, arco, tangente" },
      { chave: "c-angulos", nome: "Ângulo central e ângulo inscrito" },
      { chave: "c-medidas", nome: "Comprimento da circunferência; área do círculo, do setor e da coroa" },
    ] },
    { nome: "Capítulo 7 — Áreas e perímetros", assuntos: [
      { chave: "a-areas", nome: "Áreas de triângulos, quadriláteros e círculo" },
      { chave: "a-compostas", nome: "Figuras compostas e regiões sombreadas" },
      { chave: "a-cotidiano", nome: "Problemas do cotidiano: pisos, terrenos, pintura, custo por m²" },
    ] },
    { nome: "Capítulo 8 — Grandezas e medidas", assuntos: [
      { chave: "g-unidades", nome: "Unidades de comprimento, área, volume e capacidade; conversões" },
      { chave: "g-litro", nome: "Litro e dm³; massa, tempo e velocidade" },
      { chave: "g-precisao", nome: "Precisão de medidas e arredondamento" },
    ] },
    { nome: "Capítulo 9 — Geometria espacial", assuntos: [
      { chave: "e-poliedros", nome: "Poliedros: elementos, relação de Euler, planificações" },
      { chave: "e-prismas", nome: "Prismas e cubo: área total e volume" },
      { chave: "e-corpos", nome: "Pirâmides; cilindro; cone; esfera" },
      { chave: "e-troncos", nome: "Troncos e sólidos compostos; semelhança de sólidos" },
      { chave: "e-vistas", nome: "Vistas e projeções ortogonais" },
    ] },
    { nome: "Capítulo 10 — Localização e geometria analítica", assuntos: [
      { chave: "l-plano", nome: "Plano cartesiano, coordenadas, mapas e malhas; localização e deslocamento" },
      { chave: "l-distancia", nome: "Distância entre pontos; ponto médio" },
      { chave: "l-reta", nome: "Equação da reta, coeficiente angular, retas paralelas e perpendiculares" },
      { chave: "l-circunferencia", nome: "Equação da circunferência" },
    ] },
  ];

  // Assunto de cada questão (por id), definido pelo tema que a questão ensina.
  const classificacao = {
    "f-construcoes": {
      "geo-": [67, 70, 75, 76],
      "geometry-material-": [80],
    },
    "t-classificacao": {
      "geo-": [1, 2, 3, 4, 5, 7, 9, 11, 12, 14, 16, 17, 20, 33],
      "geometry-material-": [1, 2, 3, 4, 5, 6, 7, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 33, 34, 40],
      "geometry-calculation-": [1, 2, 3, 4, 5, 6, 9, 10, 15, 16, 17, 18, 19, 20],
    },
    "t-congruencia": {
      "geo-": [8, 13, 19],
      "geometry-material-": [8, 9, 10, 11, 12, 13, 14, 29, 30, 31, 32],
    },
    "t-cevianas": {
      "geo-": [21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 34, 35, 36, 37, 38, 39, 40],
      "geometry-material-": [15, 16, 17, 18, 35, 36, 37, 38, 39],
      "geometry-calculation-": [21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40],
    },
    "s-razao": {
      "geo-": [59],
    },
    "q-quadrilateros": {
      "geo-": [41, 42, 43, 44, 45, 48, 53, 54, 55, 56],
      "geometry-material-": [41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71],
      "geometry-calculation-": [47, 48],
    },
    "q-regulares": {
      "geo-": [61, 62, 63, 64, 65, 66, 69, 71, 72, 73, 74, 77, 78, 79, 80],
      "geometry-material-": [54, 55, 56, 57, 58, 59, 60, 72, 73, 74, 75, 76, 77, 78],
      "geometry-calculation-": [61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80],
    },
    "q-inscritos": {
      "geo-": [68],
      "geometry-material-": [79],
    },
    "c-medidas": {
      "geo-": [86, 92],
      "geometry-calculation-": [87, 88, 93, 94, 95, 96],
    },
    "a-areas": {
      "geo-": [6, 10, 15, 46, 47, 49, 50, 51, 52, 57, 58, 60, 100],
      "geometry-calculation-": [7, 8, 11, 12, 13, 14, 41, 42, 43, 44, 45, 46, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60],
    },
    "a-compostas": {
      "geo-": [98],
      "geometry-calculation-": [97],
    },
    "a-cotidiano": {
      "geo-": [18, 93, 94],
      "geometry-calculation-": [98],
    },
    "g-unidades": {
      "geo-": [81, 82, 84, 90, 96],
    },
    "g-litro": {
      "geo-": [83, 88, 91, 99],
      "geometry-calculation-": [99, 100],
    },
    "e-prismas": {
      "geo-": [85, 87, 89, 95, 97],
      "geometry-calculation-": [81, 82, 83, 84, 85, 86, 89, 90, 91, 92],
    },
  };

  // Questões novas sem classificação seguem o capítulo do livro.
  const porCapituloLivro = {
    "Capítulo 8 — Triângulos": "t-classificacao",
    "Capítulo 9 — Segmentos e pontos notáveis nos triângulos": "t-cevianas",
    "Capítulo 10 — Quadriláteros": "q-quadrilateros",
    "Capítulo 12 — Polígonos": "q-regulares",
    "Revisão complementar — Áreas, capacidade e volume": "a-areas",
    "Aprofundamento — Relações e propriedades dos triângulos": "t-cevianas",
    "Aprofundamento — Quadriláteros e polígonos": "q-quadrilateros",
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

  // Problemas: situações do cotidiano (terreno, sala, caixa, reservatório, piscina, parede…).
  // Uma questão pode ser Cálculos ou Conceitos e, ao mesmo tempo, Problemas.
  const problemas = new Set([
    "geo-18", "geo-81", "geo-82", "geo-88", "geo-89", "geo-90", "geo-91", "geo-93", "geo-94",
    "geo-95", "geo-97", "geo-98", "geo-99",
    "geometry-calculation-89", "geometry-calculation-90", "geometry-calculation-91", "geometry-calculation-92",
    "geometry-calculation-97", "geometry-calculation-98", "geometry-calculation-99", "geometry-calculation-100",
  ]);
  perguntas.forEach((questao) => {
    if (questao.materia !== MATERIA || !questao.tipo || questao.tipos) return;
    questao.tipos = [questao.tipo];
    if (problemas.has(questao.id || questao.aprenderId)) questao.tipos.push("Problemas");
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

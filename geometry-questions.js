let proximoGuiaGeometria = 1;

function inferirVisualGeometria(capitulo, pergunta) {
  const texto = `${pergunta}`.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

  if (capitulo.includes("Capítulo 8")) {
    if (texto.includes("area") || texto.includes("altura") || texto.includes("terreno")) return "triangulo-area";
    if (texto.includes("perimetro")) return "triangulo-perimetro";
    if (texto.includes("congru") || texto.includes("lll") || texto.includes("lal") || texto.includes("ala")) return "triangulo-congruencia";
    if (texto.includes("externo")) return "triangulo-externo";
    if (texto.includes("formar um triangulo") || texto.includes("quais medidas")) return "triangulo-existencia";
    if (texto.includes("isosceles")) return "triangulo-isosceles";
    if (texto.includes("angulo") || texto.includes("90°")) return "triangulo-angulos";
    return "triangulo-classificacao";
  }

  if (capitulo.includes("Capítulo 9")) {
    if (texto.includes("baricentro")) return "triangulo-baricentro";
    if (texto.includes("mediatriz") || texto.includes("circuncentro")) return "mediatriz";
    if (texto.includes("incentro") || texto.includes("ortocentro")) return "triangulo-centros";
    return "triangulo-segmentos";
  }

  if (capitulo.includes("Capítulo 10")) {
    if (texto.includes("trapezio")) return "trapezio";
    if (texto.includes("losango")) return "losango";
    if (texto.includes("angulo")) return "quadrilatero-angulos";
    if (texto.includes("area") || texto.includes("diagonal") || texto.includes("perimetro")) return "quadrilatero-area";
    if (texto.includes("quadrado")) return "quadrado-area";
    return "quadrilateros-tipos";
  }

  if (capitulo.includes("Capítulo 12")) {
    if (texto.includes("hexagono regular inscrito em uma circunferencia")) return "hexagono-inscrito";
    if (texto.includes("diagonal")) return "poligono-diagonais";
    if (texto.includes("convex")) return "poligono-convexidade";
    if (texto.includes("constru") || texto.includes("regua") || texto.includes("compasso")) return "construcao-angulos";
    if (texto.includes("angulo") || texto.includes("soma")) return "poligono-angulos";
    if (texto.includes("regular")) return "poligono-regular";
    return "poligonos-nomes";
  }

  if (texto.includes("circulo") || texto.includes("circunferencia")) return "circulo-area";
  if (texto.includes("porta") || texto.includes("parede") || texto.includes("terreno") || texto.includes("figura")) return "area-composta";
  if (texto.includes("volume") || texto.includes("caixa") || texto.includes("aquario") || texto.includes("piscina") || texto.includes("reservatorio")) return "volume-capacidade";
  if (texto.includes("quadrado")) return "quadrado-area";
  if (texto.includes("retangular") || texto.includes("retangulo") || texto.includes("area")) return "quadrilatero-area";
  return "unidades";
}

function inferirDiagramaGeometria(pergunta) {
  const texto = `${pergunta}`;
  const contem = (trecho) => texto.includes(trecho);

  if (contem("hexágono regular inscrito em uma circunferência")) return { tipo: "hexagono-inscrito", raio: "r", lado: "lado" };
  if (contem("unidade adequada para medir a área de uma sala")) return { tipo: "retangulo", base: "comprimento", altura: "largura", interno: "superfície da sala" };
  if (contem("unidade adequada para o volume de uma caixa")) return { tipo: "bloco", comprimento: "comprimento", largura: "largura", altura: "altura", preenchimento: "espaço ocupado" };
  if (contem("Um litro corresponde a")) return { tipo: "cubo", aresta: "1 dm", interno: "capacidade = ?" };
  if (contem("Um metro cúbico corresponde a")) return { tipo: "cubo", aresta: "1 m", interno: "capacidade = ?" };
  if (contem("fórmula do volume de um bloco retangular")) return { tipo: "bloco", comprimento: "comprimento", largura: "largura", altura: "altura", preenchimento: "volume = ?" };
  if (contem("área de um círculo de raio r")) return { tipo: "circulo-calculo", raio: "r" };
  if (contem("possui um ângulo de 90°")) return { tipo: "triangulo-angulos-calculo", angulos: ["90°", "45°", "45°"], forma: [90, 45, 45] };
  if (contem("todos os ângulos menores que 90°")) return { tipo: "triangulo-angulos-calculo", angulos: ["60°", "60°", "60°"], forma: [60, 60, 60] };
  if (contem("parte de um vértice e forma 90°")) return { tipo: "triangulo-altura", rotulo: "90°", nome: "?" };
  if (contem("Quais medidas podem formar um triângulo")) return { tipo: "triangulo-lados-calculo", lados: ["a", "b", "c"] };
  if (contem("50° e 60°")) return { tipo: "triangulo-angulos-calculo", angulos: ["50°", "60°", "x"], forma: [50, 60, 70] };
  if (contem("base de 12 cm e altura de 5 cm")) return { tipo: "triangulo-area", base: "12 cm", altura: "5 cm" };
  if (contem("45°, 45° e 90°")) return { tipo: "triangulo-angulos-calculo", angulos: ["45°", "90°", "45°"], forma: [45, 90, 45] };
  if (contem("ângulo do vértice de 40°")) return { tipo: "triangulo-isosceles", vertice: "40°", esquerda: "x", direita: "x" };
  if (contem("área de um triângulo é 36 cm²")) return { tipo: "triangulo-area", base: "9 cm", altura: "h = ?", area: "A = 36 cm²" };
  if (contem("medem x, 2x e 3x")) return { tipo: "triangulo-angulos-calculo", angulos: ["x", "2x", "3x"], forma: [30, 60, 90] };
  if (contem("área de 84 m² e altura de 12 m")) return { tipo: "triangulo-area", base: "b = ?", altura: "12 m", area: "A = 84 m²" };
  if (contem("perímetro de 32 cm e base de 10 cm")) return { tipo: "triangulo-isosceles", esquerda: "x", direita: "x", base: "10 cm", medidasLados: true, perimetro: "P = 32 cm" };
  if (contem("mediana chega a um lado de 14 cm")) return { tipo: "mediana", partes: ["x", "x"], total: "14 cm" };
  if (contem("bissetriz divide um ângulo de 80°")) return { tipo: "bissetriz", partes: ["x", "x"], total: "80°" };
  if (contem("Do vértice ao baricentro, uma mediana mede 10 cm")) return { tipo: "baricentro", vg: "10 cm", gm: "1 parte", total: "?" };
  if (contem("Uma mediana mede 18 cm")) return { tipo: "baricentro", vg: "2 partes", gm: "x", total: "18 cm" };
  if (contem("retângulo mede 8 cm por 5 cm")) return { tipo: "retangulo", base: "8 cm", altura: "5 cm" };
  if (contem("quadrado possui lado de 7 cm")) return { tipo: "quadrado", lado: "7 cm" };
  if (contem("losango tem diagonais de 10 cm e 6 cm")) return { tipo: "losango-calculo", diagonalMaior: "10 cm", diagonalMenor: "6 cm" };
  if (contem("trapézio tem bases 10 cm e 6 cm e altura 4 cm")) return { tipo: "trapezio-calculo", baseMaior: "10 cm", baseMenor: "6 cm", altura: "4 cm" };
  if (contem("80°, 90° e 100°")) return { tipo: "quadrilatero-quatro-angulos", angulos: ["80°", "90°", "100°", "x"], forma: [80, 90, 100, 90] };
  if (contem("área de 72 cm², bases de 10 cm e 14 cm")) return { tipo: "trapezio-calculo", baseMaior: "14 cm", baseMenor: "10 cm", altura: "h = ?", area: "A = 72 cm²" };
  if (contem("retângulo tem área de 96 cm² e base de 12 cm")) return { tipo: "retangulo", base: "12 cm", altura: "h = ?", interno: "A = 96 cm²" };
  if (contem("diagonais de um losango medem 16 cm e 12 cm")) return { tipo: "losango-calculo", diagonalMaior: "16 cm", diagonalMenor: "12 cm" };
  if (contem("base 9 cm e altura 4 cm")) return { tipo: "paralelogramo", base: "9 cm", altura: "4 cm" };
  if (contem("soma dos ângulos internos de um polígono é 1260°")) return { tipo: "poligono-calculo", n: 9, ocultarLados: true, centro: "n lados", detalhe: "S = 1260°" };
  if (contem("ângulo externo de um polígono regular mede 30°")) return { tipo: "poligono-calculo", n: 12, ocultarLados: true, centro: "n lados", detalhe: "externo = 30°" };
  if (contem("polígono possui 20 diagonais")) return { tipo: "poligono-calculo", n: 8, ocultarLados: true, centro: "n lados", detalhe: "D = 20" };
  if (contem("ângulo interno de um polígono regular mede 150°")) return { tipo: "poligono-calculo", n: 12, ocultarLados: true, centro: "n lados", detalhe: "interno = 150°" };
  if (contem("construir um ângulo de 90°")) return { tipo: "construcao-perpendicular-neutra" };
  if (contem("ângulo de 45° a partir de um ângulo reto")) return { tipo: "angulo-inicial-neutro", angulo: 90 };
  if (contem("ângulo de 30° depois de construir um de 60°")) return { tipo: "angulo-inicial-neutro", angulo: 60 };
  if (contem("ângulo de 60° com régua e compasso")) return { tipo: "construcao-60-neutra" };
  if (contem("cubo de aresta 2 cm")) return { tipo: "cubo", aresta: "2 cm" };
  if (contem("caixa mede 5 cm × 4 cm × 3 cm")) return { tipo: "bloco", comprimento: "5 cm", largura: "4 cm", altura: "3 cm" };
  if (contem("volume de 5 dm³")) return { tipo: "recipiente-capacidade", volume: "5 dm³", capacidade: "? L" };
  if (contem("reservatório possui 2 m³")) return { tipo: "recipiente-capacidade", volume: "2 m³", capacidade: "? L" };
  if (contem("caixa comporta 12 L")) return { tipo: "recipiente-capacidade", volume: "? dm³", capacidade: "12 L" };
  if (contem("60.000 cm³")) return { tipo: "recipiente-capacidade", volume: "60.000 cm³", capacidade: "? L" };
  if (contem("círculo de raio 2 cm")) return { tipo: "circulo-calculo", raio: "2 cm" };
  if (contem("terreno retangular mede 15 m por 8 m")) return { tipo: "retangulo", base: "15 m", altura: "8 m" };
  if (contem("parede retangular de 6 m por 3 m")) return { tipo: "area-composta-calculo", base: "6 m", altura: "3 m", recorte: "porta = 2 m²" };
  if (contem("aquário mede 50 cm × 30 cm × 40 cm")) return { tipo: "bloco", comprimento: "50 cm", largura: "30 cm", altura: "40 cm" };
  if (contem("piscina mede 5 m × 3 m × 1,5 m")) return { tipo: "bloco", comprimento: "5 m", largura: "3 m", altura: "1,5 m" };
  if (contem("retângulo de 10 m × 6 m e um triângulo")) return { tipo: "retangulo-triangulo", retangulo: ["10 m", "6 m"], triangulo: ["6 m", "4 m"] };
  if (contem("caixa de 40 cm × 25 cm × 20 cm")) return { tipo: "bloco", comprimento: "40 cm", largura: "25 cm", altura: "20 cm", preenchimento: "75%" };
  if (contem("círculo de raio 4 m e um quadrado de lado 7 m")) return { tipo: "circulo-quadrado", raio: "4 m", lado: "7 m" };
  return null;
}

function inferirResolucaoGeometria(pergunta) {
  const resolucoes = {
    "Qual é a unidade adequada para medir a área de uma sala?": "A questão pede a unidade da superfície do piso. Superfícies são medidas em unidades quadradas. Como as dimensões de uma sala costumam ser dadas em metros, a unidade adequada é metro quadrado, m². Metro mede comprimento, metro cúbico mede volume e litro mede capacidade. Portanto, a alternativa correta é Metro quadrado.",
    "Qual é a unidade adequada para o volume de uma caixa?": "A caixa possui comprimento, largura e altura, portanto a grandeza é volume. Volume usa unidade cúbica. Com medidas em centímetros, a unidade é cm³. cm mede comprimento, cm² mede área e L² não é unidade de capacidade. Portanto, a alternativa correta é cm³.",
    "Um litro corresponde a:": "Litro mede capacidade, e sua equivalência fundamental com volume é 1 L = 1 dm³. Um cubo de 1 dm de aresta tem volume 1 dm × 1 dm × 1 dm = 1 dm³ e capacidade de 1 L. Portanto, a alternativa correta é 1 dm³.",
    "Um metro cúbico corresponde a:": "Converta as três dimensões usando 1 m = 10 dm. Assim, 1 m³ = (10 dm)³ = 1.000 dm³. Como 1 dm³ = 1 L, então 1 m³ = 1.000 L. Portanto, a alternativa correta é 1.000 L.",
    "A fórmula do volume de um bloco retangular é:": "O volume conta unidades cúbicas nas três dimensões do bloco. Por isso usamos V = comprimento × largura × altura. Somar as dimensões não calcula volume. Multiplicar apenas base e altura usa somente duas dimensões e calcula área. Portanto, a alternativa correta é comprimento × largura × altura.",
    "A área de um círculo de raio r é calculada por:": "A questão pede a área, isto é, a superfície interna do círculo. Para raio r, usamos A = πr²: elevamos o raio ao quadrado e multiplicamos por π. As expressões 2πr e πd calculam o comprimento da circunferência, não a área. Portanto, a alternativa correta é πr².",
  };
  return resolucoes[pergunta] || "";
}

const criarQuestaoGeometria = (capitulo, conteudo, dificuldade, pergunta, alternativas, correta, explicacao, textoBase = "") => ({
  materia: "Geometria — 8º ano",
  aprenderId: `geo-${proximoGuiaGeometria++}`,
  capitulo,
  conteudo,
  pagina: "Prova Final",
  dificuldade,
  pergunta,
  alternativas,
  correta,
  explicacao,
  visualGeometria: inferirVisualGeometria(capitulo, pergunta),
  ...(inferirDiagramaGeometria(pergunta) ? { diagrama: inferirDiagramaGeometria(pergunta) } : {}),
  ...(inferirResolucaoGeometria(pergunta) ? { resolucao: inferirResolucaoGeometria(pergunta) } : {}),
  ...(textoBase ? { textoBase } : {}),
});

const gq = criarQuestaoGeometria;
const G8 = "Capítulo 8 — Triângulos";
const G9 = "Capítulo 9 — Segmentos e pontos notáveis nos triângulos";
const G10 = "Capítulo 10 — Quadriláteros";
const G12 = "Capítulo 12 — Polígonos";
const GR = "Revisão complementar — Áreas, capacidade e volume";

perguntas.push(
  // Capítulo 8 — 8 fáceis
  gq(G8, "Triângulos: classificação, propriedades, congruência e área", "Fácil", "Um triângulo com três lados de mesma medida é:", ["Escaleno", "Isósceles", "Equilátero", "Retângulo"], 2, "Equilátero significa três lados congruentes. Ele também possui três ângulos de 60°."),
  gq(G8, "Triângulos: classificação, propriedades, congruência e área", "Fácil", "Um triângulo com exatamente dois lados de mesma medida é:", ["Isósceles", "Equilátero", "Escaleno", "Obtusângulo"], 0, "O triângulo isósceles possui dois lados congruentes e, por consequência, dois ângulos da base iguais."),
  gq(G8, "Triângulos: classificação, propriedades, congruência e área", "Fácil", "Como se chama o triângulo que possui os três lados com medidas diferentes?", ["Acutângulo", "Escaleno", "Equilátero", "Isósceles"], 1, "Escaleno é o triângulo cujos três lados têm medidas diferentes."),
  gq(G8, "Triângulos: classificação, propriedades, congruência e área", "Fácil", "Um triângulo que possui um ângulo de 90° é:", ["Acutângulo", "Obtusângulo", "Retângulo", "Equilátero"], 2, "Triângulo retângulo é aquele que possui um ângulo reto, isto é, de 90°."),
  gq(G8, "Triângulos: classificação, propriedades, congruência e área", "Fácil", "A soma dos ângulos internos de qualquer triângulo é:", ["90°", "180°", "270°", "360°"], 1, "A soma dos três ângulos internos de qualquer triângulo é sempre 180°."),
  gq(G8, "Triângulos: classificação, propriedades, congruência e área", "Fácil", "Qual expressão calcula a área de um triângulo?", ["base × altura", "base + altura", "base × altura ÷ 2", "2 × base + 2 × altura"], 2, "A área do triângulo é metade da área de um paralelogramo de mesma base e altura: A = b × h ÷ 2."),
  gq(G8, "Triângulos: classificação, propriedades, congruência e área", "Fácil", "Um triângulo com todos os ângulos menores que 90° é:", ["Acutângulo", "Retângulo", "Obtusângulo", "Escaleno"], 0, "Acutângulo possui três ângulos agudos, todos menores que 90°."),
  gq(G8, "Triângulos: classificação, propriedades, congruência e área", "Fácil", "Triângulos congruentes possuem:", ["Somente a mesma área", "Mesma forma e mesmas medidas", "Apenas os mesmos ângulos", "Sempre a mesma posição"], 1, "Congruência significa mesma forma e mesmo tamanho. Lados e ângulos correspondentes têm medidas iguais."),
  // Capítulo 8 — 8 médias
  gq(G8, "Triângulos: classificação, propriedades, congruência e área", "Médio", "Dois ângulos de um triângulo medem 50° e 60°. Quanto mede o terceiro?", ["60°", "70°", "80°", "90°"], 1, "Some os conhecidos: 50° + 60° = 110°. Depois faça 180° − 110° = 70°."),
  gq(G8, "Triângulos: classificação, propriedades, congruência e área", "Médio", "Um triângulo tem base de 12 cm e altura de 5 cm. Qual é sua área?", ["17 cm²", "30 cm²", "60 cm²", "120 cm²"], 1, "A = 12 × 5 ÷ 2 = 60 ÷ 2 = 30 cm²."),
  gq(G8, "Triângulos: classificação, propriedades, congruência e área", "Médio", "Quais medidas podem formar um triângulo?", ["2 cm, 3 cm e 6 cm", "4 cm, 4 cm e 9 cm", "5 cm, 6 cm e 8 cm", "1 cm, 2 cm e 4 cm"], 2, "O maior lado deve ser menor que a soma dos outros dois. Apenas 8 < 5 + 6 satisfaz essa condição."),
  gq(G8, "Triângulos: classificação, propriedades, congruência e área", "Médio", "Um triângulo possui ângulos de 45°, 45° e 90°. Ele é classificado como:", ["Escaleno e acutângulo", "Isósceles e retângulo", "Equilátero e retângulo", "Isósceles e obtusângulo"], 1, "Dois ângulos iguais indicam dois lados iguais: isósceles. O ângulo de 90° o torna retângulo."),
  gq(G8, "Triângulos: classificação, propriedades, congruência e área", "Médio", "Se dois triângulos têm os três lados correspondentes iguais, qual caso garante a congruência?", ["AAA", "LLL", "AL", "Somente área igual"], 1, "O caso LLL (lado-lado-lado) garante congruência quando os três pares de lados correspondentes são iguais."),
  gq(G8, "Triângulos: classificação, propriedades, congruência e área", "Médio", "Um triângulo isósceles tem ângulo do vértice de 40°. Quanto mede cada ângulo da base?", ["40°", "60°", "70°", "80°"], 2, "Sobram 180° − 40° = 140°. Como os ângulos da base são iguais, cada um mede 140° ÷ 2 = 70°."),
  gq(G8, "Triângulos: classificação, propriedades, congruência e área", "Médio", "A área de um triângulo é 36 cm² e sua base mede 9 cm. Qual é a altura?", ["4 cm", "6 cm", "8 cm", "12 cm"], 2, "36 = 9 × h ÷ 2. Multiplicando por 2: 72 = 9h; portanto, h = 8 cm."),
  gq(G8, "Triângulos: classificação, propriedades, congruência e área", "Médio", "Um ângulo externo de um triângulo é igual:", ["À soma dos dois ângulos internos não adjacentes", "À metade do ângulo interno vizinho", "Sempre a 90°", "À soma dos três ângulos internos"], 0, "O ângulo externo corresponde à soma dos dois ângulos internos que não estão ao lado dele."),
  // Capítulo 8 — 4 difíceis
  gq(G8, "Triângulos: classificação, propriedades, congruência e área", "Difícil", "Os ângulos de um triângulo medem x, 2x e 3x. Qual é o maior ângulo?", ["30°", "60°", "90°", "120°"], 2, "x + 2x + 3x = 180°, então 6x = 180° e x = 30°. O maior é 3x = 90°."),
  gq(G8, "Triângulos: classificação, propriedades, congruência e área", "Difícil", "Um terreno triangular tem área de 84 m² e altura de 12 m. Qual é a base?", ["7 m", "12 m", "14 m", "21 m"], 2, "84 = b × 12 ÷ 2 = 6b. Logo, b = 84 ÷ 6 = 14 m."),
  gq(G8, "Triângulos: classificação, propriedades, congruência e área", "Difícil", "Em dois triângulos, são iguais dois lados e o ângulo compreendido entre eles. Qual caso de congruência foi usado?", ["LLL", "LAL", "ALA", "AAA"], 1, "LAL significa lado-ângulo-lado. O ângulo citado precisa estar entre os dois lados correspondentes."),
  gq(G8, "Triângulos: classificação, propriedades, congruência e área", "Difícil", "Um triângulo isósceles tem perímetro de 32 cm e base de 10 cm. Quanto mede cada lado congruente?", ["10 cm", "11 cm", "12 cm", "16 cm"], 1, "Retire a base: 32 − 10 = 22 cm. Divida igualmente entre os dois lados: 22 ÷ 2 = 11 cm."),

  // Capítulo 9 — 8 fáceis
  gq(G9, "Segmentos e pontos notáveis nos triângulos", "Fácil", "O segmento que liga um vértice ao ponto médio do lado oposto é a:", ["Altura", "Mediana", "Bissetriz", "Mediatriz"], 1, "Mediana parte do vértice e termina no ponto médio do lado oposto."),
  gq(G9, "Segmentos e pontos notáveis nos triângulos", "Fácil", "O segmento que parte de um vértice e forma 90° com o lado oposto é a:", ["Altura", "Mediana", "Bissetriz", "Diagonal"], 0, "A altura é perpendicular ao lado oposto ou ao seu prolongamento."),
  gq(G9, "Segmentos e pontos notáveis nos triângulos", "Fácil", "A bissetriz de um ângulo:", ["Divide o lado ao meio", "Forma sempre 90°", "Divide o ângulo em duas partes iguais", "Liga dois pontos médios"], 2, "A bissetriz divide um ângulo em dois ângulos congruentes."),
  gq(G9, "Segmentos e pontos notáveis nos triângulos", "Fácil", "A mediatriz de um lado:", ["Parte obrigatoriamente do vértice", "Corta o lado ao meio formando 90°", "Divide um ângulo ao meio", "É paralela ao lado"], 1, "A mediatriz é perpendicular ao segmento e passa por seu ponto médio; não precisa passar por um vértice."),
  gq(G9, "Segmentos e pontos notáveis nos triângulos", "Fácil", "O encontro das três medianas chama-se:", ["Incentro", "Ortocentro", "Baricentro", "Circuncentro"], 2, "As três medianas encontram-se no baricentro, centro de equilíbrio do triângulo."),
  gq(G9, "Segmentos e pontos notáveis nos triângulos", "Fácil", "O encontro das três alturas é o:", ["Ortocentro", "Incentro", "Baricentro", "Circuncentro"], 0, "As alturas, ou seus prolongamentos, encontram-se no ortocentro."),
  gq(G9, "Segmentos e pontos notáveis nos triângulos", "Fácil", "O encontro das três bissetrizes internas é o:", ["Baricentro", "Incentro", "Ortocentro", "Circuncentro"], 1, "O incentro é o encontro das bissetrizes e fica à mesma distância dos três lados."),
  gq(G9, "Segmentos e pontos notáveis nos triângulos", "Fácil", "O encontro das mediatrizes dos lados é o:", ["Circuncentro", "Baricentro", "Incentro", "Ortocentro"], 0, "O circuncentro é equidistante dos três vértices e é o centro da circunferência circunscrita."),
  // Capítulo 9 — 8 médias
  gq(G9, "Segmentos e pontos notáveis nos triângulos", "Médio", "Uma mediana chega a um lado de 14 cm. Em quais medidas ela divide esse lado?", ["5 cm e 9 cm", "6 cm e 8 cm", "7 cm e 7 cm", "4 cm e 10 cm"], 2, "A mediana termina no ponto médio. Portanto, divide 14 cm em duas partes de 7 cm."),
  gq(G9, "Segmentos e pontos notáveis nos triângulos", "Médio", "Uma bissetriz divide um ângulo de 80°. Quanto mede cada parte?", ["20°", "40°", "60°", "80°"], 1, "Bissetar é dividir em duas partes iguais: 80° ÷ 2 = 40°."),
  gq(G9, "Segmentos e pontos notáveis nos triângulos", "Médio", "Qual ponto notável é o centro da circunferência inscrita no triângulo?", ["Ortocentro", "Baricentro", "Incentro", "Circuncentro"], 2, "A circunferência inscrita toca os lados. Seu centro é o incentro, encontro das bissetrizes."),
  gq(G9, "Segmentos e pontos notáveis nos triângulos", "Médio", "Qual ponto notável está à mesma distância dos três vértices?", ["Circuncentro", "Incentro", "Baricentro", "Ortocentro"], 0, "O circuncentro é o centro da circunferência que passa pelos três vértices."),
  gq(G9, "Segmentos e pontos notáveis nos triângulos", "Médio", "No triângulo equilátero, mediana, altura, bissetriz e mediatriz:", ["Nunca coincidem", "Coincidem em cada direção", "Existem apenas duas", "São sempre paralelas"], 1, "A simetria do equilátero faz esses quatro segmentos coincidirem em cada vértice."),
  gq(G9, "Segmentos e pontos notáveis nos triângulos", "Médio", "Em um triângulo retângulo, onde fica o ortocentro?", ["No ponto médio da hipotenusa", "No vértice do ângulo reto", "Sempre fora do triângulo", "No incentro"], 1, "Os dois catetos já são alturas e se encontram no vértice do ângulo de 90°."),
  gq(G9, "Segmentos e pontos notáveis nos triângulos", "Médio", "O baricentro divide cada mediana na razão:", ["1:1", "2:1, com a parte maior junto ao vértice", "3:1", "1:2, com a parte menor junto ao lado"], 1, "Do vértice ao baricentro há 2/3 da mediana; do baricentro ao lado há 1/3. A razão é 2:1."),
  gq(G9, "Segmentos e pontos notáveis nos triângulos", "Médio", "Para construir a mediatriz de um segmento com compasso, os arcos devem ter abertura:", ["Menor que a metade do segmento", "Maior que a metade do segmento", "Igual a zero", "Obrigatoriamente igual ao segmento"], 1, "A abertura maior que a metade permite que os arcos traçados a partir das extremidades se cruzem em dois pontos."),
  // Capítulo 9 — 4 difíceis
  gq(G9, "Segmentos e pontos notáveis nos triângulos", "Difícil", "Do vértice ao baricentro, uma mediana mede 10 cm. Qual é o comprimento total da mediana?", ["12 cm", "15 cm", "18 cm", "20 cm"], 1, "O trecho do vértice ao baricentro corresponde a 2/3 da mediana. Se 2/3 da mediana medem 10 cm, a mediana inteira é 10 × 3 ÷ 2 = 15 cm."),
  gq(G9, "Segmentos e pontos notáveis nos triângulos", "Difícil", "Uma mediana mede 18 cm. Quanto mede o trecho entre o baricentro e o ponto médio do lado?", ["6 cm", "9 cm", "12 cm", "15 cm"], 0, "Do baricentro ao lado há 1/3 da mediana: 18 ÷ 3 = 6 cm."),
  gq(G9, "Segmentos e pontos notáveis nos triângulos", "Difícil", "Em qual tipo de triângulo o circuncentro fica fora da figura?", ["Acutângulo", "Retângulo", "Obtusângulo", "Equilátero"], 2, "No obtusângulo, o encontro das mediatrizes ocorre fora. No retângulo fica no ponto médio da hipotenusa."),
  gq(G9, "Segmentos e pontos notáveis nos triângulos", "Difícil", "Um ponto está sobre a mediatriz do segmento AB. O que se pode afirmar?", ["Está mais perto de A", "Está mais perto de B", "Está à mesma distância de A e B", "Forma sempre um triângulo equilátero"], 2, "Todo ponto da mediatriz é equidistante das extremidades do segmento: PA = PB."),

  // Capítulo 10 — 8 fáceis
  gq(G10, "Quadriláteros: propriedades, classificação e áreas", "Fácil", "A soma dos ângulos internos de um quadrilátero é:", ["180°", "270°", "360°", "540°"], 2, "Todo quadrilátero pode ser dividido em dois triângulos: 2 × 180° = 360°."),
  gq(G10, "Quadriláteros: propriedades, classificação e áreas", "Fácil", "Qual quadrilátero possui quatro lados iguais e quatro ângulos retos?", ["Losango", "Retângulo", "Quadrado", "Trapézio"], 2, "O quadrado reúne as propriedades de retângulo e losango: quatro ângulos retos e quatro lados iguais."),
  gq(G10, "Quadriláteros: propriedades, classificação e áreas", "Fácil", "Qual quadrilátero possui quatro ângulos retos, sem exigir quatro lados iguais?", ["Retângulo", "Losango", "Trapézio", "Deltoide"], 0, "O retângulo possui quatro ângulos de 90° e lados opostos congruentes."),
  gq(G10, "Quadriláteros: propriedades, classificação e áreas", "Fácil", "Um losango sempre possui:", ["Quatro lados iguais", "Quatro ângulos retos", "Apenas um par de lados paralelos", "Diagonais iguais"], 0, "O losango é um paralelogramo com quatro lados congruentes. Seus ângulos não precisam ser retos."),
  gq(G10, "Quadriláteros: propriedades, classificação e áreas", "Fácil", "Um trapézio possui:", ["Nenhum lado paralelo", "Um par de lados paralelos", "Quatro lados iguais", "Quatro ângulos retos obrigatoriamente"], 1, "A característica central do trapézio é possuir um par de lados paralelos, chamados bases."),
  gq(G10, "Quadriláteros: propriedades, classificação e áreas", "Fácil", "A área de um retângulo de base b e altura h é:", ["b + h", "2b + 2h", "b × h", "b × h ÷ 2"], 2, "A área do retângulo é o produto da base pela altura: A = b × h."),
  gq(G10, "Quadriláteros: propriedades, classificação e áreas", "Fácil", "A fórmula da área do paralelogramo é:", ["base × altura", "diagonal maior × diagonal menor", "base + altura", "lado² ÷ 2"], 0, "Recortando e deslocando uma parte, o paralelogramo forma um retângulo de mesma base e altura: A = b × h."),
  gq(G10, "Quadriláteros: propriedades, classificação e áreas", "Fácil", "As diagonais de um retângulo são sempre:", ["Perpendiculares", "Congruentes", "Bissetrizes dos ângulos", "Paralelas"], 1, "No retângulo, as diagonais têm a mesma medida e se cortam ao meio."),
  // Capítulo 10 — 8 médias
  gq(G10, "Quadriláteros: propriedades, classificação e áreas", "Médio", "Um retângulo mede 8 cm por 5 cm. Qual é sua área?", ["13 cm²", "26 cm²", "40 cm²", "80 cm²"], 2, "A = 8 × 5 = 40 cm²."),
  gq(G10, "Quadriláteros: propriedades, classificação e áreas", "Médio", "Um quadrado possui lado de 7 cm. Qual é sua área?", ["14 cm²", "28 cm²", "49 cm²", "56 cm²"], 2, "A área do quadrado é lado²: 7 × 7 = 49 cm²."),
  gq(G10, "Quadriláteros: propriedades, classificação e áreas", "Médio", "Um losango tem diagonais de 10 cm e 6 cm. Qual é sua área?", ["16 cm²", "30 cm²", "60 cm²", "120 cm²"], 1, "A = D × d ÷ 2 = 10 × 6 ÷ 2 = 30 cm²."),
  gq(G10, "Quadriláteros: propriedades, classificação e áreas", "Médio", "Um trapézio tem bases 10 cm e 6 cm e altura 4 cm. Qual é sua área?", ["24 cm²", "30 cm²", "32 cm²", "64 cm²"], 2, "A = (B + b) × h ÷ 2 = (10 + 6) × 4 ÷ 2 = 32 cm²."),
  gq(G10, "Quadriláteros: propriedades, classificação e áreas", "Médio", "Três ângulos de um quadrilátero medem 80°, 90° e 100°. O quarto mede:", ["80°", "90°", "100°", "110°"], 1, "A soma conhecida é 270°. Como o total é 360°, falta 360° − 270° = 90°."),
  gq(G10, "Quadriláteros: propriedades, classificação e áreas", "Médio", "Qual propriedade distingue o losango do quadrado?", ["O losango não precisa ter ângulos retos", "O losango não possui lados iguais", "O quadrado não tem lados paralelos", "O quadrado não é paralelogramo"], 0, "Ambos têm quatro lados iguais, mas somente o quadrado é obrigado a ter quatro ângulos retos."),
  gq(G10, "Quadriláteros: propriedades, classificação e áreas", "Médio", "Em todo paralelogramo, os lados opostos são:", ["Perpendiculares e diferentes", "Paralelos e congruentes", "Sempre diagonais", "Sem relação"], 1, "Lados opostos de um paralelogramo são paralelos e possuem a mesma medida."),
  gq(G10, "Quadriláteros: propriedades, classificação e áreas", "Médio", "As diagonais de um losango:", ["São sempre iguais", "São perpendiculares e se cortam ao meio", "Nunca se cruzam", "São lados da figura"], 1, "As diagonais do losango são perpendiculares e as duas se dividem ao meio. Elas não precisam ser congruentes."),
  // Capítulo 10 — 4 difíceis
  gq(G10, "Quadriláteros: propriedades, classificação e áreas", "Difícil", "Um trapézio tem área de 72 cm², bases de 10 cm e 14 cm. Qual é sua altura?", ["3 cm", "6 cm", "8 cm", "12 cm"], 1, "72 = (10 + 14) × h ÷ 2 = 12h. Portanto, h = 6 cm."),
  gq(G10, "Quadriláteros: propriedades, classificação e áreas", "Difícil", "Um retângulo tem área de 96 cm² e base de 12 cm. Qual é seu perímetro?", ["20 cm", "32 cm", "40 cm", "48 cm"], 2, "A altura é 96 ÷ 12 = 8 cm. O perímetro é 2 × (12 + 8) = 40 cm."),
  gq(G10, "Quadriláteros: propriedades, classificação e áreas", "Difícil", "As diagonais de um losango medem 16 cm e 12 cm. Se ambas dobrarem, a área será multiplicada por:", ["2", "3", "4", "8"], 2, "A = Dd/2. Dobrar as duas diagonais produz (2D × 2d)/2, isto é, quatro vezes a área original."),
  gq(G10, "Quadriláteros: propriedades, classificação e áreas", "Difícil", "Um paralelogramo e um retângulo possuem base 9 cm e altura 4 cm. Compare suas áreas.", ["A do retângulo é maior", "A do paralelogramo é maior", "São iguais: 36 cm²", "Não é possível comparar"], 2, "Ambos usam A = b × h. Assim, 9 × 4 = 36 cm² para cada figura."),

  // Capítulo 12 — 8 fáceis
  gq(G12, "Polígonos: classificação, ângulos, diagonais e construções", "Fácil", "Um polígono de cinco lados chama-se:", ["Quadrilátero", "Pentágono", "Hexágono", "Heptágono"], 1, "Penta indica cinco; portanto, um polígono de cinco lados é um pentágono."),
  gq(G12, "Polígonos: classificação, ângulos, diagonais e construções", "Fácil", "Um polígono de seis lados chama-se:", ["Pentágono", "Hexágono", "Octógono", "Decágono"], 1, "Hexa indica seis; por isso, a figura é um hexágono."),
  gq(G12, "Polígonos: classificação, ângulos, diagonais e construções", "Fácil", "Em um polígono regular:", ["Somente os lados são iguais", "Lados e ângulos são congruentes", "Não existem diagonais", "Todos os ângulos são retos"], 1, "Regular significa possuir todos os lados e todos os ângulos internos congruentes."),
  gq(G12, "Polígonos: classificação, ângulos, diagonais e construções", "Fácil", "Uma diagonal liga:", ["Dois vértices não consecutivos", "Dois lados paralelos", "Um vértice ao centro", "Dois pontos do mesmo lado"], 0, "Diagonal é o segmento que une dois vértices não vizinhos do polígono."),
  gq(G12, "Polígonos: classificação, ângulos, diagonais e construções", "Fácil", "Qual fórmula fornece a soma dos ângulos internos de um polígono de n lados?", ["n × 180°", "(n − 2) × 180°", "(n + 2) × 90°", "360° ÷ n"], 1, "Traçando diagonais de um vértice, o polígono é dividido em n − 2 triângulos. Cada um soma 180°."),
  gq(G12, "Polígonos: classificação, ângulos, diagonais e construções", "Fácil", "A soma dos ângulos externos, um em cada vértice de um polígono convexo, é:", ["180°", "270°", "360°", "Depende do número de lados"], 2, "Uma volta completa corresponde a 360°, independentemente da quantidade de lados."),
  gq(G12, "Polígonos: classificação, ângulos, diagonais e construções", "Fácil", "Para construir um ângulo de 90°, deve-se traçar:", ["Duas retas perpendiculares", "Duas retas paralelas", "Uma diagonal qualquer", "Um círculo sem centro"], 0, "Retas perpendiculares encontram-se formando quatro ângulos retos de 90°."),
  gq(G12, "Polígonos: classificação, ângulos, diagonais e construções", "Fácil", "Ao construir um hexágono regular inscrito em uma circunferência, o lado tem medida igual:", ["Ao diâmetro", "Ao raio", "À metade do raio", "Ao comprimento da circunferência"], 1, "No hexágono regular inscrito, cada lado é uma corda com a mesma medida do raio."),
  // Capítulo 12 — 8 médias
  gq(G12, "Polígonos: classificação, ângulos, diagonais e construções", "Médio", "Qual é a soma dos ângulos internos de um pentágono?", ["360°", "540°", "720°", "900°"], 1, "S = (5 − 2) × 180° = 3 × 180° = 540°."),
  gq(G12, "Polígonos: classificação, ângulos, diagonais e construções", "Médio", "Como construir um ângulo de 45° a partir de um ângulo reto?", ["Somando 45° ao ângulo reto", "Traçando a bissetriz do ângulo de 90°", "Dividindo 90° em três partes", "Traçando uma reta paralela"], 1, "A bissetriz divide o ângulo de 90° em duas partes iguais: 90° ÷ 2 = 45°."),
  gq(G12, "Polígonos: classificação, ângulos, diagonais e construções", "Médio", "Quanto mede cada ângulo interno de um hexágono regular?", ["60°", "90°", "120°", "135°"], 2, "A soma é 720°. Como os seis ângulos são iguais, 720° ÷ 6 = 120°."),
  gq(G12, "Polígonos: classificação, ângulos, diagonais e construções", "Médio", "Quantas diagonais possui um pentágono?", ["3", "5", "7", "10"], 1, "D = n(n − 3)/2 = 5 × 2 ÷ 2 = 5 diagonais."),
  gq(G12, "Polígonos: classificação, ângulos, diagonais e construções", "Médio", "O que diferencia um polígono não convexo de um convexo?", ["O não convexo tem uma reentrância e algum ângulo interno maior que 180°", "O convexo sempre possui quatro lados", "O não convexo possui lados curvos", "O convexo não possui diagonais"], 0, "No polígono não convexo existe uma reentrância; pelo menos um ângulo interno é maior que 180°."),
  gq(G12, "Polígonos: classificação, ângulos, diagonais e construções", "Médio", "Quanto mede cada ângulo externo de um octógono regular?", ["30°", "45°", "60°", "90°"], 1, "Em um polígono regular, cada ângulo externo mede 360° ÷ n. Assim, 360° ÷ 8 = 45°."),
  gq(G12, "Polígonos: classificação, ângulos, diagonais e construções", "Médio", "Como obter um ângulo de 30° depois de construir um de 60°?", ["Traçando sua bissetriz", "Dobrando sua medida", "Somando 90°", "Traçando uma paralela"], 0, "A bissetriz divide 60° em duas partes iguais: 60° ÷ 2 = 30°."),
  gq(G12, "Polígonos: classificação, ângulos, diagonais e construções", "Médio", "Para construir um ângulo de 60° com régua e compasso, usa-se diretamente a propriedade do:", ["Quadrado", "Triângulo equilátero", "Retângulo", "Trapézio"], 1, "Todo ângulo interno de um triângulo equilátero mede 60°. A construção usa arcos de mesmo raio."),
  // Capítulo 12 — 4 difíceis
  gq(G12, "Polígonos: classificação, ângulos, diagonais e construções", "Difícil", "A soma dos ângulos internos de um polígono é 1260°. Quantos lados ele possui?", ["7", "8", "9", "10"], 2, "(n − 2) × 180 = 1260. Então n − 2 = 7 e n = 9."),
  gq(G12, "Polígonos: classificação, ângulos, diagonais e construções", "Difícil", "Cada ângulo externo de um polígono regular mede 30°. Quantos lados ele tem?", ["10", "12", "15", "18"], 1, "O total externo é 360°. Logo, n = 360° ÷ 30° = 12 lados."),
  gq(G12, "Polígonos: classificação, ângulos, diagonais e construções", "Difícil", "Um polígono possui 20 diagonais. Quantos lados ele tem?", ["7", "8", "9", "10"], 1, "Use n(n − 3)/2 = 20. Para n = 8: 8 × 5 ÷ 2 = 20."),
  gq(G12, "Polígonos: classificação, ângulos, diagonais e construções", "Difícil", "Cada ângulo interno de um polígono regular mede 150°. Quantos lados ele possui?", ["10", "12", "15", "18"], 1, "O externo correspondente mede 180° − 150° = 30°. Assim, n = 360° ÷ 30° = 12."),

  // Revisão complementar — 8 fáceis
  gq(GR, "Áreas, capacidade e volume", "Fácil", "Qual é a unidade adequada para medir a área de uma sala?", ["Metro", "Metro quadrado", "Metro cúbico", "Litro"], 1, "Área mede superfície e usa unidades quadradas, como m²."),
  gq(GR, "Áreas, capacidade e volume", "Fácil", "Qual é a unidade adequada para o volume de uma caixa?", ["cm", "cm²", "cm³", "L²"], 2, "Volume ocupa três dimensões e usa unidades cúbicas, como cm³."),
  gq(GR, "Áreas, capacidade e volume", "Fácil", "Um litro corresponde a:", ["1 cm³", "10 cm³", "1 dm³", "1 m³"], 2, "A equivalência fundamental é 1 L = 1 dm³."),
  gq(GR, "Áreas, capacidade e volume", "Fácil", "Um metro cúbico corresponde a:", ["10 L", "100 L", "1.000 L", "10.000 L"], 2, "Como 1 m = 10 dm, então 1 m³ = 1.000 dm³ = 1.000 L."),
  gq(GR, "Áreas, capacidade e volume", "Fácil", "A fórmula do volume de um bloco retangular é:", ["comprimento + largura + altura", "comprimento × largura × altura", "base × altura ÷ 2", "2 × comprimento × largura"], 1, "Multiplicam-se as três dimensões: V = comprimento × largura × altura."),
  gq(GR, "Áreas, capacidade e volume", "Fácil", "A área de um círculo de raio r é calculada por:", ["2πr", "πr²", "πd", "r² ÷ 2"], 1, "A fórmula da área é A = πr². Não confunda com o comprimento da circunferência, 2πr."),
  gq(GR, "Áreas, capacidade e volume", "Fácil", "Um cubo de aresta 2 cm possui volume de:", ["4 cm³", "6 cm³", "8 cm³", "12 cm³"], 2, "V = 2 × 2 × 2 = 8 cm³."),
  gq(GR, "Áreas, capacidade e volume", "Fácil", "Uma caixa com volume de 5 dm³ comporta:", ["0,5 L", "5 L", "50 L", "500 L"], 1, "Como 1 dm³ = 1 L, então 5 dm³ = 5 L."),
  // Revisão complementar — 8 médias
  gq(GR, "Áreas, capacidade e volume", "Médio", "Uma caixa mede 5 cm × 4 cm × 3 cm. Qual é seu volume?", ["12 cm³", "20 cm³", "60 cm³", "120 cm³"], 2, "V = 5 × 4 × 3 = 60 cm³."),
  gq(GR, "Áreas, capacidade e volume", "Médio", "Um reservatório possui 2 m³. Quantos litros ele comporta?", ["200 L", "1.000 L", "2.000 L", "20.000 L"], 2, "Cada metro cúbico corresponde a 1.000 L. Portanto, 2 m³ = 2.000 L."),
  gq(GR, "Áreas, capacidade e volume", "Médio", "Uma caixa comporta 12 L. Qual é seu volume em dm³?", ["1,2 dm³", "12 dm³", "120 dm³", "1.200 dm³"], 1, "A equivalência é direta: 1 L = 1 dm³; logo, 12 L = 12 dm³."),
  gq(GR, "Áreas, capacidade e volume", "Médio", "Use π = 3,14. Qual é a área de um círculo de raio 2 cm?", ["6,28 cm²", "12,56 cm²", "18,84 cm²", "25,12 cm²"], 1, "A = πr² = 3,14 × 2² = 3,14 × 4 = 12,56 cm²."),
  gq(GR, "Áreas, capacidade e volume", "Médio", "Um terreno retangular mede 15 m por 8 m. Qual é sua área?", ["23 m²", "46 m²", "120 m²", "240 m²"], 2, "A = 15 × 8 = 120 m²."),
  gq(GR, "Áreas, capacidade e volume", "Médio", "Uma parede retangular de 6 m por 3 m possui uma porta de 2 m². Qual área será pintada?", ["14 m²", "16 m²", "18 m²", "20 m²"], 1, "A parede tem 6 × 3 = 18 m². Retirando a porta: 18 − 2 = 16 m²."),
  gq(GR, "Áreas, capacidade e volume", "Médio", "Um aquário mede 50 cm × 30 cm × 40 cm. Qual é o volume?", ["6.000 cm³", "12.000 cm³", "60.000 cm³", "120.000 cm³"], 2, "V = 50 × 30 × 40 = 60.000 cm³."),
  gq(GR, "Áreas, capacidade e volume", "Médio", "60.000 cm³ correspondem a quantos litros?", ["6 L", "60 L", "600 L", "6.000 L"], 1, "1 L = 1.000 cm³. Então, 60.000 ÷ 1.000 = 60 L."),
  // Revisão complementar — 4 difíceis
  gq(GR, "Áreas, capacidade e volume", "Difícil", "Uma piscina mede 5 m × 3 m × 1,5 m. Quantos litros cabem nela?", ["2.250 L", "7.500 L", "15.000 L", "22.500 L"], 3, "V = 5 × 3 × 1,5 = 22,5 m³. Multiplicando por 1.000: 22.500 L."),
  gq(GR, "Áreas, capacidade e volume", "Difícil", "Um terreno é formado por um retângulo de 10 m × 6 m e um triângulo de base 6 m e altura 4 m, sem sobreposição. Qual é a área total?", ["66 m²", "72 m²", "84 m²", "96 m²"], 1, "Retângulo: 10 × 6 = 60 m². Triângulo: 6 × 4 ÷ 2 = 12 m². Total: 72 m²."),
  gq(GR, "Áreas, capacidade e volume", "Difícil", "Uma caixa de 40 cm × 25 cm × 20 cm está com 75% de sua capacidade. Quantos litros há nela?", ["10 L", "15 L", "20 L", "25 L"], 1, "Volume total: 40 × 25 × 20 = 20.000 cm³ = 20 L. 75% de 20 L é 15 L."),
  gq(GR, "Áreas, capacidade e volume", "Difícil", "Um círculo de raio 4 m e um quadrado de lado 7 m têm áreas aproximadas. Use π = 3. Qual figura tem maior área?", ["O círculo, com 48 m²", "O quadrado, com 49 m²", "São iguais", "Não é possível calcular"], 1, "Círculo: 3 × 4² = 48 m². Quadrado: 7² = 49 m². O quadrado é maior por 1 m²."),
);

// Conteúdo explícito do item 1 da revisão de Geometria. A configuração por ID mantém
// enunciados, alternativas e gabaritos originais e isola os novos estados de resolução.
(() => {
  const configuracoes = {
    "geo-67": {
      passosResolucao: [
        {titulo: "Marque dois pontos à mesma distância de O", explicacao: "A figura já traz uma reta com o ponto O. Ele será o vértice do ângulo, ou seja, o ponto de onde saem os seus dois lados. Apoie em O a ponta seca do compasso, que é a ponta sem grafite, e, sem mudar a abertura, marque na reta um ponto de cada lado de O. Chame esses pontos de A e B.", expressao: "AO = BO", foco: "AO = BO", estadoVisual: "pontos-ab"},
        {titulo: "Encontre um ponto à mesma distância de A e de B", explicacao: "Abra o compasso um pouco mais que a distância AO, para que os próximos arcos se cruzem fora da reta. Trace um arco com centro em A e, com essa mesma abertura, outro com centro em B. O ponto P, onde eles se cruzam, está à mesma distância de A e de B.", expressao: "AP = BP", foco: "AP = BP", estadoVisual: "arcos-comuns"},
        {titulo: "Trace a reta OP e compare os ângulos em O", explicacao: "Imagine também os segmentos que ligam P a A e P a B. Nos triângulos AOP e BOP, AO é igual a BO, AP é igual a BP, e o lado OP pertence aos dois. Como os três lados de um são iguais aos três lados do outro, os triângulos se encaixam exatamente. Por isso, os ângulos que eles têm em O são iguais.", expressao: "ângulo AOP = ângulo BOP", foco: "ângulo AOP = ângulo BOP", estadoVisual: "reta-perpendicular"},
        {titulo: "Calcule a medida de cada ângulo em O", explicacao: "Os pontos A, O e B estão na mesma reta; então os ângulos AOP e BOP, juntos, formam meia-volta, que mede 180°. Como os dois são iguais, divida 180° por 2.", expressao: "180° ÷ 2 = 90°", foco: "90°", estadoVisual: "marcador-90"},
        {titulo: "Dê nome às retas que formam 90°", explicacao: "A reta inicial r e a reta traçada s se cruzam em O. Abaixo de r, os ângulos também são de 90°, pois cada um completa 180° com o ângulo de cima; os quatro somam uma volta inteira, 360°. Retas que se cruzam formando ângulos de 90° são chamadas de perpendiculares.", expressao: "Alternativa A — Duas retas perpendiculares", foco: "perpendiculares", estadoVisual: "final", final: true, answer: "Duas retas perpendiculares"},
      ],
    },
    "geo-70": {
      passosResolucao: [
        {titulo: "Compare 45° com o ângulo reto", explicacao: "O ângulo reto mede 90°. Ao dividir 90° por 2, obtemos 45°. Portanto, a medida pedida é exatamente a metade do ângulo que já temos.", expressao: "90° ÷ 2 = 45°", foco: "90°", estadoVisual: "base"},
        {titulo: "Reparta o ângulo reto em duas partes iguais", explicacao: "Para ficar com a metade, trace uma semirreta, isto é, uma linha que começa no vértice e segue em um só sentido. Ela deve passar por dentro do ângulo e deixar a mesma abertura dos dois lados. Na figura, essas aberturas são chamadas de α (alfa) e β (beta).", expressao: "α = β", foco: "α = β", estadoVisual: "partes-iguais"},
        {titulo: "Confira a medida das duas partes", explicacao: "As duas partes precisam ser iguais e, juntas, completar o ângulo reto. Com 45° em cada uma, as duas condições são atendidas.", expressao: "45° + 45° = 90°", foco: "45° + 45°", estadoVisual: "verificacao"},
        {titulo: "Dê nome à semirreta que divide o ângulo ao meio", explicacao: "A semirreta que sai do vértice e divide um ângulo em duas partes iguais é chamada de bissetriz. Ao traçar a bissetriz do ângulo reto, obtemos dois ângulos de 45°. Já somar 45° ao ângulo reto daria 135°, e dividi-lo em três partes iguais daria 30°.", expressao: "Alternativa B — Traçando a bissetriz do ângulo de 90°", foco: "bissetriz", estadoVisual: "final", final: true, answer: "Traçando a bissetriz do ângulo de 90°"},
      ],
    },
    "geo-75": {
      passosResolucao: [
        {titulo: "Compare 30° com o ângulo de 60°", explicacao: "O ângulo já construído mede 60°, e queremos um de 30°. Como 60° dividido por 2 é 30°, precisamos ficar com a metade da abertura.", expressao: "60° ÷ 2 = 30°", foco: "60°", estadoVisual: "base"},
        {titulo: "Reparta o ângulo de 60° em duas partes iguais", explicacao: "Trace, a partir do vértice, uma semirreta por dentro do ângulo. Semirreta é uma linha que tem começo e segue em um só sentido. Ela deve deixar aberturas iguais dos dois lados: α (alfa) e β (beta), na figura.", expressao: "α = β", foco: "α = β", estadoVisual: "partes-iguais"},
        {titulo: "Confira se as partes completam 60°", explicacao: "Cada parte é metade do ângulo, então mede 30°. Somando as duas, voltamos aos 60° do início, o que confirma a divisão.", expressao: "30° + 30° = 60°", foco: "30° + 30°", estadoVisual: "verificacao"},
        {titulo: "Dê nome à semirreta usada na divisão", explicacao: "Essa semirreta, que sai do vértice e separa o ângulo em duas partes iguais, chama-se bissetriz. É ela que transforma o ângulo de 60° em dois de 30°. Dobrar a medida ou somar 90° aumentaria o ângulo, em vez de reduzi-lo à metade.", expressao: "Alternativa A — Traçando sua bissetriz", foco: "bissetriz", estadoVisual: "final", final: true, answer: "Traçando sua bissetriz"},
      ],
    },
    "geo-76": {
      passosResolucao: [
        {titulo: "Entenda o que o primeiro arco garante", explicacao: "Na figura, a semirreta é a linha que começa em O e segue em um só sentido. O primeiro arco foi traçado com a ponta seca do compasso, que é a ponta sem grafite, apoiada em O; ele corta a semirreta no ponto Q. Chame de r a abertura usada. Todo ponto desse arco está à distância r de O, inclusive Q.", expressao: "OQ = r", foco: "OQ = r", estadoVisual: "primeiro-arco"},
        {titulo: "Trace outro arco com a mesma abertura", explicacao: "Sem mexer na abertura do compasso, coloque a ponta seca em Q e trace o segundo arco. Ele cruza o primeiro no ponto P. Como P está nos dois arcos, sua distância até O é r e sua distância até Q também é r.", expressao: "OP = r e PQ = r", foco: "OP = r e PQ = r", estadoVisual: "segundo-arco"},
        {titulo: "Ligue os pontos e compare os lados", explicacao: "Ligando O, P e Q, formamos um triângulo. Seus três lados medem r, a abertura que foi mantida no compasso; portanto, são iguais.", expressao: "OP = OQ = PQ", foco: "OP = OQ = PQ", estadoVisual: "lados-congruentes"},
        {titulo: "Calcule os ângulos desse triângulo", explicacao: "Em um triângulo, lados iguais ficam em frente a ângulos iguais. Como os três lados são iguais, os três ângulos também são. A soma dos ângulos internos de qualquer triângulo é 180°; então, divida esse total por 3.", expressao: "180° ÷ 3 = 60°", foco: "60°", estadoVisual: "lados-congruentes"},
        {titulo: "Identifique o triângulo usado na construção", explicacao: "O ângulo em O é um dos três ângulos de 60°; por isso, a construção funciona. O triângulo que tem os três lados iguais é chamado de equilátero, e é a propriedade dos seus ângulos que usamos aqui.", expressao: "Alternativa B — Triângulo equilátero", foco: "Triângulo equilátero", estadoVisual: "verificacao", final: true, answer: "Triângulo equilátero"},
      ],
    },
  };

  perguntas.forEach((questao) => {
    const configuracao = configuracoes[questao.aprenderId];
    if (configuracao) Object.assign(questao, configuracao);
  });
})();

// Aprofundamento baseado no material didático enviado em 28/11/2026.
// As questões originais acima permanecem intactas; estes dois conteúdos são adicionais.
(() => {
  const subject = "Geometria — 8º ano";
  const topics = {
    triangles: {
      chapter: "Aprofundamento — Relações e propriedades dos triângulos",
      content: "Relações, congruência e pontos notáveis nos triângulos",
    },
    polygons: {
      chapter: "Aprofundamento — Quadriláteros e polígonos",
      content: "Propriedades dos quadriláteros, polígonos e construções",
    },
  };
  let sequence = 0;

  function addMaterialQuestion(topic, difficulty, prompt, choices, correct, explanation, guide, options = {}) {
    sequence += 1;
    perguntas.push({
      id: `geometry-material-${sequence}`,
      materia: subject,
      aprenderId: `geo-material-${sequence}`,
      capitulo: topic.chapter,
      conteudo: topic.content,
      pagina: "Prova Final",
      dificuldade: difficulty,
      pergunta: prompt,
      alternativas: choices,
      correta: correct,
      explicacao: explanation,
      guiaGeometria: guide,
      visualGeometria: options.visual,
      ...(options.diagram ? { diagrama: options.diagram } : {}),
      ...(options.calculation ? { calculo: true } : {}),
    });
  }

  const T = topics.triangles;

  // Relações e propriedades dos triângulos — 20 questões conceituais.
  addMaterialQuestion(T, "Fácil", "Qual condição completa deve ser satisfeita pelas medidas a, b e c dos lados de um triângulo?", ["Cada lado deve ser menor que a soma dos outros dois", "Os três lados devem ser iguais", "O maior lado deve ser o dobro do menor", "A soma dos lados deve ser 180"], 0, "Em todo triângulo, cada lado é estritamente menor que a soma dos outros dois.", "desigualdadeCompleta", { visual: "triangulo-existencia", diagram: { tipo: "triangulo-lados-calculo", lados: ["b", "c", "a"] } });
  addMaterialQuestion(T, "Fácil", "Se dois lados medem b e c, em qual intervalo deve estar o terceiro lado a?", ["a < |b − c|", "|b − c| < a < b + c", "b + c < a", "a = b + c"], 1, "A forma completa da desigualdade triangular é |b − c| < a < b + c.", "desigualdadeCompleta", { visual: "triangulo-existencia", diagram: { tipo: "triangulo-lados-calculo", lados: ["b", "c", "a"] } });
  addMaterialQuestion(T, "Fácil", "Quando o maior segmento mede exatamente a soma dos outros dois, o que acontece?", ["Forma-se um triângulo retângulo", "Forma-se um triângulo equilátero", "Os segmentos ficam alinhados e não formam triângulo", "Sempre se forma um triângulo isósceles"], 2, "A desigualdade precisa ser estrita. Na igualdade, a figura fica degenerada, com os três pontos alinhados.", "desigualdadeCompleta", { visual: "triangulo-existencia", diagram: { tipo: "segmentos-degenerados", partes: ["b", "c"], total: "a = b + c" } });
  addMaterialQuestion(T, "Fácil", "Em um triângulo, o maior lado está sempre oposto:", ["Ao menor ângulo", "Ao maior ângulo", "A um ângulo de 90°", "A dois ângulos iguais"], 1, "Lados e ângulos opostos variam na mesma ordem: ao maior lado se opõe o maior ângulo.", "relacaoLadoAngulo", { visual: "triangulo-classificacao" });
  addMaterialQuestion(T, "Fácil", "Se dois ângulos de um triângulo são congruentes, os lados opostos a eles são:", ["Paralelos", "Perpendiculares", "Congruentes", "Sempre hipotenusas"], 2, "Ângulos congruentes em um triângulo ficam opostos a lados congruentes.", "relacaoLadoAngulo", { visual: "triangulo-isosceles" });
  addMaterialQuestion(T, "Fácil", "Considerando um ângulo externo em cada vértice, qual é a soma dos três ângulos externos de um triângulo?", ["90°", "180°", "270°", "360°"], 3, "Os ângulos externos, um por vértice e no mesmo sentido, completam uma volta: 360°.", "externosTriangulo", { visual: "triangulo-externo" });
  addMaterialQuestion(T, "Fácil", "Um ângulo externo de um triângulo equivale:", ["À soma dos dois internos não adjacentes", "Ao interno adjacente", "À metade da soma interna", "Sempre a 120°"], 0, "O teorema do ângulo externo afirma que ele é igual à soma dos dois internos afastados.", "externosTriangulo", { visual: "triangulo-externo" });
  addMaterialQuestion(T, "Fácil", "Qual caso garante congruência quando os três pares de lados correspondentes são congruentes?", ["ALA", "AAA", "LLL", "LAAo"], 2, "Três pares de lados correspondentes determinam o caso LLL.", "congruenciaCompleta", { visual: "triangulo-congruencia" });

  addMaterialQuestion(T, "Médio", "Dois lados e o ângulo compreendido entre eles são congruentes em dois triângulos. Qual caso foi usado?", ["LAL", "ALA", "LLL", "AAA"], 0, "LAL exige dois lados e exatamente o ângulo localizado entre eles.", "congruenciaCompleta", { visual: "triangulo-congruencia" });
  addMaterialQuestion(T, "Médio", "Dois ângulos e o lado situado entre eles são congruentes. Esse é o caso:", ["LLL", "ALA", "LAAo", "AAA"], 1, "No caso ALA, o lado informado está entre os dois ângulos correspondentes.", "congruenciaCompleta", { visual: "triangulo-congruencia" });
  addMaterialQuestion(T, "Médio", "No caso LAAo, quais elementos são conhecidos?", ["Três lados", "Dois lados e o ângulo entre eles", "Um lado, um ângulo adjacente e o ângulo oposto ao lado", "Somente três ângulos"], 2, "LAAo reúne um lado, um ângulo adjacente e um ângulo oposto a esse lado.", "congruenciaCompleta", { visual: "triangulo-congruencia" });
  addMaterialQuestion(T, "Médio", "No caso especial A.L.L. para triângulos retângulos, comparam-se:", ["Dois ângulos agudos e um lado", "Ângulo reto, um cateto e a hipotenusa", "Somente as hipotenusas", "Os três ângulos"], 1, "A.L.L. usa o ângulo reto e a congruência de um cateto e da hipotenusa.", "congruenciaCompleta", { visual: "triangulo-congruencia" });
  addMaterialQuestion(T, "Médio", "Por que o caso AAA não garante a congruência de dois triângulos?", ["Porque ângulos não podem ser comparados", "Porque os triângulos podem ter a mesma forma e tamanhos diferentes", "Porque todo triângulo tem apenas dois ângulos", "Porque AAA só vale para quadrados"], 1, "Três ângulos iguais garantem a mesma forma, mas permitem escalas diferentes; portanto, indicam semelhança, não congruência.", "congruenciaCompleta", { visual: "triangulo-congruencia" });
  addMaterialQuestion(T, "Médio", "Na escrita ΔABC ≅ ΔDEF, qual lado corresponde a BC?", ["DE", "DF", "EF", "AB"], 2, "A ordem indica A↔D, B↔E e C↔F; assim, BC corresponde a EF.", "congruenciaCompleta", { visual: "triangulo-congruencia" });
  addMaterialQuestion(T, "Médio", "O ponto de encontro das três medianas é chamado:", ["Incentro", "Baricentro", "Circuncentro", "Ortocentro"], 1, "As medianas concorrem no baricentro, que divide cada uma na razão 2:1.", "centrosAplicados", { visual: "triangulo-baricentro" });
  addMaterialQuestion(T, "Médio", "Qual ponto notável é equidistante dos três lados do triângulo?", ["Incentro", "Circuncentro", "Baricentro", "Ortocentro"], 0, "O incentro é o encontro das bissetrizes e o centro da circunferência inscrita.", "centrosAplicados", { visual: "triangulo-centros" });

  addMaterialQuestion(T, "Difícil", "Qual ponto notável é equidistante dos três vértices?", ["Ortocentro", "Baricentro", "Circuncentro", "Incentro"], 2, "O circuncentro é o encontro das mediatrizes e o centro da circunferência circunscrita.", "centrosAplicados", { visual: "triangulo-centros" });
  addMaterialQuestion(T, "Difícil", "Onde fica o ortocentro de um triângulo obtusângulo?", ["Sempre no centro", "No ponto médio da hipotenusa", "Fora do triângulo", "Em um vértice agudo"], 2, "No obtusângulo, é necessário prolongar alturas; o encontro ocorre fora da figura.", "centrosAplicados", { visual: "triangulo-centros" });
  addMaterialQuestion(T, "Difícil", "No triângulo equilátero, quais pontos notáveis coincidem?", ["Somente baricentro e incentro", "Somente ortocentro e circuncentro", "Baricentro, incentro, circuncentro e ortocentro", "Nenhum deles"], 2, "A simetria do equilátero faz medianas, bissetrizes, alturas e mediatrizes coincidirem; seus quatro centros são o mesmo ponto.", "triangulosEspeciais", { visual: "triangulo-centros" });
  addMaterialQuestion(T, "Difícil", "No triângulo isósceles, a mediana relativa à base também é:", ["Somente diagonal", "Altura e bissetriz do ângulo do vértice", "Paralela à base", "Um lado congruente"], 1, "O eixo de simetria do isósceles reúne mediana, altura, bissetriz e mediatriz da base.", "triangulosEspeciais", { visual: "triangulo-segmentos" });

  // Relações e propriedades dos triângulos — 20 questões de cálculo e interpretação.
  addMaterialQuestion(T, "Fácil", "Dois lados de um triângulo medem 8 cm e 21 cm. Se o terceiro lado é múltiplo de 6, quais valores são possíveis?", ["6 cm e 12 cm", "12 cm e 18 cm", "18 cm e 24 cm", "24 cm e 30 cm"], 2, "Pela desigualdade, |21 − 8| < x < 21 + 8, isto é, 13 < x < 29. Os múltiplos de 6 nesse intervalo são 18 e 24.", "desigualdadeCompleta", { calculation: true, visual: "triangulo-existencia", diagram: { tipo: "triangulo-lados-calculo", lados: ["8 cm", "21 cm", "x"] } });
  addMaterialQuestion(T, "Fácil", "Dois lados medem 5 cm e 12 cm. Quantos valores inteiros pode ter o terceiro lado?", ["7", "8", "9", "10"], 2, "Temos 7 < x < 17. Os inteiros de 8 a 16 totalizam 9 possibilidades.", "desigualdadeCompleta", { calculation: true, visual: "triangulo-existencia", diagram: { tipo: "triangulo-lados-calculo", lados: ["5 cm", "12 cm", "x"] } });
  addMaterialQuestion(T, "Fácil", "Se dois lados medem 7 cm e 10 cm, qual é o maior valor inteiro possível para o terceiro lado?", ["15 cm", "16 cm", "17 cm", "18 cm"], 1, "O terceiro lado deve satisfazer x < 17. Logo, o maior inteiro possível é 16.", "desigualdadeCompleta", { calculation: true, visual: "triangulo-existencia", diagram: { tipo: "triangulo-lados-calculo", lados: ["7 cm", "10 cm", "x"] } });
  addMaterialQuestion(T, "Fácil", "Os lados de um triângulo medem 5 cm, 7 cm e 9 cm. Qual ângulo é o maior?", ["O oposto ao lado de 5 cm", "O oposto ao lado de 7 cm", "O oposto ao lado de 9 cm", "Não é possível comparar"], 2, "O maior ângulo fica oposto ao maior lado, que mede 9 cm.", "relacaoLadoAngulo", { calculation: true, visual: "triangulo-classificacao", diagram: { tipo: "triangulo-lados-calculo", lados: ["5 cm", "7 cm", "9 cm"] } });
  addMaterialQuestion(T, "Fácil", "Os ângulos de um triângulo medem 40°, 60° e 80°. Qual lado é o maior?", ["O oposto a 40°", "O oposto a 60°", "O oposto a 80°", "Todos são iguais"], 2, "O maior lado fica oposto ao maior ângulo, que é 80°.", "relacaoLadoAngulo", { calculation: true, visual: "triangulo-classificacao", diagram: { tipo: "triangulo-angulos-calculo", angulos: ["40°", "60°", "80°"], forma: [40, 60, 80] } });
  addMaterialQuestion(T, "Fácil", "Os ângulos externos de um triângulo medem x, x + 20° e x + 40°. Quanto vale x?", ["80°", "90°", "100°", "120°"], 2, "x + (x + 20) + (x + 40) = 360. Assim, 3x = 300 e x = 100°.", "externosTriangulo", { calculation: true, visual: "triangulo-externo", diagram: { tipo: "triangulo-tres-externos", externos: ["x", "x + 20°", "x + 40°"], medidas: [100, 120, 140] } });
  addMaterialQuestion(T, "Fácil", "Dois ângulos internos não adjacentes a um ângulo externo medem 48° e 75°. Quanto mede o externo?", ["113°", "123°", "133°", "143°"], 1, "O externo é a soma dos dois internos não adjacentes: 48° + 75° = 123°.", "externosTriangulo", { calculation: true, visual: "triangulo-externo", diagram: { tipo: "triangulo-externo", internos: ["48°", "75°"], externo: "x" } });
  addMaterialQuestion(T, "Fácil", "O ângulo interno adjacente a um ângulo externo mede 68°. Quanto mede o externo?", ["102°", "112°", "122°", "132°"], 1, "Ângulo interno e externo adjacentes são suplementares: 180° − 68° = 112°.", "externosTriangulo", { calculation: true, visual: "triangulo-externo", diagram: { tipo: "angulo-interno-externo", interno: "68°", externo: "x" } });

  addMaterialQuestion(T, "Médio", "Os triângulos ABC e DEF são congruentes, com A↔D, B↔E e C↔F. Se BC mede 9 cm, quanto mede EF?", ["6 cm", "8 cm", "9 cm", "18 cm"], 2, "BC e EF são lados correspondentes; em triângulos congruentes, eles têm a mesma medida.", "congruenciaCompleta", { calculation: true, visual: "triangulo-congruencia", diagram: { tipo: "triangulos-congruentes", primeiro: ["A", "B", "C"], segundo: ["D", "E", "F"], lados: ["BC = 9 cm", "EF = x"] } });
  addMaterialQuestion(T, "Médio", "Em ΔABC ≅ ΔDEF, AB = 2x + 1 e DE = 13. Quanto vale x?", ["5", "6", "7", "12"], 1, "AB corresponde a DE. Logo, 2x + 1 = 13, então 2x = 12 e x = 6.", "congruenciaCompleta", { calculation: true, visual: "triangulo-congruencia", diagram: { tipo: "triangulos-congruentes", primeiro: ["A", "B", "C"], segundo: ["D", "E", "F"], lados: ["AB = 2x + 1", "DE = 13"] } });
  addMaterialQuestion(T, "Médio", "Dois triângulos são congruentes pelo caso ALA. Se dois ângulos de um deles medem 45° e 70°, quanto mede o terceiro?", ["55°", "60°", "65°", "75°"], 2, "A soma interna é 180°: 180° − 45° − 70° = 65°.", "congruenciaCompleta", { calculation: true, visual: "triangulo-congruencia", diagram: { tipo: "triangulo-angulos-calculo", angulos: ["45°", "70°", "x"], forma: [45, 70, 65] } });
  addMaterialQuestion(T, "Médio", "Dois triângulos retângulos são congruentes pelo caso A.L.L. Um cateto correspondente mede x + 3 e 11 cm. Quanto vale x?", ["6", "7", "8", "14"], 2, "Catetos correspondentes são congruentes: x + 3 = 11, portanto x = 8.", "congruenciaCompleta", { calculation: true, visual: "triangulo-congruencia", diagram: { tipo: "triangulos-retangulos-congruentes", catetos: ["x + 3", "11 cm"] } });
  addMaterialQuestion(T, "Médio", "Um triângulo isósceles tem ângulo do vértice de 46°. Quanto mede cada ângulo da base?", ["57°", "62°", "67°", "72°"], 2, "Restam 180° − 46° = 134°. Dividindo pelos dois ângulos congruentes, obtemos 67°.", "triangulosEspeciais", { calculation: true, visual: "triangulo-isosceles", diagram: { tipo: "triangulo-isosceles", vertice: "46°", esquerda: "x", direita: "x" } });
  addMaterialQuestion(T, "Médio", "Em um triângulo equilátero, uma altura divide o ângulo do vértice em duas partes. Quanto mede cada parte?", ["20°", "30°", "45°", "60°"], 1, "Cada ângulo do equilátero mede 60° e a altura também é bissetriz: 60° ÷ 2 = 30°.", "triangulosEspeciais", { calculation: true, visual: "triangulo-segmentos", diagram: { tipo: "bissetriz", partes: ["x", "x"], total: "60°" } });
  addMaterialQuestion(T, "Médio", "Do vértice ao baricentro, o trecho de uma mediana mede 14 cm. Quanto mede o trecho do baricentro ao ponto médio?", ["5 cm", "7 cm", "14 cm", "28 cm"], 1, "A razão é 2:1. Se a parte maior mede 14 cm, a menor mede 7 cm.", "centrosAplicados", { calculation: true, visual: "triangulo-baricentro", diagram: { tipo: "baricentro", vg: "14 cm", gm: "x" } });
  addMaterialQuestion(T, "Médio", "O trecho do baricentro ao ponto médio mede 6 cm. Qual é o comprimento total da mediana?", ["12 cm", "16 cm", "18 cm", "24 cm"], 2, "Esse trecho corresponde a 1/3 da mediana. Logo, a mediana mede 3 × 6 = 18 cm.", "centrosAplicados", { calculation: true, visual: "triangulo-baricentro", diagram: { tipo: "baricentro", vg: "2 partes", gm: "6 cm" } });

  addMaterialQuestion(T, "Difícil", "Uma mediana inteira mede 24 cm. Quanto mede o trecho entre o vértice e o baricentro?", ["8 cm", "12 cm", "16 cm", "18 cm"], 2, "Do vértice ao baricentro há 2/3 da mediana: 24 × 2/3 = 16 cm.", "centrosAplicados", { calculation: true, visual: "triangulo-baricentro", diagram: { tipo: "baricentro", vg: "x", gm: "1 parte", total: "24 cm" } });
  addMaterialQuestion(T, "Difícil", "O incentro I está a igual distância dos três lados. Se duas dessas distâncias medem x + 2 e 9 cm, quanto vale x?", ["5", "6", "7", "11"], 2, "As distâncias do incentro aos lados são iguais: x + 2 = 9, então x = 7.", "centrosAplicados", { calculation: true, visual: "triangulo-centros", diagram: { tipo: "incentro-distancias", distancias: ["x + 2", "9 cm"] } });
  addMaterialQuestion(T, "Difícil", "O circuncentro O está à mesma distância dos vértices. Se OA = 3x − 1 e OB = 14 cm, quanto vale x?", ["4", "5", "6", "13"], 1, "OA = OB. Assim, 3x − 1 = 14, 3x = 15 e x = 5.", "centrosAplicados", { calculation: true, visual: "triangulo-centros", diagram: { tipo: "circuncentro-raios", raios: ["OA = 3x − 1", "OB = 14 cm"] } });
  addMaterialQuestion(T, "Difícil", "Num triângulo equilátero, o raio da circunferência circunscrita mede 8 cm. Sabendo que R = 2r, quanto mede o raio da inscrita?", ["2 cm", "4 cm", "8 cm", "16 cm"], 1, "Como R = 2r, temos 8 = 2r e r = 4 cm.", "triangulosEspeciais", { calculation: true, visual: "triangulo-centros", diagram: { tipo: "equilatero-circunferencias", raioExterno: "R = 8 cm", raioInterno: "r = ?" } });

  const P = topics.polygons;

  // Propriedades dos quadriláteros, polígonos e construções — 20 conceituais.
  addMaterialQuestion(P, "Fácil", "Qual é a soma dos ângulos internos de qualquer quadrilátero convexo?", ["180°", "270°", "360°", "540°"], 2, "Uma diagonal divide o quadrilátero em dois triângulos: 2 × 180° = 360°.", "paralelogramosPropriedades", { visual: "quadrilatero-angulos" });
  addMaterialQuestion(P, "Fácil", "Em todo paralelogramo, os lados opostos são:", ["Paralelos e congruentes", "Perpendiculares", "Sempre diferentes", "Diagonais"], 0, "A definição garante paralelismo; uma propriedade garante que os lados opostos também são congruentes.", "paralelogramosPropriedades", { visual: "quadrilateros-tipos" });
  addMaterialQuestion(P, "Fácil", "Em um paralelogramo, os ângulos opostos são:", ["Suplementares obrigatoriamente", "Congruentes", "Sempre retos", "Externos"], 1, "Os ângulos opostos de todo paralelogramo têm a mesma medida.", "paralelogramosPropriedades", { visual: "quadrilatero-angulos", diagram: { tipo: "paralelogramo-simples" } });
  addMaterialQuestion(P, "Fácil", "Dois ângulos consecutivos de um paralelogramo são:", ["Congruentes em todos os casos", "Complementares", "Suplementares", "Sempre agudos"], 2, "Ângulos consecutivos somam 180°.", "paralelogramosPropriedades", { visual: "quadrilatero-angulos" });
  addMaterialQuestion(P, "Fácil", "As diagonais de todo paralelogramo:", ["São sempre perpendiculares", "São sempre congruentes", "Cortam-se ao meio", "Não se cruzam"], 2, "O ponto de encontro é o ponto médio das duas diagonais.", "paralelogramosPropriedades", { visual: "quadrilatero-area" });
  addMaterialQuestion(P, "Fácil", "Qual propriedade é sempre verdadeira para as diagonais de um retângulo?", ["São congruentes e cortam-se ao meio", "São perpendiculares", "Bissetam todos os ângulos", "Têm medidas diferentes"], 0, "O retângulo é paralelogramo, portanto as diagonais se cortam ao meio, e elas também são congruentes.", "hierarquiaQuadrilateros", { visual: "quadrilatero-area" });
  addMaterialQuestion(P, "Fácil", "No losango, as diagonais são:", ["Paralelas", "Perpendiculares e bissetrizes dos ângulos", "Sempre congruentes", "Lados da figura"], 1, "As diagonais do losango cruzam-se em 90° e dividem seus ângulos internos.", "hierarquiaQuadrilateros", { visual: "losango" });
  addMaterialQuestion(P, "Fácil", "O quadrado é simultaneamente:", ["Apenas trapézio", "Retângulo e losango", "Somente losango", "Somente retângulo"], 1, "O quadrado possui quatro ângulos retos como o retângulo e quatro lados congruentes como o losango.", "hierarquiaQuadrilateros", { visual: "quadrilateros-tipos" });

  addMaterialQuestion(P, "Médio", "De acordo com a convenção do material, trapézio é o quadrilátero que possui:", ["Exatamente um par de lados paralelos", "Dois pares de lados paralelos", "Quatro lados iguais", "Nenhum lado paralelo"], 0, "O material adota a definição exclusiva: somente um par de lados paralelos.", "trapezios", { visual: "trapezio" });
  addMaterialQuestion(P, "Médio", "Como são chamados os lados paralelos de um trapézio?", ["Catetos", "Bases", "Diagonais", "Bissetrizes"], 1, "Os dois lados paralelos são as bases; os demais são lados não bases.", "trapezios", { visual: "trapezio" });
  addMaterialQuestion(P, "Médio", "Um trapézio com os lados não paralelos congruentes é classificado como:", ["Escaleno", "Retângulo", "Isósceles", "Losango"], 2, "No trapézio isósceles, os dois lados não bases são congruentes.", "trapezios", { visual: "trapezio" });
  addMaterialQuestion(P, "Médio", "Um trapézio que possui um lado não base perpendicular às duas bases é:", ["Retângulo", "Isósceles", "Equilátero", "Losango"], 0, "Esse lado forma dois ângulos retos, caracterizando o trapézio retângulo.", "trapezios", { visual: "trapezio" });
  addMaterialQuestion(P, "Médio", "Os dois ângulos internos localizados no mesmo lado não paralelo de um trapézio somam:", ["90°", "120°", "180°", "360°"], 2, "Como as bases são paralelas, esses ângulos são colaterais internos e suplementares.", "trapezios", { visual: "trapezio" });
  addMaterialQuestion(P, "Médio", "Um polígono de 12 lados é chamado:", ["Decágono", "Undecágono", "Dodecágono", "Icoságono"], 2, "Dodecágono é o polígono de 12 lados.", "nomesAvancados", { visual: "poligonos-nomes" });
  addMaterialQuestion(P, "Médio", "Um polígono de 15 lados é chamado:", ["Pentadecágono", "Hexadecágono", "Eneadecágono", "Icoságono"], 0, "Pentadecágono possui 15 lados.", "nomesAvancados", { visual: "poligonos-nomes" });
  addMaterialQuestion(P, "Médio", "Qual é o nome do polígono de 20 lados?", ["Octodecágono", "Eneadecágono", "Icoságono", "Dodecágono"], 2, "Icoságono é o nome do polígono de 20 lados.", "nomesAvancados", { visual: "poligonos-nomes" });

  addMaterialQuestion(P, "Difícil", "Em um polígono convexo, um segmento que liga dois pontos internos:", ["Permanece totalmente dentro da figura", "Sempre passa por fora", "É necessariamente uma diagonal", "Forma um ângulo de 90°"], 0, "Essa é uma caracterização da convexidade: o segmento permanece na região do polígono.", "anguloCentralPoligonos", { visual: "poligono-convexidade" });
  addMaterialQuestion(P, "Difícil", "Por que a fórmula das diagonais divide n(n − 3) por 2?", ["Porque cada diagonal tem metade de um lado", "Porque cada diagonal foi contada a partir de seus dois extremos", "Porque todo polígono possui dois centros", "Porque somente metade dos vértices forma diagonais"], 1, "Ao contar a partir de todos os vértices, cada diagonal aparece duas vezes; por isso divide-se por 2.", "anguloCentralPoligonos", { visual: "poligono-diagonais" });
  addMaterialQuestion(P, "Difícil", "Em um polígono regular, o ângulo central mede:", ["180° ÷ n", "360° ÷ n", "(n − 2) × 180°", "n × 360°"], 1, "Os n ângulos centrais congruentes completam 360°.", "anguloCentralPoligonos", { visual: "poligono-regular" });
  addMaterialQuestion(P, "Difícil", "No polígono regular, qual relação existe entre o ângulo central e o ângulo externo?", ["O central é o dobro", "O externo é o dobro", "Eles têm a mesma medida", "Somam 360°"], 2, "Ambos medem 360° ÷ n.", "anguloCentralPoligonos", { visual: "poligono-angulos" });

  // Propriedades dos quadriláteros, polígonos e construções — 20 de cálculo e interpretação.
  addMaterialQuestion(P, "Fácil", "Dois ângulos consecutivos de um paralelogramo medem 3x + 10° e 2x + 20°. Quanto vale x?", ["20", "25", "30", "35"], 2, "Eles são suplementares: 3x + 10 + 2x + 20 = 180. Logo, 5x = 150 e x = 30.", "paralelogramosPropriedades", { calculation: true, visual: "quadrilatero-angulos", diagram: { tipo: "quadrilatero-angulos-calculo", angulos: ["3x + 10°", "2x + 20°", "", ""], forma: 100 } });
  addMaterialQuestion(P, "Fácil", "Ângulos opostos de um paralelogramo medem 5x − 10° e 3x + 30°. Quanto vale x?", ["15", "20", "25", "30"], 1, "Ângulos opostos são congruentes: 5x − 10 = 3x + 30. Assim, 2x = 40 e x = 20.", "paralelogramosPropriedades", { calculation: true, visual: "quadrilatero-angulos", diagram: { tipo: "quadrilatero-angulos-calculo", forma: 70, angulos: ["5x − 10°", "", "3x + 30°", ""] } });
  addMaterialQuestion(P, "Fácil", "Lados opostos de um paralelogramo medem 3x + 2 cm e 20 cm. Quanto vale x?", ["5", "6", "7", "9"], 1, "Lados opostos são congruentes: 3x + 2 = 20, então x = 6.", "paralelogramosPropriedades", { calculation: true, visual: "quadrilateros-tipos", diagram: { tipo: "paralelogramo-lados-calculo", lados: ["3x + 2 cm", "20 cm"] } });
  addMaterialQuestion(P, "Fácil", "Uma diagonal de um paralelogramo é dividida em segmentos 2x − 1 e x + 5. Quanto vale x?", ["4", "5", "6", "7"], 2, "As diagonais se cortam ao meio: 2x − 1 = x + 5, portanto x = 6.", "paralelogramosPropriedades", { calculation: true, visual: "quadrilatero-area", diagram: { tipo: "paralelogramo-diagonais-calculo", segmentos: ["2x − 1", "x + 5"] } });
  addMaterialQuestion(P, "Fácil", "A diagonal de um retângulo mede 18 cm. Quanto mede cada metade determinada pelo encontro das diagonais?", ["6 cm", "9 cm", "12 cm", "18 cm"], 1, "As diagonais do retângulo cortam-se ao meio: 18 ÷ 2 = 9 cm.", "hierarquiaQuadrilateros", { calculation: true, visual: "quadrilatero-area", diagram: { tipo: "retangulo-diagonais", diagonal: "18 cm", metades: ["x", "x"] } });
  addMaterialQuestion(P, "Fácil", "Uma diagonal do quadrado divide um ângulo interno. Quanto mede cada parte?", ["30°", "45°", "60°", "90°"], 1, "O ângulo interno mede 90° e a diagonal é bissetriz: 90° ÷ 2 = 45°.", "hierarquiaQuadrilateros", { calculation: true, visual: "quadrado-area", diagram: { tipo: "quadrado-diagonal", partes: ["x", "x"], total: "90°" } });
  addMaterialQuestion(P, "Fácil", "Em que medida as diagonais de um losango se cruzam?", ["30°", "45°", "60°", "90°"], 3, "As diagonais de um losango são perpendiculares e formam quatro ângulos de 90°.", "hierarquiaQuadrilateros", { calculation: true, visual: "losango", diagram: { tipo: "losango-calculo", diagonalMaior: "D", diagonalMenor: "d" } });
  addMaterialQuestion(P, "Fácil", "Em um trapézio, um ângulo junto a um lado não base mede 72°. Quanto mede o outro ângulo desse mesmo lado?", ["98°", "108°", "118°", "288°"], 1, "Os ângulos do mesmo lado são suplementares: 180° − 72° = 108°.", "trapezios", { calculation: true, visual: "trapezio", diagram: { tipo: "trapezio-angulos", angulos: ["72°", "x"], forma: 72 } });

  addMaterialQuestion(P, "Médio", "Dois ângulos do mesmo lado de um trapézio medem x e x + 20°. Quanto vale x?", ["70°", "80°", "90°", "100°"], 1, "x + x + 20 = 180, então 2x = 160 e x = 80°.", "trapezios", { calculation: true, visual: "trapezio", diagram: { tipo: "trapezio-angulos", angulos: ["x", "x + 20°"], forma: 80 } });
  addMaterialQuestion(P, "Médio", "Em um trapézio isósceles, um ângulo da base maior mede 70°. Quanto mede o ângulo adjacente da base menor?", ["70°", "90°", "100°", "110°"], 3, "Ângulos no mesmo lado não base são suplementares: 180° − 70° = 110°.", "trapezios", { calculation: true, visual: "trapezio", diagram: { tipo: "trapezio-angulos", angulos: ["70°", "x"], forma: 70, isosceles: true } });
  addMaterialQuestion(P, "Médio", "Os ângulos de um quadrilátero medem x, x + 20°, 100° e 120°. Quanto vale x?", ["50°", "60°", "70°", "80°"], 1, "x + x + 20 + 100 + 120 = 360. Assim, 2x = 120 e x = 60°.", "paralelogramosPropriedades", { calculation: true, visual: "quadrilatero-angulos", diagram: { tipo: "quadrilatero-quatro-angulos", angulos: ["x", "x + 20°", "100°", "120°"], forma: [60, 80, 100, 120] } });
  addMaterialQuestion(P, "Médio", "Um polígono regular tem 12 lados. Quanto mede seu ângulo central?", ["24°", "30°", "36°", "45°"], 1, "Ângulo central = 360° ÷ 12 = 30°.", "anguloCentralPoligonos", { calculation: true, visual: "poligono-regular", diagram: { tipo: "poligono-calculo", n: 12, centro: "12 lados", detalhe: "central = x" } });
  addMaterialQuestion(P, "Médio", "O ângulo central de um pentadecágono regular mede:", ["20°", "24°", "30°", "36°"], 1, "Pentadecágono tem 15 lados: 360° ÷ 15 = 24°.", "anguloCentralPoligonos", { calculation: true, visual: "poligono-regular", diagram: { tipo: "poligono-calculo", n: 15, centro: "15 lados", detalhe: "central = x" } });
  addMaterialQuestion(P, "Médio", "O ângulo central de um polígono regular mede 20°. Quantos lados ele possui?", ["15", "16", "18", "20"], 2, "n = 360° ÷ 20° = 18 lados.", "anguloCentralPoligonos", { calculation: true, visual: "poligono-angulos", diagram: { tipo: "poligono-calculo", n: 18, ocultarLados: true, centro: "n lados", detalhe: "central = 20°" } });
  addMaterialQuestion(P, "Médio", "Em um polígono regular, o ângulo central mede 30°. Quanto mede cada ângulo interno?", ["120°", "135°", "150°", "160°"], 2, "O externo também mede 30°. Como interno e externo são suplementares, o interno mede 180° − 30° = 150°.", "anguloCentralPoligonos", { calculation: true, visual: "poligono-angulos", diagram: { tipo: "poligono-central-interno", n: 12, central: "30°", interno: "x" } });
  addMaterialQuestion(P, "Médio", "Qual é a soma dos ângulos internos de um polígono de 18 lados?", ["2.520°", "2.700°", "2.880°", "3.060°"], 2, "S = (18 − 2) × 180° = 16 × 180° = 2.880°.", "anguloCentralPoligonos", { calculation: true, visual: "poligono-angulos", diagram: { tipo: "poligono-calculo", n: 18, centro: "18 lados", detalhe: "S = ?" } });

  addMaterialQuestion(P, "Difícil", "Quantas diagonais possui um dodecágono?", ["44", "48", "54", "60"], 2, "D = 12(12 − 3)/2 = 12 × 9/2 = 54.", "anguloCentralPoligonos", { calculation: true, visual: "poligono-diagonais", diagram: { tipo: "poligono-calculo", n: 12, centro: "12 lados", detalhe: "diagonais = ?" } });
  addMaterialQuestion(P, "Difícil", "Um polígono possui 35 diagonais. Quantos lados ele tem?", ["8", "9", "10", "12"], 2, "Testando n = 10: 10(10 − 3)/2 = 10 × 7/2 = 35.", "anguloCentralPoligonos", { calculation: true, visual: "poligono-diagonais", diagram: { tipo: "poligono-calculo", n: 10, ocultarLados: true, centro: "n lados", detalhe: "D = 35" } });
  addMaterialQuestion(P, "Difícil", "Na construção de um hexágono regular inscrito em uma circunferência de raio 7 cm, quanto mede cada lado?", ["3,5 cm", "7 cm", "14 cm", "21 cm"], 1, "No hexágono regular inscrito, cada lado tem a mesma medida do raio.", "construcoesFluxogramas", { calculation: true, visual: "hexagono-inscrito-angulos", diagram: { tipo: "hexagono-inscrito", raio: "7 cm", lado: "?" } });
  addMaterialQuestion(P, "Difícil", "Para construir um ângulo de 60°, depois de traçar a semirreta e um arco com centro no vértice, qual é o próximo passo essencial?", ["Alterar livremente a abertura do compasso", "Marcar, com a mesma abertura, um segundo arco a partir da primeira interseção", "Traçar imediatamente uma perpendicular", "Dividir a semirreta em seis partes"], 1, "A mesma abertura produz um triângulo equilátero; a nova interseção determina a segunda semirreta do ângulo de 60°.", "construcoesFluxogramas", { calculation: true, visual: "construcao-angulos", diagram: { tipo: "construcao-angulo-60" } });
})();

// Conteúdo explícito do item 3 da revisão de Geometria (classificação, condição de existência,
// soma dos ângulos internos e ângulo externo). Enunciados, alternativas, gabaritos e figuras
// originais permanecem intactos; só entram a resolução e, nas questões do material, o guia.
(() => {
  const configuracoes = {
    "geo-1": {
      passosResolucao: [
        {titulo: "Veja o que o enunciado informa", explicacao: "O enunciado fala só das medidas dos lados: as três são iguais. Por isso, procuramos um nome que classifique o triângulo pelos lados, e não pelos ângulos, como faz o nome “retângulo”.", expressao: "três lados com a mesma medida", foco: "três lados"},
        {titulo: "Compare com o nome isósceles", explicacao: "Isósceles é o triângulo que tem pelo menos dois lados iguais. Um triângulo com três lados iguais até cumpre essa condição, mas esse nome não conta que o terceiro lado também é igual. Existe um nome próprio para quando os três são iguais, e é ele que descreve esse triângulo por completo.", expressao: "isósceles: pelo menos dois lados iguais", foco: "pelo menos dois"},
        {titulo: "Dê o nome específico", explicacao: "O triângulo com os três lados de mesma medida chama-se equilátero. Escaleno é o oposto disso: nele, as três medidas são diferentes.", expressao: "Alternativa C — Equilátero", foco: "Equilátero", final: true, answer: "Equilátero"},
      ],
    },
    "geo-2": {
      passosResolucao: [
        {titulo: "Interprete a palavra “exatamente”", explicacao: "“Exatamente dois lados de mesma medida” diz duas coisas: há um par de lados iguais e o terceiro lado é diferente deles. Assim, o triângulo não é equilátero, que tem os três lados iguais, nem escaleno, que não tem nenhum par de lados iguais.", expressao: "dois lados iguais e um diferente", foco: "dois lados iguais"},
        {titulo: "Dê o nome dessa classificação", explicacao: "O triângulo que tem um par de lados iguais chama-se isósceles. Obtusângulo não responde à pergunta, porque esse nome informa que há um ângulo maior que 90° e não diz nada sobre lados iguais.", expressao: "Alternativa A — Isósceles", foco: "Isósceles", final: true, answer: "Isósceles"},
      ],
    },
    "geo-3": {
      passosResolucao: [
        {titulo: "Compare os lados dois a dois", explicacao: "Se as três medidas são diferentes, não existe nenhum par de lados iguais. Isso já afasta os nomes isósceles e equilátero, porque os dois exigem lados iguais.", expressao: "nenhum par de lados iguais", foco: "nenhum par"},
        {titulo: "Não confunda lados com ângulos", explicacao: "O triângulo da figura tem os três ângulos menores que 90°, e por isso também pode ser chamado de acutângulo. Mas esse nome descreve os ângulos, e a pergunta quer o nome que descreve os lados.", expressao: "50°, 60° e 70° falam dos ângulos, não dos lados", foco: "50°, 60° e 70°"},
        {titulo: "Dê o nome ligado aos lados", explicacao: "Na classificação pelos lados, o triângulo com três medidas diferentes chama-se escaleno.", expressao: "Alternativa B — Escaleno", foco: "Escaleno", final: true, answer: "Escaleno"},
      ],
    },
    "geo-4": {
      passosResolucao: [
        {titulo: "Reconheça o ângulo de 90°", explicacao: "O ângulo de 90° é chamado de ângulo reto. É o mesmo do canto de uma folha de papel. Como a informação dada é sobre um ângulo, o triângulo será classificado pelos ângulos.", expressao: "90° = ângulo reto", foco: "90°"},
        {titulo: "Veja como são os outros dois ângulos", explicacao: "Os três ângulos internos somam 180°. Tirando o de 90°, sobram 90° para dividir entre os outros dois, então cada um deles é menor que 90°. Isso mostra que o triângulo não tem um segundo ângulo reto nem um ângulo maior que 90°.", expressao: "180° − 90° = 90° para os outros dois", foco: "para os outros dois"},
        {titulo: "Dê o nome a partir do ângulo reto", explicacao: "O triângulo que tem um ângulo reto chama-se retângulo. Ele não é acutângulo, pois nem todos os ângulos são menores que 90°, e não é obtusângulo, pois nenhum passa de 90°. Também não pode ser equilátero, porque nesse caso os três ângulos mediriam 60°.", expressao: "Alternativa C — Retângulo", foco: "Retângulo", final: true, answer: "Retângulo"},
      ],
    },
    "geo-7": {
      passosResolucao: [
        {titulo: "Reconheça o tipo dos ângulos", explicacao: "Um ângulo menor que 90° é chamado de ângulo agudo. O enunciado diz que os três ângulos do triângulo são assim. A figura mostra um exemplo, com três ângulos de 60°.", expressao: "60° < 90°: ângulo agudo", foco: "60°"},
        {titulo: "Perceba por que são necessários os três", explicacao: "Ter dois ângulos agudos não basta para classificar, porque todo triângulo tem pelo menos dois: se dois ângulos medissem 90° ou mais, só eles já somariam 180° ou mais, e não sobraria medida para o terceiro. É o maior ângulo que faz a diferença: no triângulo retângulo ele mede 90° e no obtusângulo ele passa de 90°. Aqui, até o maior é menor que 90°.", expressao: "maior ângulo < 90°", foco: "maior ângulo"},
        {titulo: "Dê o nome dessa classificação", explicacao: "O triângulo com os três ângulos agudos chama-se acutângulo. Escaleno não serve como resposta, porque informa que os lados são diferentes; o triângulo da figura, por exemplo, tem os três ângulos agudos e não é escaleno.", expressao: "Alternativa A — Acutângulo", foco: "Acutângulo", final: true, answer: "Acutângulo"},
      ],
    },
    "geo-5": {
      passosResolucao: [
        {titulo: "Imagine uma reta paralela à base", explicacao: "Para juntar os três ângulos em um só lugar, chame de A o vértice do alto e de B e C os vértices da base. Imagine uma reta r que passa por A e é paralela à base BC. Essa reta pode ser traçada em qualquer triângulo.", expressao: "r passa por A e é paralela a BC", foco: "paralela a BC"},
        {titulo: "Leve os ângulos da base para junto de A", explicacao: "O lado AB corta as duas paralelas. O ângulo que ele forma com r, do lado de fora do triângulo, é igual a B̂. Os dois são alternos internos: ficam entre as paralelas e em lados opostos da reta que as corta. Quando as retas são paralelas, ângulos nessa posição têm a mesma medida. Pelo mesmo motivo, o ângulo entre AC e r é igual a Ĉ.", expressao: "ângulos ao lado de Â: B̂ e Ĉ", foco: "B̂ e Ĉ"},
        {titulo: "Junte os três ângulos sobre a reta", explicacao: "Agora B̂, Â e Ĉ estão lado a lado, com o vértice em A. Juntos, eles ocupam todo um lado da reta r, sem sobra e sem sobreposição. Essa abertura é uma meia-volta, ou seja, metade da volta completa de 360°.", expressao: "B̂ + Â + Ĉ = 360° ÷ 2", foco: "360° ÷ 2"},
        {titulo: "Calcule a meia-volta e confira na figura", explicacao: "A metade de 360° é 180°, e essa é a soma dos ângulos internos. Os ângulos da figura confirmam: 50° + 60° = 110° e 110° + 70° = 180°. Como a reta paralela pode ser traçada em qualquer triângulo, a soma é sempre essa.", expressao: "Alternativa B — 180°", foco: "180°", final: true, answer: "180°"},
      ],
    },
    "geo-11": {
      passosResolucao: [
        {titulo: "Entenda quando três lados se fecham", explicacao: "Imagine o maior lado deitado e os outros dois presos nas pontas dele. Para se encontrarem fora dessa linha e formarem o terceiro vértice, os dois menores juntos precisam medir mais que o maior. Se a soma for menor, eles não se alcançam; se for igual, ficam deitados sobre o maior lado. Por isso, basta somar os dois menores e comparar com o maior.", expressao: "menor + médio > maior", foco: "> maior"},
        {titulo: "Teste as medidas da alternativa A", explicacao: "Os dois lados menores medem 2 cm e 3 cm. Juntos, eles têm 5 cm e não alcançam os 6 cm do maior lado. O triângulo não se fecha.", expressao: "A: 2 + 3 = 5 e 5 < 6", foco: "5 < 6"},
        {titulo: "Faça o mesmo teste em B e em D", explicacao: "Em B, os menores somam 4 + 4 = 8 cm, e o maior mede 9 cm. Em D, os menores somam 1 + 2 = 3 cm, e o maior mede 4 cm. Nos dois casos, a soma também é menor que o maior lado, e o triângulo não se fecha.", expressao: "B: 8 < 9 ; D: 3 < 4", foco: "8 < 9 ; D: 3 < 4"},
        {titulo: "Teste as medidas da alternativa C", explicacao: "Os dois lados menores medem 5 cm e 6 cm. Juntos, eles têm 11 cm, mais que os 8 cm do maior lado. Agora os dois lados se encontram e fecham o triângulo.", expressao: "C: 5 + 6 = 11 e 11 > 8", foco: "11 > 8"},
        {titulo: "Escolha as medidas que passaram no teste", explicacao: "Somente as medidas 5 cm, 6 cm e 8 cm têm a soma dos dois menores maior que o terceiro lado. São elas que podem formar um triângulo.", expressao: "Alternativa C — 5 cm, 6 cm e 8 cm", foco: "5 cm, 6 cm e 8 cm", final: true, answer: "5 cm, 6 cm e 8 cm"},
      ],
    },
    "geo-12": {
      passosResolucao: [
        {titulo: "Use os ângulos para comparar os lados", explicacao: "Dois ângulos medem 45°. Imagine dobrar o triângulo juntando os vértices desses dois ângulos. Como as medidas são iguais, um ângulo cai exatamente sobre o outro. Por isso, os dois lados que saem do vértice de 90° também se sobrepõem: eles têm a mesma medida. O terceiro lado fica à frente do ângulo de 90°, que é o maior, e por isso é mais comprido que os outros dois.", expressao: "45° e 45° → dois lados iguais", foco: "45° e 45°"},
        {titulo: "Observe o maior ângulo", explicacao: "Para classificar pelos ângulos, olhamos o maior deles. Aqui, ele mede exatamente 90°, ou seja, é um ângulo reto.", expressao: "maior ângulo = 90° → ângulo reto", foco: "90°"},
        {titulo: "Junte as duas classificações", explicacao: "Com exatamente dois lados iguais, o triângulo é isósceles; com um ângulo reto, é retângulo. A alternativa precisa acertar os dois nomes. “Equilátero e retângulo”, por exemplo, é impossível, pois todo equilátero tem três ângulos de 60°.", expressao: "Alternativa B — Isósceles e retângulo", foco: "Isósceles e retângulo", final: true, answer: "Isósceles e retângulo"},
      ],
    },
    "geo-16": {
      passosResolucao: [
        {titulo: "Relacione o ângulo externo com o vizinho", explicacao: "Na figura, chame de ê o ângulo externo, marcado com “?”, e de Ĉ o ângulo interno ao lado dele. Como um lado do triângulo foi prolongado em linha reta, ê e Ĉ juntos completam uma meia-volta, que mede 180°.", expressao: "ê + Ĉ = 180°", foco: "ê + Ĉ"},
        {titulo: "Escreva a soma dos ângulos internos", explicacao: "Chame de Â e B̂ os outros dois ângulos internos, que não encostam em ê. Em todo triângulo, os três ângulos internos também somam 180°.", expressao: "Â + B̂ + Ĉ = 180°", foco: "Â + B̂ + Ĉ"},
        {titulo: "Compare as duas somas", explicacao: "As duas somas têm o mesmo total, 180°, e as duas incluem Ĉ. Se tirarmos Ĉ de cada uma, o que sobra também tem de ser igual: na primeira sobra ê e na segunda sobram Â e B̂.", expressao: "ê = Â + B̂", foco: "ê = Â + B̂"},
        {titulo: "Confira com as medidas da figura", explicacao: "O interno vizinho mede 70°, então o externo mede 180° − 70° = 110°. Os outros dois internos medem 45° e 65°, e a soma deles também é 110°.", expressao: "45° + 65° = 110°", foco: "45° + 65°"},
        {titulo: "Escreva a relação em palavras", explicacao: "Os ângulos Â e B̂ são os internos não adjacentes, isto é, os que não são vizinhos do externo. Portanto, o ângulo externo é igual à soma deles. O exemplo da figura também mostra que ele não precisa ser 90° nem metade do vizinho: 110° não é metade de 70°.", expressao: "Alternativa A — À soma dos dois ângulos internos não adjacentes", foco: "soma dos dois ângulos internos", final: true, answer: "À soma dos dois ângulos internos não adjacentes"},
      ],
    },
    "geo-33": {
      passosResolucao: [
        {titulo: "Trace a mediana de um dos vértices", explicacao: "Considere o lado AB da figura, chame de C o vértice do alto e de M o ponto médio de AB. O segmento CM é uma mediana, porque liga um vértice ao ponto médio do lado oposto.", expressao: "AM = MB = 6 cm", foco: "6 cm"},
        {titulo: "Compare as duas metades do triângulo", explicacao: "A mediana CM separa o triângulo em duas metades. Elas têm CA = CB, porque o triângulo é equilátero, AM = MB, porque M é ponto médio, e o lado CM em comum. Com os três lados respectivamente iguais, as metades são congruentes: têm a mesma forma e o mesmo tamanho. É o caso lado-lado-lado (LLL).", expressao: "△CAM ≅ △CBM (LLL)", foco: "LLL"},
        {titulo: "Veja que CM também é bissetriz", explicacao: "Em figuras congruentes, os ângulos correspondentes são iguais. Então os dois ângulos que CM forma no vértice C são iguais, e CM divide o ângulo Ĉ ao meio. Isso é o que faz uma bissetriz.", expressao: "∠ACM = ∠BCM", foco: "∠ACM = ∠BCM"},
        {titulo: "Veja que CM também é altura e mediatriz", explicacao: "Os dois ângulos em M também são iguais e, juntos, formam a meia-volta de 180° sobre AB. Logo, cada um mede 90°. Como CM sai de um vértice e é perpendicular ao lado oposto, é uma altura. Como a reta CM é perpendicular a AB no ponto médio, é a mediatriz desse lado.", expressao: "180° ÷ 2 = 90° → CM ⟂ AB", foco: "CM ⟂ AB"},
        {titulo: "Repita a ideia nos outros dois lados", explicacao: "No equilátero, os três lados são iguais, então o mesmo raciocínio vale para as linhas que partem de A e de B. Há três direções, uma para cada vértice, e em cada uma delas a mediana, a altura, a bissetriz e a mediatriz ficam sobre a mesma reta.", expressao: "AB = BC = CA", foco: "AB = BC = CA"},
        {titulo: "Conclua o que acontece com as quatro linhas", explicacao: "A mediana, a altura e a bissetriz que saem de um mesmo vértice são o mesmo segmento, e a mediatriz do lado oposto é a reta que contém esse segmento. É nesse sentido que as quatro linhas coincidem em cada uma das três direções.", expressao: "Alternativa B — Coincidem em cada direção", foco: "Coincidem em cada direção", final: true, answer: "Coincidem em cada direção"},
      ],
    },
    "geo-material-1": {
      guiaGeometria: "item3DesigualdadeCompleta",
      passosResolucao: [
        {titulo: "Compare o lado a com o outro caminho", explicacao: "Pense em ir de uma ponta à outra do lado a. Dá para ir direto, andando a, ou passar pelo vértice do alto, andando b + c. O caminho em linha reta é sempre o mais curto, então a é menor que b + c.", expressao: "a < b + c", foco: "a < b + c"},
        {titulo: "Use a mesma ideia nos lados b e c", explicacao: "Os lados b e c também são caminhos em linha reta entre dois vértices. Para cada um deles, o outro caminho passa pelos dois lados restantes e é mais comprido.", expressao: "b < a + c ; c < a + b", foco: "b < a + c ; c < a + b"},
        {titulo: "Veja por que a condição precisa ser completa", explicacao: "Não basta que uma das comparações dê certo. Com medidas 3, 4 e 10, temos 3 < 4 + 10 e 4 < 3 + 10, mas 10 não é menor que 3 + 4 = 7. Os lados de 3 e 4 não alcançam as pontas do lado de 10, e o triângulo não se fecha. As três comparações precisam valer ao mesmo tempo.", expressao: "3, 4 e 10: 10 > 3 + 4, não fecha", foco: "10 > 3 + 4"},
        {titulo: "Escreva as três comparações em uma frase", explicacao: "As três desigualdades dizem a mesma coisa para a, para b e para c: cada lado é menor que a soma dos outros dois. Cuidado com o número 180: ele aparece na soma dos ângulos internos, em graus, e não na soma dos lados.", expressao: "Alternativa A — Cada lado deve ser menor que a soma dos outros dois", foco: "menor que a soma dos outros dois", final: true, answer: "Cada lado deve ser menor que a soma dos outros dois"},
      ],
    },
    "geo-material-2": {
      guiaGeometria: "item3DesigualdadeCompleta",
      passosResolucao: [
        {titulo: "Encontre até onde a pode crescer", explicacao: "O lado a é o caminho em linha reta entre dois vértices. O outro caminho entre eles passa pelos lados b e c e é mais comprido. Por isso, a precisa ser menor que b + c.", expressao: "a < b + c", foco: "b + c"},
        {titulo: "Use o lado b para achar um limite mínimo", explicacao: "O lado a também não pode ser pequeno demais. Pela mesma ideia do caminho mais curto, b é menor que a + c. Subtraindo c dos dois lados da desigualdade, a fica sozinho, e descobrimos que ele é maior que b − c.", expressao: "b < a + c → b − c < a", foco: "b − c < a"},
        {titulo: "Faça a mesma conta com o lado c", explicacao: "O lado c também é menor que a soma dos outros dois: c < a + b. Subtraindo b dos dois lados da desigualdade, descobrimos que a também precisa ser maior que c − b.", expressao: "c < a + b → c − b < a", foco: "c − b < a"},
        {titulo: "Junte os dois limites mínimos", explicacao: "Agora, a precisa ser maior que b − c e também que c − b. Essas diferenças são opostas, como 5 e −5, ou valem zero quando b = c. Basta que a supere a que não é negativa. Ela é escrita |b − c|, que se lê “módulo de b menos c” e indica a diferença entre b e c sem o sinal de menos.", expressao: "a > |b − c|", foco: "a > |b − c|"},
        {titulo: "Teste os limites com números", explicacao: "Se b = 7 e c = 12, a diferença é 5 e a soma é 19. Com a = 5, os lados 5 e 7 somam 12 e ficam deitados sobre o lado de 12. Com a = 19, os lados 7 e 12 ficam deitados sobre o de 19. Nenhum dos dois casos fecha um triângulo, então a deve ficar entre 5 e 19, sem ser igual a eles.", expressao: "b = 7 e c = 12: 5 < a < 19", foco: "5 < a < 19"},
        {titulo: "Reúna os dois limites", explicacao: "O terceiro lado precisa ser maior que a diferença entre os outros dois e menor que a soma deles. Escrevendo as duas condições juntas, obtemos o intervalo pedido.", expressao: "Alternativa B — |b − c| < a < b + c", foco: "|b − c| < a < b + c", final: true, answer: "|b − c| < a < b + c"},
      ],
    },
    "geo-material-3": {
      guiaGeometria: "item3DesigualdadeCompleta",
      passosResolucao: [
        {titulo: "Compare a situação com a regra do triângulo", explicacao: "Na figura, a é o maior segmento. Para haver triângulo, ele teria de ser menor que a soma dos outros dois, porque o caminho em linha reta é mais curto que o caminho que passa pelo terceiro vértice. Aqui, porém, ele é igual à soma.", expressao: "triângulo: a < b + c ; aqui: a = b + c", foco: "a = b + c"},
        {titulo: "Tente montar a figura com os segmentos", explicacao: "Deixe a deitado e prenda b em uma ponta e c na outra. Deitados sobre a, os dois se encontram e cobrem todo o comprimento, sem sobra. Se levantarmos qualquer um deles, as pontas se afastam e não se tocam mais. Com 3 cm, 4 cm e 7 cm, por exemplo, só há encontro com os segmentos de 3 cm e 4 cm deitados sobre o de 7 cm.", expressao: "3 + 4 = 7: sem sobra para levantar", foco: "sem sobra"},
        {titulo: "Interprete o resultado da montagem", explicacao: "Como b e c só se encontram deitados sobre a, os três segmentos ficam na mesma linha. Falta um vértice fora dela, e por isso não aparece triângulo de nenhum tipo: nem retângulo, nem equilátero, nem isósceles.", expressao: "Alternativa C — Os segmentos ficam alinhados e não formam triângulo", foco: "alinhados", final: true, answer: "Os segmentos ficam alinhados e não formam triângulo"},
      ],
    },
    "geo-material-4": {
      guiaGeometria: "item3LadoAnguloOposto",
      passosResolucao: [
        {titulo: "Encontre o ângulo oposto ao maior lado", explicacao: "Um ângulo é oposto a um lado quando fica à frente dele, no vértice que não pertence a esse lado. Na figura, o maior lado é a base, de 9 cm. Chame as pontas dela de A e B e o vértice do alto de C. O ângulo oposto à base é Ĉ.", expressao: "AB = 9 cm, oposto a Ĉ", foco: "9 cm"},
        {titulo: "Marque o lado AC sobre a base", explicacao: "Para comparar Ĉ com B̂, copie a figura no caderno e marque na base um ponto P de modo que AP tenha a mesma medida de AC. Como a base é maior que AC, o ponto P fica entre A e B. Ligue P a C. O triângulo APC fica com dois lados iguais, então os ângulos opostos a esses lados também são iguais.", expressao: "AP = AC → ∠ACP = ∠APC", foco: "AP = AC"},
        {titulo: "Compare um desses ângulos com B̂", explicacao: "Olhe agora para o triângulo PBC. O segmento PA prolonga o lado BP, por isso ∠APC é um ângulo externo desse triângulo. Um ângulo externo é igual à soma dos dois internos que não são vizinhos dele: aqui, B̂ e ∠PCB. Como ele é B̂ mais outro ângulo, é maior que B̂.", expressao: "∠APC = B̂ + ∠PCB → ∠APC > B̂", foco: "∠APC > B̂"},
        {titulo: "Compare Ĉ com B̂ e com Â", explicacao: "O ângulo ∠ACP é só uma parte de Ĉ, porque P está entre A e B. Então Ĉ é maior que ∠ACP, que é igual a ∠APC, que já é maior que B̂. A base também é maior que BC. Por isso, podemos repetir a marcação a partir de B, com um segmento da mesma medida de BC, e o mesmo raciocínio mostra que Ĉ é maior que Â.", expressao: "Ĉ > B̂ ; Ĉ > Â", foco: "Ĉ > B̂ ; Ĉ > Â"},
        {titulo: "Estenda a conclusão a outros triângulos", explicacao: "A comparação só usou o fato de AB ser maior que os outros lados, por isso vale em qualquer triângulo que tenha um lado maior que os demais: ele fica oposto ao maior ângulo. Esse ângulo não precisa ser de 90°, e os ângulos das pontas do lado são vizinhos dele, não opostos.", expressao: "Alternativa B — Ao maior ângulo", foco: "maior ângulo", final: true, answer: "Ao maior ângulo"},
      ],
    },
    "geo-material-5": {
      guiaGeometria: "item3LadoAnguloOposto",
      passosResolucao: [
        {titulo: "Localize os ângulos iguais e os lados opostos", explicacao: "Chame de A e B os vértices da base e de C o vértice do alto, com Â = B̂. O lado oposto a um ângulo é o que fica à frente dele, sem passar pelo seu vértice. Assim, CB é oposto a Â e CA é oposto a B̂.", expressao: "Â = B̂ ; lados opostos: CB e CA", foco: "CB e CA"},
        {titulo: "Divida o ângulo do alto ao meio", explicacao: "Trace de C uma linha que divida o ângulo Ĉ em duas partes iguais e chame de P o ponto em que ela chega à base. Surgem dois triângulos, cada um com metade de Ĉ. Como Â = B̂ e os três ângulos de cada triângulo somam 180°, os ângulos que restam, em P, também são iguais.", expressao: "∠APC = ∠BPC", foco: "∠APC = ∠BPC"},
        {titulo: "Compare os dois triângulos formados", explicacao: "Os dois triângulos têm o lado CP em comum e, nas pontas desse lado, ângulos iguais: as metades de Ĉ, em C, e os que acabamos de comparar, em P. Um lado e os dois ângulos das suas pontas determinam o triângulo, então um é a cópia espelhada do outro. Por isso, CA e CB têm a mesma medida, como os dois lados de 7 cm da figura.", expressao: "CA = CB = 7 cm", foco: "7 cm"},
        {titulo: "Use o nome dado a lados de mesma medida", explicacao: "Lados de mesma medida são chamados de congruentes. Eles não podem ser paralelos, porque se encontram no vértice C, e só seriam perpendiculares se o ângulo em C medisse 90°, o que o enunciado não afirma.", expressao: "Alternativa C — Congruentes", foco: "Congruentes", final: true, answer: "Congruentes"},
      ],
    },
    "geo-material-6": {
      guiaGeometria: "item3ExternosTriangulo",
      passosResolucao: [
        {titulo: "Junte cada externo ao seu vizinho interno", explicacao: "O ângulo externo aparece quando prolongamos um lado do triângulo. Ele e o ângulo interno do mesmo vértice ficam lado a lado sobre uma linha reta e, juntos, medem 180°. Na figura, isso acontece com o ângulo de 70° e o marcado com “?”.", expressao: "70° + externo = 180°", foco: "70°"},
        {titulo: "Some os pares dos três vértices", explicacao: "Em cada vértice, há um par como esse, e cada par soma 180°. Os três pares juntos reúnem os três externos e os três internos.", expressao: "3 externos + 3 internos = 3 × 180° = 540°", foco: "3 × 180° = 540°"},
        {titulo: "Retire os ângulos internos do total", explicacao: "Queremos só os externos, então precisamos descontar os internos. Em todo triângulo, os três internos somam 180°. O que sobra é a soma dos externos.", expressao: "540° − 180° = 360°", foco: "540° − 180°"},
        {titulo: "Confira com os ângulos da figura", explicacao: "Os internos medem 45°, 65° e 70°. Os externos correspondentes são 180° − 45° = 135°, 180° − 65° = 115° e 180° − 70° = 110°. Somando os três, chegamos ao mesmo resultado.", expressao: "135° + 115° + 110° = 360°", foco: "135° + 115° + 110°"},
        {titulo: "Conclua para qualquer triângulo", explicacao: "O cálculo não dependeu das medidas de cada ângulo, então vale para todo triângulo: os três externos, um por vértice, somam 360°. Não confunda com 180°, que é a soma dos três internos.", expressao: "Alternativa D — 360°", foco: "360°", final: true, answer: "360°", rotuloFigura: "110°"},
      ],
    },
    "geo-material-7": {
      guiaGeometria: "item3ExternosTriangulo",
      passosResolucao: [
        {titulo: "Veja quanto falta ao ângulo vizinho", explicacao: "Na figura, chame de ê o ângulo externo, marcado com “?”, e de Ĉ o interno que fica ao lado dele. Os dois estão sobre uma linha reta e somam 180°. Portanto, ê é o que falta a Ĉ para completar 180°.", expressao: "ê = 180° − Ĉ", foco: "ê"},
        {titulo: "Faça a mesma conta com os internos", explicacao: "Chame de Â e B̂ os outros dois ângulos internos. Como Â, B̂ e Ĉ somam 180° em todo triângulo, Â e B̂ juntos também são o que falta a Ĉ para completar 180°.", expressao: "Â + B̂ = 180° − Ĉ", foco: "Â + B̂"},
        {titulo: "Iguale as duas quantidades", explicacao: "Tanto ê quanto Â + B̂ valem 180° − Ĉ. Se duas quantidades são iguais a uma terceira, são iguais entre si.", expressao: "ê = Â + B̂", foco: "ê = Â + B̂"},
        {titulo: "Teste a igualdade na figura", explicacao: "Ao lado do externo está o ângulo de 70°, então ê = 180° − 70° = 110°. Os outros internos medem 45° e 65° e, juntos, também dão 110°.", expressao: "110° = 45° + 65°", foco: "45° + 65°"},
        {titulo: "Identifique os ângulos que foram somados", explicacao: "Â e B̂ são os internos não adjacentes, ou seja, os que não ficam ao lado do externo. A soma deles é sempre igual a ê. Já o valor 120° não é fixo: ele aparece quando o interno vizinho mede 60°, como no equilátero, mas na figura o externo mede 110°.", expressao: "Alternativa A — À soma dos dois internos não adjacentes", foco: "soma dos dois internos", final: true, answer: "À soma dos dois internos não adjacentes"},
      ],
    },
    "geo-material-19": {
      guiaGeometria: "item3TriangulosEspeciais",
      passosResolucao: [
        {titulo: "Lembre como cada ponto é formado", explicacao: "Cada ponto notável é o encontro de três linhas do mesmo tipo. O baricentro é o encontro das medianas; o incentro, das bissetrizes; o circuncentro, das mediatrizes; e o ortocentro, das alturas. Então, para saber quais pontos coincidem, precisamos descobrir quais dessas linhas coincidem.", expressao: "ponto notável = encontro de linhas do mesmo tipo", foco: "encontro de linhas"},
        {titulo: "Divida o equilátero por uma mediana", explicacao: "Chame de A o vértice do alto e de B e C os da base. A mediana AM liga A ao ponto médio M da base e forma duas metades. Elas têm AB = AC, porque o triângulo é equilátero, BM = MC, porque M é ponto médio, e AM em comum. Com os três lados respectivamente iguais, as metades são congruentes, isto é, têm a mesma forma e o mesmo tamanho. É o caso lado-lado-lado (LLL).", expressao: "△ABM ≅ △ACM (LLL)", foco: "LLL"},
        {titulo: "Compare os ângulos formados em A", explicacao: "Como as metades são congruentes, os dois ângulos que AM forma em A são iguais. A mediana divide o ângulo Â ao meio, então ela também é bissetriz.", expressao: "∠BAM = ∠CAM", foco: "∠BAM = ∠CAM"},
        {titulo: "Descubra a medida dos ângulos em M", explicacao: "Os dois ângulos em M também são iguais e somam 180°, pois estão sobre o lado BC. Cada um mede 90°. Assim, AM é perpendicular a BC: é altura, porque sai do vértice A, e está na mediatriz de BC, porque passa pelo ponto médio desse lado.", expressao: "180° ÷ 2 = 90° → AM ⟂ BC", foco: "AM ⟂ BC"},
        {titulo: "Use o mesmo raciocínio em B e em C", explicacao: "Os três lados são iguais, então nada muda se começarmos por B ou por C. As três retas que contêm as medianas são também as retas das bissetrizes, das mediatrizes e das alturas.", expressao: "AB = BC = CA → as mesmas três retas", foco: "as mesmas três retas"},
        {titulo: "Localize o encontro dessas retas", explicacao: "Três retas diferentes que se encontram têm um único ponto em comum. Como as linhas dos quatro tipos estão nas mesmas três retas, o ponto de encontro é o mesmo para todas. Logo, os quatro pontos notáveis coincidem, e não apenas dois deles.", expressao: "Alternativa C — Baricentro, incentro, circuncentro e ortocentro", foco: "Baricentro, incentro, circuncentro e ortocentro", final: true, answer: "Baricentro, incentro, circuncentro e ortocentro"},
      ],
    },
    "geo-material-20": {
      guiaGeometria: "item3TriangulosEspeciais",
      passosResolucao: [
        {titulo: "Identifique os lados iguais e a mediana", explicacao: "Chame de A o vértice do alto, em que se encontram os lados iguais AB e AC, e de BC a base. A mediana relativa à base liga A ao ponto médio M, que divide a base em duas partes de 6 cm.", expressao: "AB = AC ; BM = MC = 6 cm", foco: "6 cm"},
        {titulo: "Compare as duas metades do triângulo", explicacao: "A mediana forma os triângulos ABM e ACM. Eles têm AB = AC, BM = MC e o lado AM em comum. Como os três lados de um são iguais aos três lados do outro, os triângulos são congruentes, isto é, têm a mesma forma e o mesmo tamanho. É o caso lado-lado-lado (LLL).", expressao: "△ABM ≅ △ACM (LLL)", foco: "LLL"},
        {titulo: "Compare os ângulos formados em A", explicacao: "Em triângulos congruentes, os ângulos correspondentes são iguais. Por isso, AM divide o ângulo do vértice A em duas partes de mesma medida.", expressao: "∠BAM = ∠CAM", foco: "∠BAM = ∠CAM"},
        {titulo: "Descubra a medida dos ângulos em M", explicacao: "Os dois ângulos em M também são correspondentes, então são iguais. Como estão lado a lado sobre a base, somam 180°, e cada um mede 90°. A mediana é, portanto, perpendicular à base.", expressao: "180° ÷ 2 = 90° → AM ⟂ BC", foco: "AM ⟂ BC"},
        {titulo: "Dê nome às duas propriedades encontradas", explicacao: "O segmento que sai de um vértice e é perpendicular ao lado oposto é uma altura. O que divide o ângulo do vértice em duas partes iguais é uma bissetriz. A mediana AM faz as duas coisas ao mesmo tempo.", expressao: "Alternativa B — Altura e bissetriz do ângulo do vértice", foco: "Altura e bissetriz", final: true, answer: "Altura e bissetriz do ângulo do vértice"},
      ],
    },
  };

  perguntas.forEach((questao) => {
    const configuracao = configuracoes[questao.aprenderId];
    if (configuracao) Object.assign(questao, configuracao);
  });
})();

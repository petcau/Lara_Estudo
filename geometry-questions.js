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
        { titulo: "Marque o ponto de construção", explicacao: "O ponto O pertence à reta inicial e será o vértice do ângulo construído.", expressao: "O ∈ r", foco: "O", estadoVisual: "base" },
        { titulo: "Marque pontos equidistantes", explicacao: "Com centro em O, use uma única abertura do compasso para marcar A e B na reta inicial.", expressao: "AO = BO", foco: "AO = BO", estadoVisual: "pontos-ab" },
        { titulo: "Cruze arcos de raio comum", explicacao: "Sem mudar a nova abertura, trace um arco com centro em A e outro com centro em B; a interseção é P.", expressao: "AP = BP", foco: "AP = BP", estadoVisual: "arcos-comuns" },
        { titulo: "Una os pontos O e P", explicacao: "A reta que passa por O e P é o eixo de simetria dos pontos A e B.", expressao: "s = OP", foco: "OP", estadoVisual: "reta-perpendicular" },
        { titulo: "Reconheça o ângulo reto", explicacao: "Como O e P são equidistantes de A e B, a reta OP encontra AB formando quatro ângulos congruentes.", expressao: "m(∠(r,s)) = 90°", foco: "90°", estadoVisual: "marcador-90" },
        { titulo: "Verifique a volta completa", explicacao: "Os quatro ângulos congruentes ao redor de O completam exatamente uma volta.", expressao: "4 × 90° = 360°", foco: "360°", estadoVisual: "verificacao" },
        { titulo: "Conclua", explicacao: "A alternativa que apresenta a relação exigida é a correta.", expressao: "Alternativa A — Duas retas perpendiculares", foco: "90°", estadoVisual: "final", final: true, answer: "Duas retas perpendiculares" },
      ],
    },
    "geo-70": {
      passosResolucao: [
        { titulo: "Identifique o ângulo inicial", explicacao: "O ângulo dado é reto e sua medida total é 90°.", expressao: "θ = 90°", foco: "90°", estadoVisual: "base" },
        { titulo: "Trace a divisão simbólica", explicacao: "A semirreta interna representa a divisão do ângulo, ainda sem calcular as medidas das partes.", expressao: "semirreta interna", foco: "semirreta", estadoVisual: "bissetriz-simbolica" },
        { titulo: "Iguale as duas partes", explicacao: "Pela propriedade da bissetriz, as medidas α e β são iguais.", expressao: "α = β = θ ÷ 2", foco: "α = β", estadoVisual: "partes-iguais" },
        { titulo: "Substitua a medida", explicacao: "Troque θ pela medida do ângulo inicial.", expressao: "α = β = 90° ÷ 2", foco: "90° ÷ 2", estadoVisual: "substituicao" },
        { titulo: "Efetue a divisão", explicacao: "Divida a medida total em duas partes iguais.", expressao: "90° ÷ 2 = 45°", foco: "45°", estadoVisual: "resultado" },
        { titulo: "Verifique a soma", explicacao: "As duas partes recompõem o ângulo reto.", expressao: "45° + 45° = 90°", foco: "90°", estadoVisual: "verificacao" },
        { titulo: "Conclua", explicacao: "O traçado que divide o ângulo reto em duas partes iguais produz a medida pedida.", expressao: "Alternativa B — Traçando a bissetriz do ângulo de 90°", foco: "45°", estadoVisual: "final", final: true, answer: "Traçando a bissetriz do ângulo de 90°" },
      ],
    },
    "geo-75": {
      passosResolucao: [
        { titulo: "Identifique o ângulo inicial", explicacao: "A construção já fornece um ângulo total de 60°.", expressao: "θ = 60°", foco: "60°", estadoVisual: "base" },
        { titulo: "Trace a divisão simbólica", explicacao: "A semirreta interna representa a divisão do ângulo, ainda sem calcular as medidas das partes.", expressao: "semirreta interna", foco: "semirreta", estadoVisual: "bissetriz-simbolica" },
        { titulo: "Iguale as duas partes", explicacao: "Pela propriedade da bissetriz, as medidas α e β são iguais.", expressao: "α = β = θ ÷ 2", foco: "α = β", estadoVisual: "partes-iguais" },
        { titulo: "Substitua a medida", explicacao: "Troque θ pela medida conhecida.", expressao: "α = β = 60° ÷ 2", foco: "60° ÷ 2", estadoVisual: "substituicao" },
        { titulo: "Efetue a divisão", explicacao: "Divida o ângulo total em duas partes iguais.", expressao: "60° ÷ 2 = 30°", foco: "30°", estadoVisual: "resultado" },
        { titulo: "Verifique a soma", explicacao: "As duas partes recompõem o ângulo inicial.", expressao: "30° + 30° = 60°", foco: "60°", estadoVisual: "verificacao" },
        { titulo: "Conclua", explicacao: "O procedimento que divide o ângulo de 60° igualmente produz a medida solicitada.", expressao: "Alternativa A — Traçando sua bissetriz", foco: "30°", estadoVisual: "final", final: true, answer: "Traçando sua bissetriz" },
      ],
    },
    "geo-76": {
      passosResolucao: [
        { titulo: "Trace o primeiro arco", explicacao: "Com centro em O e abertura r, o primeiro arco marca Q na semirreta.", expressao: "raio r", foco: "r", estadoVisual: "primeiro-arco" },
        { titulo: "Trace o segundo arco", explicacao: "Sem alterar a abertura, use Q como centro; a interseção dos arcos é P.", expressao: "mesma abertura r", foco: "r", estadoVisual: "segundo-arco" },
        { titulo: "Una os três pontos", explicacao: "Ligue O a P e P a Q para explicitar os três segmentos da construção.", expressao: "△OPQ", foco: "OPQ", estadoVisual: "triangulo" },
        { titulo: "Leia o primeiro raio", explicacao: "Q pertence ao arco de centro O e raio r.", expressao: "OQ = r", foco: "OQ = r", estadoVisual: "oq-r" },
        { titulo: "Leia o segundo raio de centro O", explicacao: "P também pertence ao arco de centro O e raio r.", expressao: "OP = r", foco: "OP = r", estadoVisual: "op-r" },
        { titulo: "Leia o raio de centro Q", explicacao: "P pertence ao arco de centro Q, traçado com a mesma abertura r.", expressao: "PQ = r", foco: "PQ = r", estadoVisual: "pq-r" },
        { titulo: "Combine as igualdades", explicacao: "Os três segmentos têm o mesmo comprimento porque todos medem r.", expressao: "OP = OQ = PQ", foco: "OP = OQ = PQ", estadoVisual: "lados-congruentes" },
        { titulo: "Classifique pelos lados", explicacao: "Uma figura de três lados congruentes é um triângulo equilátero.", expressao: "△OPQ é equilátero", foco: "OPQ", estadoVisual: "classificacao" },
        { titulo: "Use a propriedade angular", explicacao: "Todo ângulo interno de um triângulo equilátero mede 60°.", expressao: "m(∠POQ) = 60°", foco: "60°", estadoVisual: "angulo-60" },
        { titulo: "Verifique a soma interna", explicacao: "Os três ângulos congruentes completam a soma interna de um triângulo.", expressao: "60° + 60° + 60° = 180°", foco: "180°", estadoVisual: "verificacao" },
        { titulo: "Conclua", explicacao: "A propriedade geométrica que justifica a construção é a indicada pela alternativa correta.", expressao: "Alternativa B — Triângulo equilátero", foco: "60°", estadoVisual: "final", final: true, answer: "Triângulo equilátero" },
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
  addMaterialQuestion(P, "Difícil", "Na construção de um hexágono regular inscrito em uma circunferência de raio 7 cm, quanto mede cada lado?", ["3,5 cm", "7 cm", "14 cm", "21 cm"], 1, "No hexágono regular inscrito, cada lado tem a mesma medida do raio.", "construcoesFluxogramas", { calculation: true, visual: "hexagono-inscrito", diagram: { tipo: "poligono-calculo", n: 6, centro: "hexágono", detalhe: "raio = 7 cm" } });
  addMaterialQuestion(P, "Difícil", "Para construir um ângulo de 60°, depois de traçar a semirreta e um arco com centro no vértice, qual é o próximo passo essencial?", ["Alterar livremente a abertura do compasso", "Marcar, com a mesma abertura, um segundo arco a partir da primeira interseção", "Traçar imediatamente uma perpendicular", "Dividir a semirreta em seis partes"], 1, "A mesma abertura produz um triângulo equilátero; a nova interseção determina a segunda semirreta do ângulo de 60°.", "construcoesFluxogramas", { calculation: true, visual: "construcao-angulos", diagram: { tipo: "construcao-angulo-60" } });
})();

// Conteúdo explícito do item 3 da revisão de Geometria (classificação, condição de existência,
// soma dos ângulos internos e ângulo externo). Enunciados, alternativas, gabaritos e figuras
// originais permanecem intactos; só entram a resolução e, nas questões do material, o guia.
(() => {
  const configuracoes = {
    "geo-1": {
      passosResolucao: [
        { "titulo":"Identifique o critério pedido", "explicacao":"O enunciado informa apenas a comparação entre os lados; a classificação é quanto aos lados.", "expressao":"critério: lados", "foco":"lados" },
        { "titulo":"Registre o dado dos lados", "explicacao":"Os três lados têm a mesma medida.", "expressao":"AB = BC = CA", "foco":"AB = BC = CA" },
        { "titulo":"Conte os lados congruentes", "explicacao":"Os três lados pertencem ao mesmo grupo de medidas iguais.", "expressao":"k = 3", "foco":"k = 3" },
        { "titulo":"Descarte a classificação angular", "explicacao":"Retângulo descreve um ângulo de 90°, não a comparação entre lados.", "expressao":"Retângulo → critério: ângulos", "foco":"ângulos" },
        { "titulo":"Compare com o nome geral de lados iguais", "explicacao":"Isósceles indica pelo menos dois lados iguais, e alguns livros incluem o caso k = 3 nesse grupo; a pergunta, porém, pede o nome que descreve exatamente três lados iguais.", "expressao":"isósceles: k ≥ 2 (nome geral)", "foco":"k ≥ 2" },
        { "titulo":"Descarte o caso sem lados iguais", "explicacao":"Escaleno nomeia três medidas diferentes, o que contradiz o dado.", "expressao":"escaleno: k = 1 ≠ 3", "foco":"k = 1 ≠ 3" },
        { "titulo":"Confira o nome restante", "explicacao":"Equi-látero significa 'lados iguais': o nome descreve exatamente k = 3.", "expressao":"equi (igual) + látero (lado) ⇒ k = 3", "foco":"k = 3" },
        { "titulo":"Conclua com a alternativa", "explicacao":"A alternativa que corresponde ao resultado verificado é a correta.", "expressao":"Alternativa C — Equilátero", "foco":"Equilátero", "final":true,"answer":"Equilátero" },
      ],
    },
    "geo-2": {
      passosResolucao: [
        { "titulo":"Identifique o critério pedido", "explicacao":"O enunciado compara medidas de lados; a classificação é quanto aos lados.", "expressao":"critério: lados", "foco":"lados" },
        { "titulo":"Registre o dado dos lados", "explicacao":"Exatamente dois lados são iguais e o terceiro é diferente.", "expressao":"AB = CA ≠ BC", "foco":"AB = CA ≠ BC" },
        { "titulo":"Conte os lados congruentes", "explicacao":"O maior grupo de medidas iguais tem dois lados.", "expressao":"k = 2", "foco":"k = 2" },
        { "titulo":"Descarte a classificação angular", "explicacao":"Obtusângulo descreve um ângulo maior que 90°, não os lados.", "expressao":"Obtusângulo → critério: ângulos", "foco":"ângulos" },
        { "titulo":"Descarte o caso de três lados iguais", "explicacao":"Equilátero exige k = 3, mas o enunciado diz exatamente dois.", "expressao":"equilátero: k = 3 ≠ 2", "foco":"k = 3 ≠ 2" },
        { "titulo":"Descarte o caso sem lados iguais", "explicacao":"Escaleno exige três medidas diferentes.", "expressao":"escaleno: k = 1 ≠ 2", "foco":"k = 1 ≠ 2" },
        { "titulo":"Confira o nome restante", "explicacao":"Ísos (igual) + skélos (perna): duas 'pernas' iguais, isto é, k = 2.", "expressao":"ísos + skélos ⇒ k = 2", "foco":"k = 2" },
        { "titulo":"Conclua com a alternativa", "explicacao":"A alternativa que corresponde ao resultado verificado é a correta.", "expressao":"Alternativa A — Isósceles", "foco":"Isósceles", "final":true,"answer":"Isósceles" },
      ],
    },
    "geo-3": {
      passosResolucao: [
        { "titulo":"Identifique o critério pedido", "explicacao":"A pergunta fala das medidas dos lados; a classificação é quanto aos lados.", "expressao":"critério: lados", "foco":"lados" },
        { "titulo":"Registre o dado dos lados", "explicacao":"As três medidas são diferentes entre si.", "expressao":"AB ≠ BC, BC ≠ CA, CA ≠ AB", "foco":"AB ≠ BC" },
        { "titulo":"Conte os lados congruentes", "explicacao":"Nenhum par é igual; cada lado forma sozinho seu grupo.", "expressao":"k = 1", "foco":"k = 1" },
        { "titulo":"Descarte a classificação angular", "explicacao":"Acutângulo descreve três ângulos agudos, não os lados.", "expressao":"Acutângulo → critério: ângulos", "foco":"ângulos" },
        { "titulo":"Descarte o caso de três lados iguais", "explicacao":"Equilátero exige k = 3.", "expressao":"equilátero: k = 3 ≠ 1", "foco":"k = 3 ≠ 1" },
        { "titulo":"Descarte o caso de dois lados iguais", "explicacao":"Isósceles exige k = 2.", "expressao":"isósceles: k = 2 ≠ 1", "foco":"k = 2 ≠ 1" },
        { "titulo":"Confira o nome restante", "explicacao":"Skalenós significa 'desigual': o nome descreve k = 1.", "expressao":"skalenós (desigual) ⇒ k = 1", "foco":"k = 1" },
        { "titulo":"Conclua com a alternativa", "explicacao":"A alternativa que corresponde ao resultado verificado é a correta.", "expressao":"Alternativa B — Escaleno", "foco":"Escaleno", "final":true,"answer":"Escaleno" },
      ],
    },
    "geo-4": {
      passosResolucao: [
        { "titulo":"Identifique o critério pedido", "explicacao":"O dado é uma medida de ângulo; a classificação é quanto aos ângulos.", "expressao":"critério: ângulos", "foco":"ângulos" },
        { "titulo":"Registre o ângulo dado", "explicacao":"Um dos ângulos internos mede 90°.", "expressao":"Ĉ = 90°", "foco":"90°" },
        { "titulo":"Calcule o que sobra para os outros dois", "explicacao":"Os internos somam 180°; retire o ângulo dado.", "expressao":"Â + B̂ = 180° − 90° = 90°", "foco":"180° − 90°" },
        { "titulo":"Identifique o maior ângulo", "explicacao":"Como Â + B̂ = 90°, cada um é menor que 90°; o maior é o ângulo dado.", "expressao":"M = Ĉ = 90°", "foco":"M = Ĉ" },
        { "titulo":"Compare M com 90°", "explicacao":"O maior ângulo é exatamente igual a 90°.", "expressao":"M = 90°", "foco":"M = 90°" },
        { "titulo":"Descarte os outros casos angulares", "explicacao":"Acutângulo exige M < 90° e obtusângulo exige M > 90°.", "expressao":"M < 90° ✗ ; M > 90° ✗", "foco":"✗" },
        { "titulo":"Descarte a classificação pelos lados", "explicacao":"Equilátero classifica lados e tem ângulos de 60°, incompatíveis com 90°.", "expressao":"equilátero: 60° ≠ 90°", "foco":"60° ≠ 90°" },
        { "titulo":"Conclua com a alternativa", "explicacao":"A alternativa que corresponde ao resultado verificado é a correta.", "expressao":"Alternativa C — Retângulo", "foco":"Retângulo", "final":true,"answer":"Retângulo" },
      ],
    },
    "geo-7": {
      passosResolucao: [
        { "titulo":"Identifique o critério pedido", "explicacao":"O enunciado descreve os ângulos; a classificação é quanto aos ângulos.", "expressao":"critério: ângulos", "foco":"ângulos" },
        { "titulo":"Registre o dado angular", "explicacao":"Os três ângulos internos são menores que 90°.", "expressao":"Â, B̂, Ĉ < 90°", "foco":"< 90°" },
        { "titulo":"Aplique o dado ao maior ângulo", "explicacao":"Se todos são menores que 90°, o maior também é.", "expressao":"M < 90°", "foco":"M < 90°" },
        { "titulo":"Descarte o caso reto", "explicacao":"Retângulo exige um ângulo igual a 90°.", "expressao":"retângulo: M = 90° ✗", "foco":"M = 90°" },
        { "titulo":"Descarte o caso obtuso", "explicacao":"Obtusângulo exige um ângulo maior que 90°.", "expressao":"obtusângulo: M > 90° ✗", "foco":"M > 90°" },
        { "titulo":"Descarte a classificação pelos lados", "explicacao":"Escaleno compara lados e não informa nada sobre os ângulos.", "expressao":"Escaleno → critério: lados", "foco":"lados" },
        { "titulo":"Verifique com um exemplo", "explicacao":"Ângulos de 50°, 60° e 70° somam 180° e são todos menores que 90°: o caso existe.", "expressao":"50° + 60° + 70° = 180°", "foco":"180°" },
        { "titulo":"Conclua com a alternativa", "explicacao":"A alternativa que corresponde ao resultado verificado é a correta.", "expressao":"Alternativa A — Acutângulo", "foco":"Acutângulo", "final":true,"answer":"Acutângulo" },
      ],
    },
    "geo-5": {
      passosResolucao: [
        { "titulo":"Identifique o que se pede", "explicacao":"A pergunta pede a soma dos três ângulos internos de um triângulo qualquer.", "expressao":"Â + B̂ + Ĉ = ?", "foco":"Â + B̂ + Ĉ" },
        { "titulo":"Trace uma paralela pelo vértice A", "explicacao":"Por A, trace a reta r paralela ao lado BC.", "expressao":"r ∥ BC, A ∈ r", "foco":"r ∥ BC" },
        { "titulo":"Transporte o ângulo B̂", "explicacao":"AB é transversal das paralelas; o ângulo entre r e AB é alterno interno de B̂.", "expressao":"ângulo entre r e AB = B̂", "foco":"B̂" },
        { "titulo":"Transporte o ângulo Ĉ", "explicacao":"AC também é transversal; o ângulo entre r e AC é alterno interno de Ĉ.", "expressao":"ângulo entre r e AC = Ĉ", "foco":"Ĉ" },
        { "titulo":"Junte os três ângulos em A", "explicacao":"Sobre a reta r, os ângulos B̂, Â e Ĉ ficam lado a lado e preenchem um lado da reta.", "expressao":"B̂ + Â + Ĉ = ângulo raso", "foco":"ângulo raso" },
        { "titulo":"Use a medida do ângulo raso", "explicacao":"Um ângulo raso é meia volta: 360° ÷ 2.", "expressao":"ângulo raso = 360° ÷ 2 = 180°", "foco":"360° ÷ 2" },
        { "titulo":"Verifique com um triângulo conhecido", "explicacao":"No equilátero, cada ângulo mede 60°; a soma confere.", "expressao":"60° + 60° + 60° = 180°", "foco":"60° + 60° + 60°" },
        { "titulo":"Conclua com a alternativa", "explicacao":"A alternativa que corresponde ao resultado verificado é a correta.", "expressao":"Alternativa B — 180°", "foco":"180°", "final":true,"answer":"180°" },
      ],
    },
    "geo-11": {
      passosResolucao: [
        { "titulo":"Escreva a condição de existência", "explicacao":"Com as medidas ordenadas a ≤ b ≤ c, existe triângulo quando o maior lado é menor que a soma dos outros dois.", "expressao":"c < a + b", "foco":"c < a + b" },
        { "titulo":"Some os menores da alternativa A", "explicacao":"Em 2, 3 e 6, os dois menores são 2 e 3.", "expressao":"2 + 3 = 5", "foco":"2 + 3" },
        { "titulo":"Compare com o maior de A", "explicacao":"O maior lado, 6, não é menor que 5.", "expressao":"6 > 5 ⇒ não forma", "foco":"6 > 5" },
        { "titulo":"Some os menores da alternativa B", "explicacao":"Em 4, 4 e 9, os dois menores são 4 e 4.", "expressao":"4 + 4 = 8", "foco":"4 + 4" },
        { "titulo":"Compare com o maior de B", "explicacao":"O maior lado, 9, não é menor que 8.", "expressao":"9 > 8 ⇒ não forma", "foco":"9 > 8" },
        { "titulo":"Some os menores da alternativa C", "explicacao":"Em 5, 6 e 8, os dois menores são 5 e 6.", "expressao":"5 + 6 = 11", "foco":"5 + 6" },
        { "titulo":"Compare com o maior de C", "explicacao":"O maior lado, 8, é menor que 11.", "expressao":"8 < 11 ⇒ forma", "foco":"8 < 11" },
        { "titulo":"Some os menores da alternativa D", "explicacao":"Em 1, 2 e 4, os dois menores são 1 e 2.", "expressao":"1 + 2 = 3", "foco":"1 + 2" },
        { "titulo":"Compare com o maior de D", "explicacao":"O maior lado, 4, não é menor que 3.", "expressao":"4 > 3 ⇒ não forma", "foco":"4 > 3" },
        { "titulo":"Verifique as outras desigualdades de C", "explicacao":"Os lados menores também são menores que a soma dos demais.", "expressao":"5 < 6 + 8 ; 6 < 5 + 8", "foco":"5 < 6 + 8" },
        { "titulo":"Conclua com a alternativa", "explicacao":"A alternativa que corresponde ao resultado verificado é a correta.", "expressao":"Alternativa C — 5 cm, 6 cm e 8 cm", "foco":"5 cm, 6 cm e 8 cm", "final":true,"answer":"5 cm, 6 cm e 8 cm" },
      ],
    },
    "geo-12": {
      passosResolucao: [
        { "titulo":"Identifique o que se pede", "explicacao":"As alternativas combinam uma classificação pelos lados e outra pelos ângulos.", "expressao":"lados + ângulos", "foco":"lados + ângulos" },
        { "titulo":"Confira que o triângulo existe", "explicacao":"Os três ângulos dados devem somar 180°.", "expressao":"45° + 45° + 90° = 180°", "foco":"180°" },
        { "titulo":"Encontre os ângulos congruentes", "explicacao":"Dois ângulos medem 45°; o terceiro, 90°, é diferente.", "expressao":"Â = B̂ = 45° ≠ Ĉ", "foco":"Â = B̂" },
        { "titulo":"Passe dos ângulos para os lados", "explicacao":"Ângulos congruentes ficam opostos a lados congruentes.", "expressao":"Â = B̂ ⇒ a = b", "foco":"a = b" },
        { "titulo":"Verifique o terceiro lado", "explicacao":"Como Ĉ ≠ Â, o lado c, oposto a Ĉ, é diferente de a.", "expressao":"Ĉ ≠ Â ⇒ c ≠ a", "foco":"c ≠ a" },
        { "titulo":"Classifique pelos lados", "explicacao":"Há exatamente dois lados iguais.", "expressao":"k = 2", "foco":"k = 2" },
        { "titulo":"Classifique pelos ângulos", "explicacao":"O maior ângulo é exatamente 90°.", "expressao":"M = 90°", "foco":"M = 90°" },
        { "titulo":"Elimine as combinações incompatíveis", "explicacao":"Escaleno exige k = 1; equilátero exige três ângulos de 60°; acutângulo exige M < 90°; obtusângulo exige M > 90°.", "expressao":"A ✗ ; C ✗ ; D ✗", "foco":"✗" },
        { "titulo":"Conclua com a alternativa", "explicacao":"A alternativa que corresponde ao resultado verificado é a correta.", "expressao":"Alternativa B — Isósceles e retângulo", "foco":"Isósceles e retângulo", "final":true,"answer":"Isósceles e retângulo" },
      ],
    },
    "geo-16": {
      passosResolucao: [
        { "titulo":"Nomeie os ângulos", "explicacao":"Prolongando BC além de C, o externo ê fica ao lado do interno Ĉ; Â e B̂ são os internos não adjacentes.", "expressao":"ê, Ĉ adjacente; Â, B̂ não adjacentes", "foco":"ê" },
        { "titulo":"Escreva a relação do vértice", "explicacao":"O externo e o interno adjacente formam um ângulo raso.", "expressao":"ê + Ĉ = 180°", "foco":"ê + Ĉ" },
        { "titulo":"Escreva a soma dos internos", "explicacao":"Os três ângulos internos também formam um ângulo raso.", "expressao":"Â + B̂ + Ĉ = 180°", "foco":"Â + B̂ + Ĉ" },
        { "titulo":"Iguale as duas expressões", "explicacao":"As duas somas são iguais a 180°, então são iguais entre si.", "expressao":"ê + Ĉ = Â + B̂ + Ĉ", "foco":"ê + Ĉ = Â + B̂ + Ĉ" },
        { "titulo":"Retire Ĉ dos dois lados", "explicacao":"Subtraia Ĉ em ambos os membros da igualdade.", "expressao":"ê = Â + B̂", "foco":"ê = Â + B̂" },
        { "titulo":"Verifique com números", "explicacao":"Com Â = 50°, B̂ = 60° e Ĉ = 70°: ê = 180° − 70° = 110°, e 50° + 60° = 110°.", "expressao":"110° = 50° + 60°", "foco":"110°" },
        { "titulo":"Elimine as outras alternativas", "explicacao":"No exemplo, a metade do interno vizinho é 35°, o externo não é 90° e a soma dos três internos é 180°; nenhum desses valores é 110°.", "expressao":"35° ≠ 110° ; 90° ≠ 110° ; 180° ≠ 110°", "foco":"≠ 110°" },
        { "titulo":"Conclua com a alternativa", "explicacao":"A alternativa que corresponde ao resultado verificado é a correta.", "expressao":"Alternativa A — À soma dos dois ângulos internos não adjacentes", "foco":"soma dos dois ângulos internos", "final":true,"answer":"À soma dos dois ângulos internos não adjacentes" },
      ],
    },
    "geo-33": {
      passosResolucao: [
        { "titulo":"Escolha um vértice e o lado oposto", "explicacao":"No equilátero ABC, tome o vértice A e o lado BC, com ponto médio M.", "expressao":"BM = MC", "foco":"BM = MC" },
        { "titulo":"Reconheça a mediana", "explicacao":"O segmento AM liga o vértice A ao ponto médio do lado oposto.", "expressao":"AM = mediana", "foco":"mediana" },
        { "titulo":"Use a igualdade dos lados", "explicacao":"No equilátero, A é equidistante de B e de C.", "expressao":"AB = AC", "foco":"AB = AC" },
        { "titulo":"Localize A na mediatriz", "explicacao":"Todo ponto equidistante de B e C pertence à mediatriz de BC.", "expressao":"AB = AC ⇒ A ∈ mediatriz de BC", "foco":"A ∈ mediatriz" },
        { "titulo":"Identifique a mediatriz com AM", "explicacao":"A mediatriz passa por M e por A; dois pontos determinam uma única reta.", "expressao":"mediatriz de BC = reta AM", "foco":"reta AM" },
        { "titulo":"Reconheça a altura", "explicacao":"A mediatriz é perpendicular a BC, então AM sai de A perpendicular ao lado oposto.", "expressao":"AM ⟂ BC ⇒ AM = altura", "foco":"AM ⟂ BC" },
        { "titulo":"Reconheça a bissetriz", "explicacao":"△ABM ≅ △ACM (LLL: AB = AC, BM = MC, AM comum), então os ângulos em A são iguais.", "expressao":"m(∠BAM) = m(∠CAM)", "foco":"∠BAM" },
        { "titulo":"Repita nos outros vértices", "explicacao":"Como os três lados são iguais, o mesmo raciocínio vale a partir de B e a partir de C.", "expressao":"AB = BC = CA", "foco":"AB = BC = CA" },
        { "titulo":"Elimine as outras alternativas", "explicacao":"Elas coincidem, então não 'nunca coincidem'; os quatro existem; e as linhas de vértices diferentes se cruzam, logo não são paralelas.", "expressao":"A ✗ ; C ✗ ; D ✗", "foco":"✗" },
        { "titulo":"Conclua com a alternativa", "explicacao":"A alternativa que corresponde ao resultado verificado é a correta.", "expressao":"Alternativa B — Coincidem em cada direção", "foco":"Coincidem", "final":true,"answer":"Coincidem em cada direção" },
      ],
    },
    "geo-material-1": {
      guiaGeometria: "item3DesigualdadeCompleta",
      passosResolucao: [
        { "titulo":"Identifique o que se pede", "explicacao":"Procura-se uma condição sobre os comprimentos a, b e c que valha para todos os lados.", "expressao":"condição sobre a, b, c", "foco":"a, b, c" },
        { "titulo":"Compare o lado a com o desvio", "explicacao":"O caminho direto que forma o lado a é mais curto que o desvio pelos outros dois lados.", "expressao":"a < b + c", "foco":"a < b + c" },
        { "titulo":"Compare o lado b com o desvio", "explicacao":"O mesmo argumento vale tomando b como caminho direto.", "expressao":"b < a + c", "foco":"b < a + c" },
        { "titulo":"Compare o lado c com o desvio", "explicacao":"E também tomando c como caminho direto.", "expressao":"c < a + b", "foco":"c < a + b" },
        { "titulo":"Elimine a soma 180", "explicacao":"180° é a soma dos ângulos internos; lados são comprimentos e não têm soma fixa.", "expressao":"D: ângulos ≠ lados", "foco":"ângulos ≠ lados" },
        { "titulo":"Teste as outras alternativas com 3, 4 e 5", "explicacao":"3, 4 e 5 formam triângulo, mas os lados não são iguais e 5 não é o dobro de 3.", "expressao":"3 ≠ 4 ; 5 ≠ 2 × 3", "foco":"5 ≠ 2 × 3" },
        { "titulo":"Verifique as três desigualdades", "explicacao":"No triângulo 3, 4 e 5, cada lado é menor que a soma dos outros dois.", "expressao":"5 < 7 ; 4 < 8 ; 3 < 9", "foco":"5 < 7" },
        { "titulo":"Conclua com a alternativa", "explicacao":"A alternativa que corresponde ao resultado verificado é a correta.", "expressao":"Alternativa A — Cada lado deve ser menor que a soma dos outros dois", "foco":"menor que a soma", "final":true,"answer":"Cada lado deve ser menor que a soma dos outros dois" },
      ],
    },
    "geo-material-2": {
      guiaGeometria: "item3DesigualdadeCompleta",
      passosResolucao: [
        { "titulo":"Identifique o que se pede", "explicacao":"Com b e c conhecidos, procura-se um limite inferior e um superior para a.", "expressao":"? < a < ?", "foco":"a" },
        { "titulo":"Obtenha o limite superior", "explicacao":"O lado a é mais curto que o desvio pelos outros dois lados.", "expressao":"a < b + c", "foco":"a < b + c" },
        { "titulo":"Use o lado b como caminho direto", "explicacao":"Escreva a desigualdade para b.", "expressao":"b < a + c", "foco":"b < a + c" },
        { "titulo":"Isole a nessa desigualdade", "explicacao":"Subtraia c dos dois membros.", "expressao":"a > b − c", "foco":"a > b − c" },
        { "titulo":"Use o lado c como caminho direto", "explicacao":"Escreva a desigualdade para c.", "expressao":"c < a + b", "foco":"c < a + b" },
        { "titulo":"Isole a nessa desigualdade", "explicacao":"Subtraia b dos dois membros.", "expressao":"a > c − b", "foco":"a > c − b" },
        { "titulo":"Junte os dois limites inferiores", "explicacao":"a supera b − c e c − b; o maior desses dois números é a diferença positiva |b − c|.", "expressao":"a > |b − c|", "foco":"|b − c|" },
        { "titulo":"Verifique com números", "explicacao":"Com b = 7 e c = 12: 5 < a < 19. Para a = 10: 10 < 19, 7 < 22 e 12 < 17.", "expressao":"5 < 10 < 19", "foco":"5 < 10 < 19" },
        { "titulo":"Elimine as outras alternativas", "explicacao":"a < |b − c| ou a > b + c contrariam os limites; a = b + c não é estrita.", "expressao":"A ✗ ; C ✗ ; D ✗", "foco":"✗" },
        { "titulo":"Conclua com a alternativa", "explicacao":"A alternativa que corresponde ao resultado verificado é a correta.", "expressao":"Alternativa B — |b − c| < a < b + c", "foco":"|b − c| < a < b + c", "final":true,"answer":"|b − c| < a < b + c" },
      ],
    },
    "geo-material-3": {
      guiaGeometria: "item3DesigualdadeCompleta",
      passosResolucao: [
        { "titulo":"Registre a situação", "explicacao":"Os segmentos medem BA, AC e BC, e o maior é exatamente a soma dos outros dois.", "expressao":"BC = BA + AC", "foco":"BC = BA + AC" },
        { "titulo":"Lembre a condição de triângulo", "explicacao":"Com A fora da reta BC, o desvio é estritamente maior que o caminho direto.", "expressao":"A ∉ reta BC ⇒ BC < BA + AC", "foco":"BC < BA + AC" },
        { "titulo":"Compare com o dado", "explicacao":"O dado é uma igualdade, não uma desigualdade estrita; logo A não pode estar fora da reta BC.", "expressao":"BC = BA + AC ⇒ A ∈ reta BC", "foco":"A ∈ reta BC" },
        { "titulo":"Localize A na reta", "explicacao":"O desvio por A só não aumenta o caminho se A estiver no próprio segmento BC.", "expressao":"A ∈ segmento BC", "foco":"segmento BC" },
        { "titulo":"Verifique com números", "explicacao":"Com 3, 4 e 7, os segmentos de 3 e 4 colocados em sequência cobrem exatamente o de 7.", "expressao":"3 + 4 = 7", "foco":"3 + 4 = 7" },
        { "titulo":"Elimine as outras alternativas", "explicacao":"Retângulo, equilátero e isósceles são triângulos, e todo triângulo exige a desigualdade estrita.", "expressao":"A ✗ ; B ✗ ; D ✗", "foco":"✗" },
        { "titulo":"Conclua com a alternativa", "explicacao":"A alternativa que corresponde ao resultado verificado é a correta.", "expressao":"Alternativa C — Os segmentos ficam alinhados e não formam triângulo", "foco":"alinhados", "final":true,"answer":"Os segmentos ficam alinhados e não formam triângulo" },
      ],
    },
    "geo-material-4": {
      guiaGeometria: "item3LadoAnguloOposto",
      passosResolucao: [
        { "titulo":"Nomeie lados e ângulos opostos", "explicacao":"No triângulo ABC, a, b e c são os lados opostos a Â, B̂ e Ĉ.", "expressao":"a ↔ Â ; b ↔ B̂ ; c ↔ Ĉ", "foco":"a ↔ Â" },
        { "titulo":"Suponha que a é o maior lado", "explicacao":"Escolha o nome a para o maior lado.", "expressao":"a > b e a > c", "foco":"a > b" },
        { "titulo":"Compare a com b", "explicacao":"Pela relação entre lados e ângulos opostos, a ordem se mantém.", "expressao":"a > b ⇒ Â > B̂", "foco":"Â > B̂" },
        { "titulo":"Compare a com c", "explicacao":"A mesma relação aplicada a a e c.", "expressao":"a > c ⇒ Â > Ĉ", "foco":"Â > Ĉ" },
        { "titulo":"Combine as comparações", "explicacao":"Â supera os outros dois ângulos.", "expressao":"Â > B̂ e Â > Ĉ", "foco":"Â > B̂ e Â > Ĉ" },
        { "titulo":"Verifique com um exemplo", "explicacao":"No triângulo 3, 4, 5 o maior lado, 5, fica diante do ângulo de 90°, o maior dos três ângulos.", "expressao":"5 ↔ 90°", "foco":"5 ↔ 90°" },
        { "titulo":"Elimine as outras alternativas", "explicacao":"O menor ângulo fica diante do menor lado; nem todo triângulo tem ângulo de 90°; cada lado fica diante de um único vértice, então não pode estar oposto a dois ângulos.", "expressao":"A ✗ ; C ✗ ; D ✗", "foco":"✗" },
        { "titulo":"Conclua com a alternativa", "explicacao":"A alternativa que corresponde ao resultado verificado é a correta.", "expressao":"Alternativa B — Ao maior ângulo", "foco":"maior ângulo", "final":true,"answer":"Ao maior ângulo" },
      ],
    },
    "geo-material-5": {
      guiaGeometria: "item3LadoAnguloOposto",
      passosResolucao: [
        { "titulo":"Registre o dado", "explicacao":"Dois ângulos são congruentes; chame-os de Â e B̂, com lados opostos a e b.", "expressao":"Â = B̂", "foco":"Â = B̂" },
        { "titulo":"Teste a < b", "explicacao":"Se a fosse menor que b, Â seria menor que B̂, o que contradiz o dado.", "expressao":"a < b ⇒ Â < B̂ ✗", "foco":"a < b" },
        { "titulo":"Teste a > b", "explicacao":"Se a fosse maior que b, Â seria maior que B̂, o que também contradiz o dado.", "expressao":"a > b ⇒ Â > B̂ ✗", "foco":"a > b" },
        { "titulo":"Conclua a comparação", "explicacao":"Sem ser menor nem maior, resta a igualdade.", "expressao":"a = b", "foco":"a = b" },
        { "titulo":"Verifique com um exemplo", "explicacao":"No triângulo de ângulos 45°, 45° e 90°, os dois lados opostos aos ângulos de 45° têm a mesma medida.", "expressao":"45° = 45° ⇒ a = b", "foco":"45° = 45°" },
        { "titulo":"Elimine as outras alternativas", "explicacao":"Os lados a e b se encontram no vértice C, então não são paralelos; só são perpendiculares se Ĉ = 90°; hipotenusa existe só no triângulo retângulo, e é uma só.", "expressao":"A ✗ ; B ✗ ; D ✗", "foco":"✗" },
        { "titulo":"Conclua com a alternativa", "explicacao":"A alternativa que corresponde ao resultado verificado é a correta.", "expressao":"Alternativa C — Congruentes", "foco":"Congruentes", "final":true,"answer":"Congruentes" },
      ],
    },
    "geo-material-6": {
      guiaGeometria: "item3ExternosTriangulo",
      passosResolucao: [
        { "titulo":"Identifique o que se pede", "explicacao":"Pede-se a soma de três externos, um em cada vértice.", "expressao":"ê₁ + ê₂ + ê₃ = ?", "foco":"ê₁ + ê₂ + ê₃" },
        { "titulo":"Escreva o par de cada vértice", "explicacao":"Em cada vértice, externo e interno adjacente são suplementares.", "expressao":"ê + i = 180°", "foco":"ê + i" },
        { "titulo":"Some os três pares", "explicacao":"Há três vértices, logo três pares de 180°.", "expressao":"(ê₁ + i₁) + (ê₂ + i₂) + (ê₃ + i₃) = 3 × 180°", "foco":"3 × 180°" },
        { "titulo":"Efetue a multiplicação", "explicacao":"Calcule o total dos seis ângulos.", "expressao":"3 × 180° = 540°", "foco":"540°" },
        { "titulo":"Separe os internos", "explicacao":"Os três internos somam 180°.", "expressao":"i₁ + i₂ + i₃ = 180°", "foco":"i₁ + i₂ + i₃" },
        { "titulo":"Retire os internos do total", "explicacao":"Subtraia a soma dos internos do total dos seis ângulos.", "expressao":"ê₁ + ê₂ + ê₃ = 540° − 180°", "foco":"540° − 180°" },
        { "titulo":"Efetue a subtração", "explicacao":"Calcule o resultado.", "expressao":"540° − 180° = 360°", "foco":"360°" },
        { "titulo":"Verifique no equilátero", "explicacao":"Internos de 60° dão externos de 180° − 60° = 120°; três deles somam o mesmo valor.", "expressao":"120° + 120° + 120° = 360°", "foco":"120°" },
        { "titulo":"Conclua com a alternativa", "explicacao":"A alternativa que corresponde ao resultado verificado é a correta.", "expressao":"Alternativa D — 360°", "foco":"360°", "final":true,"answer":"360°" },
      ],
    },
    "geo-material-7": {
      guiaGeometria: "item3ExternosTriangulo",
      passosResolucao: [
        { "titulo":"Nomeie os ângulos", "explicacao":"No vértice C, ê é o externo e Ĉ o interno adjacente; Â e B̂ são os internos não adjacentes.", "expressao":"ê, Ĉ adjacente; Â, B̂ não adjacentes", "foco":"ê" },
        { "titulo":"Escreva o par do vértice C", "explicacao":"Externo e interno adjacente são suplementares.", "expressao":"ê + Ĉ = 180°", "foco":"ê + Ĉ" },
        { "titulo":"Isole o externo", "explicacao":"Subtraia Ĉ dos dois membros.", "expressao":"ê = 180° − Ĉ", "foco":"180° − Ĉ" },
        { "titulo":"Isole o que falta na soma interna", "explicacao":"Da soma Â + B̂ + Ĉ = 180°, subtraia Ĉ.", "expressao":"Â + B̂ = 180° − Ĉ", "foco":"Â + B̂" },
        { "titulo":"Compare as duas expressões", "explicacao":"As duas são iguais a 180° − Ĉ.", "expressao":"ê = Â + B̂", "foco":"ê = Â + B̂" },
        { "titulo":"Verifique com números", "explicacao":"Com Â = 40°, B̂ = 60° e Ĉ = 80°: ê = 180° − 80° = 100° e 40° + 60° = 100°.", "expressao":"100° = 40° + 60°", "foco":"100°" },
        { "titulo":"Elimine as outras alternativas", "explicacao":"No exemplo, o interno adjacente é 80°, a metade da soma interna é 90° e o externo não é 120°.", "expressao":"80° ≠ 100° ; 90° ≠ 100° ; 120° ≠ 100°", "foco":"≠ 100°" },
        { "titulo":"Conclua com a alternativa", "explicacao":"A alternativa que corresponde ao resultado verificado é a correta.", "expressao":"Alternativa A — À soma dos dois internos não adjacentes", "foco":"soma dos dois internos", "final":true,"answer":"À soma dos dois internos não adjacentes" },
      ],
    },
    "geo-material-19": {
      guiaGeometria: "item3TriangulosEspeciais",
      passosResolucao: [
        { "titulo":"Associe cada centro às suas linhas", "explicacao":"Baricentro: medianas; incentro: bissetrizes; circuncentro: mediatrizes; ortocentro: alturas.", "expressao":"G: medianas ; I: bissetrizes ; O: mediatrizes ; H: alturas", "foco":"G: medianas" },
        { "titulo":"Escolha um vértice e o lado oposto", "explicacao":"No equilátero ABC, tome A e o ponto médio M de BC.", "expressao":"BM = MC", "foco":"BM = MC" },
        { "titulo":"Divida o triângulo em duas metades", "explicacao":"AB = AC, BM = MC e AM é comum.", "expressao":"△ABM ≅ △ACM (LLL)", "foco":"LLL" },
        { "titulo":"Leia os ângulos em A", "explicacao":"Ângulos correspondentes: AM divide Â em duas partes iguais.", "expressao":"m(∠BAM) = m(∠CAM)", "foco":"∠BAM" },
        { "titulo":"Leia os ângulos em M", "explicacao":"∠AMB = ∠AMC e eles somam 180°, então cada um mede 90°.", "expressao":"m(∠AMB) = 180° ÷ 2 = 90°", "foco":"90°" },
        { "titulo":"Reúna as propriedades de AM", "explicacao":"AM é mediana, bissetriz, altura e, por ser perpendicular a BC em M, mediatriz.", "expressao":"AM: mediana = bissetriz = altura = mediatriz", "foco":"AM" },
        { "titulo":"Repita nos outros vértices", "explicacao":"Como AB = BC = CA, o argumento vale a partir de B e de C; as quatro famílias são as mesmas três retas.", "expressao":"AB = BC = CA", "foco":"AB = BC = CA" },
        { "titulo":"Encontre o ponto comum", "explicacao":"As mesmas três retas se cruzam em um único ponto, que é o centro de cada família.", "expressao":"G = I = O = H", "foco":"G = I = O = H" },
        { "titulo":"Elimine as outras alternativas", "explicacao":"Coincidem os quatro, e não apenas dois ou nenhum.", "expressao":"A ✗ ; B ✗ ; D ✗", "foco":"✗" },
        { "titulo":"Conclua com a alternativa", "explicacao":"A alternativa que corresponde ao resultado verificado é a correta.", "expressao":"Alternativa C — Baricentro, incentro, circuncentro e ortocentro", "foco":"Baricentro, incentro, circuncentro e ortocentro", "final":true,"answer":"Baricentro, incentro, circuncentro e ortocentro" },
      ],
    },
    "geo-material-20": {
      guiaGeometria: "item3TriangulosEspeciais",
      passosResolucao: [
        { "titulo":"Registre o triângulo isósceles", "explicacao":"Os lados congruentes são AB e AC; a base é BC.", "expressao":"AB = AC", "foco":"AB = AC" },
        { "titulo":"Marque a mediana relativa à base", "explicacao":"M é o ponto médio de BC, e AM é a mediana.", "expressao":"BM = MC", "foco":"BM = MC" },
        { "titulo":"Compare as duas metades", "explicacao":"AB = AC, BM = MC e AM é lado comum.", "expressao":"△ABM ≅ △ACM (LLL)", "foco":"LLL" },
        { "titulo":"Leia os ângulos no vértice A", "explicacao":"∠BAM corresponde a ∠CAM; AM divide o ângulo do vértice em duas partes iguais.", "expressao":"m(∠BAM) = m(∠CAM)", "foco":"∠BAM" },
        { "titulo":"Leia os ângulos em M", "explicacao":"∠AMB corresponde a ∠AMC.", "expressao":"m(∠AMB) = m(∠AMC)", "foco":"∠AMB" },
        { "titulo":"Use o ângulo raso em M", "explicacao":"Os dois ângulos em M somam 180° e são iguais.", "expressao":"m(∠AMB) = 180° ÷ 2 = 90°", "foco":"180° ÷ 2" },
        { "titulo":"Interprete o ângulo reto", "explicacao":"AM sai do vértice A perpendicular à base.", "expressao":"AM ⟂ BC", "foco":"AM ⟂ BC" },
        { "titulo":"Elimine as outras alternativas", "explicacao":"Triângulo não tem diagonal; AM encontra BC em M, então não é paralela à base; AM liga o vértice A a um ponto do lado BC, logo não é um dos lados do triângulo.", "expressao":"A ✗ ; C ✗ ; D ✗", "foco":"✗" },
        { "titulo":"Conclua com a alternativa", "explicacao":"A alternativa que corresponde ao resultado verificado é a correta.", "expressao":"Alternativa B — Altura e bissetriz do ângulo do vértice", "foco":"Altura e bissetriz", "final":true,"answer":"Altura e bissetriz do ângulo do vértice" },
      ],
    },
  };

  perguntas.forEach((questao) => {
    const configuracao = configuracoes[questao.aprenderId];
    if (configuracao) Object.assign(questao, configuracao);
  });
})();

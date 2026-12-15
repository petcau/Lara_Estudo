/* Decola ENEM — resolução e guia revisados de cada questão, por aprenderId, um bloco por item. */
(() => {
  const revisoes = {
    // Item 2 — Conceitos — construção de ângulo de 60° com régua e compasso
    "geo-material-80": {
      guiaRevisado: "item2ProximoArco60",
      diagrama: {"tipo":"construcao-60-neutra"},
      passosResolucao: [
        {titulo: "Entenda o que já foi construído", explicacao: "O vértice do ângulo é O, e a semirreta já é um de seus lados. O arco com centro em O corta a semirreta em Q: essa é a primeira interseção, isto é, o primeiro ponto de cruzamento. Chame de r a abertura usada no compasso; ela é a distância de O até Q.", expressao: "OQ = r", foco: "OQ = r", estadoVisual: "primeiro-arco"},
        {titulo: "Procure um triângulo que tenha ângulos de 60°", explicacao: "Para traçar o outro lado do ângulo, falta um ponto. Chame esse ponto de P. Em um triângulo, lados iguais ficam em frente a ângulos iguais. Por isso, se os três lados do triângulo OPQ forem iguais, seus três ângulos também serão. Como a soma deles é 180°, cada um medirá 60°, inclusive o ângulo em O.", expressao: "180° ÷ 3 = 60°", foco: "60°", estadoVisual: "primeiro-arco"},
        {titulo: "Descubra onde o ponto P deve ficar", explicacao: "Como OQ mede r, os lados OP e PQ também precisam medir r. Para OP medir r, basta que P esteja no arco já traçado, pois todos os pontos desse arco estão à distância r de O. Falta garantir que P também esteja à distância r de Q.", expressao: "OP = r e PQ = r", foco: "PQ = r", estadoVisual: "primeiro-arco"},
        {titulo: "Garanta a distância que falta", explicacao: "O compasso marca pontos a uma distância fixa do centro. Então, apoie em Q a ponta seca, que é a ponta sem grafite, conserve a abertura r e trace um arco. O ponto em que ele cruza o primeiro arco está à distância r de O e de Q: é o ponto P.", expressao: "centro em Q, abertura r → ponto P", foco: "ponto P", estadoVisual: "segundo-arco"},
        {titulo: "Confira o ângulo formado", explicacao: "Ligue O a P e P a Q. Os três lados do triângulo OPQ medem r. Ele é um triângulo equilátero, nome dado ao que tem os três lados iguais, e cada um de seus ângulos mede 60°, como calculamos. A semirreta que sai de O e passa por P é o segundo lado do ângulo procurado.", expressao: "ângulo POQ = 60°", foco: "60°", estadoVisual: "angulo-60"},
        {titulo: "Conclua qual é o passo essencial", explicacao: "O que faltava era localizar P, e isso foi feito com um segundo arco, de centro na primeira interseção, Q. Manter a abertura é indispensável: com outra abertura, PQ não seria igual a OQ, e o ângulo não mediria 60°.", expressao: "Alternativa B — Marcar, com a mesma abertura, um segundo arco a partir da primeira interseção", foco: "mesma abertura", estadoVisual: "angulo-60", final: true, answer: "Marcar, com a mesma abertura, um segundo arco a partir da primeira interseção"},
      ],
    },
    // Item 6 — Cálculos — congruência de triângulos
    "geo-material-29": {
      guiaRevisado: "item6MedidasCorrespondentes",
      passosResolucao: [
        {titulo: "Encontre o par do lado BC", explicacao: "O lado BC liga os vértices B e C. O enunciado informa que B corresponde a E e que C corresponde a F. Então, o lado que corresponde a BC é o que liga E e F, justamente o lado pedido.", expressao: "BC ↔ EF", foco: "BC ↔ EF"},
        {titulo: "Use a congruência para comparar os lados", explicacao: "Triângulos congruentes se encaixam exatamente um sobre o outro, sem esticar nem encolher. Nesse encaixe, E fica sobre B e F fica sobre C. Por isso, EF cobre BC de ponta a ponta, e os dois lados têm o mesmo comprimento.", expressao: "EF = BC", foco: "EF = BC"},
        {titulo: "Troque BC pela sua medida", explicacao: "Como BC mede 9 cm, EF também mede 9 cm. Não é preciso somar, dobrar nem dividir: 18 cm, por exemplo, seria o dobro de BC, e os lados não se encaixariam.", expressao: "Alternativa C — 9 cm", foco: "9 cm", final: true, answer: "9 cm"},
      ],
    },
    "geo-material-30": {
      guiaRevisado: "item6MedidasCorrespondentes",
      passosResolucao: [
        {titulo: "Use a ordem das letras para formar o par", explicacao: "O símbolo ≅ significa \"é congruente a\". Na escrita ΔABC ≅ ΔDEF, os vértices se correspondem na ordem em que aparecem: A com D, B com E e C com F. Portanto, o lado AB corresponde ao lado DE.", expressao: "AB ↔ DE", foco: "AB ↔ DE"},
        {titulo: "Monte a equação com as duas medidas", explicacao: "Triângulos congruentes se encaixam exatamente, e por isso lados correspondentes têm a mesma medida: AB = DE. Como AB mede 2x + 1 e DE mede 13, essas duas quantidades são iguais.", expressao: "2x + 1 = 13", foco: "2x + 1 = 13"},
        {titulo: "Desfaça a soma de 1", explicacao: "Queremos deixar 2x sozinho. Para desfazer o + 1, subtraímos 1 dos dois lados da equação; assim, a igualdade continua verdadeira. Do lado esquerdo sobra 2x, e do lado direito fica 13 − 1 = 12.", expressao: "2x = 13 − 1 = 12", foco: "2x"},
        {titulo: "Desfaça a multiplicação por 2", explicacao: "O número 12 ainda é o valor de 2x, ou seja, do dobro de x. Para descobrir x, dividimos os dois lados por 2.", expressao: "x = 12 ÷ 2 = 6", foco: "= 6"},
        {titulo: "Confira o valor no lado AB", explicacao: "Trocando x por 6, a medida de AB fica 2 · 6 + 1 = 12 + 1 = 13. É a mesma medida de DE, como a congruência exige. Portanto, x vale 6.", expressao: "Alternativa B — 6", foco: "6", final: true, answer: "6"},
      ],
    },
    "geo-material-31": {
      guiaRevisado: "item6TerceiroAngulo",
      passosResolucao: [
        {titulo: "Entenda o que a congruência permite", explicacao: "O caso ALA compara dois ângulos e o lado que fica entre eles e garante que os dois triângulos são congruentes, isto é, que um se encaixa exatamente sobre o outro. Seus ângulos correspondentes são iguais, e basta fazer a conta em um deles. Na figura, o terceiro ângulo está indicado por x.", expressao: "terceiro ângulo = x nos dois", foco: "x"},
        {titulo: "Escreva a soma dos três ângulos", explicacao: "Em qualquer triângulo, os três ângulos internos, colocados lado a lado, formam meia-volta, que mede 180°. Neste triângulo, eles medem 45°, 70° e x.", expressao: "45° + 70° + x = 180°", foco: "45° + 70°"},
        {titulo: "Junte os ângulos conhecidos", explicacao: "Somando os dois ângulos que já conhecemos, obtemos 45° + 70° = 115°. O ângulo x é a parte que falta para completar 180°.", expressao: "115° + x = 180°", foco: "115°"},
        {titulo: "Descubra quanto falta para 180°", explicacao: "Subtraímos 115° dos dois lados da igualdade para deixar x sozinho. Do lado direito, podemos tirar primeiro 100° e depois 15°: 180° − 100° = 80° e 80° − 15° = 65°.", expressao: "x = 180° − 115° = 65°", foco: "65°"},
        {titulo: "Confira a soma dos ângulos", explicacao: "Os três ângulos precisam completar 180°, e é o que acontece: 45° + 70° + 65° = 115° + 65° = 180°. O terceiro ângulo mede 65° neste triângulo e também no outro, que é congruente a ele.", expressao: "Alternativa C — 65°", foco: "65°", final: true, answer: "65°"},
      ],
    },
    "geo-material-32": {
      guiaRevisado: "item6MedidasCorrespondentes",
      passosResolucao: [
        {titulo: "Veja por que os catetos são iguais", explicacao: "Catetos são os dois lados que formam o ângulo reto, e a hipotenusa é o lado em frente a ele. O caso A.L.L. compara o ângulo reto, um cateto e a hipotenusa e garante que os triângulos são congruentes. Assim, um se encaixa exatamente sobre o outro, e os catetos correspondentes, marcados com um traço na figura, têm a mesma medida.", expressao: "catetos correspondentes iguais", foco: "iguais"},
        {titulo: "Escreva a igualdade das medidas", explicacao: "Um dos catetos marcados mede x + 3, e o correspondente mede 11 cm. Se os dois têm o mesmo comprimento, x + 3 precisa valer 11, com as medidas em centímetros.", expressao: "x + 3 = 11", foco: "x + 3 = 11"},
        {titulo: "Desfaça a soma de 3", explicacao: "Para deixar x sozinho, subtraímos 3 dos dois lados da equação. Do lado esquerdo, + 3 e − 3 se anulam; do lado direito, fica 11 − 3 = 8.", expressao: "x = 11 − 3 = 8", foco: "= 8"},
        {titulo: "Confira a medida do cateto", explicacao: "Com x igual a 8, o primeiro cateto mede 8 + 3 = 11 cm, a mesma medida do cateto correspondente. Se tivéssemos somado 3 em vez de subtrair, encontraríamos 14, e o cateto mediria 17 cm, diferente dos 11 cm do outro.", expressao: "Alternativa C — 8", foco: "8", final: true, answer: "8"},
      ],
    },
    // Item 9 — Cálculos — razão entre áreas (k²) e entre volumes (k³)
    "geo-59": {
      guiaRevisado: "item9FatorArea",
      passosResolucao: [
        {titulo: "Entenda a fórmula da área do losango", explicacao: "Imagine um retângulo em volta do losango, com lados paralelos às diagonais e passando pelos vértices. Seus lados medem o mesmo que as diagonais D e d. Elas são perpendiculares e separam esse retângulo em quatro retângulos menores, e o losango ocupa metade de cada um. Por isso, a área do losango é a metade do produto das diagonais.", expressao: "área = (D · d) ÷ 2", foco: "D · d"},
        {titulo: "Calcule a área original", explicacao: "As diagonais medem 16 cm e 12 cm. O produto é 16 · 12 = 192, e a metade de 192 é 96. Como multiplicamos centímetros por centímetros, a área fica em cm².", expressao: "(16 · 12) ÷ 2 = 96 cm²", foco: "16 · 12"},
        {titulo: "Dobre as duas diagonais", explicacao: "Dobrar é multiplicar por 2. A diagonal de 16 cm passa a medir 32 cm, e a de 12 cm passa a medir 24 cm.", expressao: "2 · 16 = 32 e 2 · 12 = 24", foco: "16 = 32 e 2 · 12"},
        {titulo: "Calcule a nova área", explicacao: "A figura continua sendo um losango, então a fórmula é a mesma; só as medidas mudam. O produto das novas diagonais é 32 · 24 = 768, e a metade de 768 é 384.", expressao: "(32 · 24) ÷ 2 = 384 cm²", foco: "384 cm²"},
        {titulo: "Compare as duas áreas", explicacao: "Para saber por quanto a área foi multiplicada, divida a área nova pela original. O resultado diz quantas vezes 96 cm² cabem em 384 cm².", expressao: "384 ÷ 96 = 4", foco: "384 ÷ 96"},
        {titulo: "Confira o fator e conclua", explicacao: "Cada diagonal dobrou; por isso, o produto delas ficou multiplicado por 2 · 2 = 4. A divisão por 2 da fórmula não muda esse fator. Logo, a área é multiplicada por 4.", expressao: "Alternativa C — 4", foco: "4", final: true, answer: "4"},
      ],
    },
    // Item 5 — Conceitos — congruência de triângulos (LLL, LAL, ALA, LAAo)
    "geo-8": {
      guiaRevisado: "item5CorrespondenciaCongruencia",
      passosResolucao: [
        {titulo: "Entenda o que é ser congruente", explicacao: "Dois triângulos são congruentes quando um se encaixa exatamente sobre o outro. Para fazer o encaixe, podemos deslizar, girar ou virar um deles, mas não podemos esticar, encolher nem deformar.", expressao: "congruentes = encaixe exato", foco: "encaixe exato"},
        {titulo: "Veja o que coincide no encaixe", explicacao: "No encaixe exato, cada lado fica sobre um lado de mesmo comprimento, como os de 3 cm, 4 cm e 5 cm da figura. Cada ângulo também fica sobre um ângulo de mesma abertura. Esses pares que coincidem são chamados de correspondentes.", expressao: "3 cm, 4 cm e 5 cm nos dois; ângulos iguais", foco: "3 cm, 4 cm e 5 cm"},
        {titulo: "Veja o que pode ser diferente", explicacao: "Os dois triângulos da figura estão em lugares diferentes e, mesmo assim, são congruentes: basta deslizar um deles para que o encaixe aconteça. Portanto, estar na mesma posição não é uma exigência da congruência.", expressao: "a posição pode mudar", foco: "posição"},
        {titulo: "Junte o que os triângulos têm em comum", explicacao: "Ângulos correspondentes iguais e lados correspondentes iguais garantem a mesma forma e também o mesmo tamanho. A área também é igual, mas falar somente dela, ou apenas dos ângulos, deixaria de fora parte do que a congruência garante.", expressao: "Alternativa B — Mesma forma e mesmas medidas", foco: "Mesma forma e mesmas medidas", final: true, answer: "Mesma forma e mesmas medidas"},
      ],
    },
    "geo-13": {
      guiaRevisado: "item5SiglasCasos",
      passosResolucao: [
        {titulo: "Observe quais elementos foram comparados", explicacao: "O enunciado informa que os três lados de um triângulo são iguais aos lados correspondentes do outro. Nenhum ângulo foi informado. A figura mostra um exemplo: lados de 3 cm, 4 cm e 5 cm nos dois triângulos.", expressao: "3 cm, 4 cm e 5 cm nos dois", foco: "3 cm, 4 cm e 5 cm"},
        {titulo: "Entenda por que os três lados bastam", explicacao: "Desenhe o lado de 5 cm. Com o compasso, trace uma circunferência de raio 3 cm com centro em uma ponta dele e outra de raio 4 cm com centro na outra ponta. O terceiro vértice precisa estar nas duas circunferências. Elas se cruzam em dois pontos, um de cada lado do segmento, e os dois triângulos obtidos são iguais, apenas virados. Logo, essas medidas não permitem triângulos de formas ou tamanhos diferentes. O mesmo raciocínio vale para os três lados de qualquer outro triângulo.", expressao: "três lados fixos → um só triângulo possível", foco: "três lados fixos"},
        {titulo: "Leia o significado das letras", explicacao: "Os casos de congruência são indicados por siglas. Cada letra representa um elemento comparado: L é um lado e A é um ângulo.", expressao: "L = lado; A = ângulo", foco: "L = lado"},
        {titulo: "Escreva a sigla dos três lados", explicacao: "Como foram comparados três lados, usamos três letras L, uma para cada lado. A sigla AAA falaria de três ângulos, que não foram informados e, sozinhos, não fixam o tamanho do triângulo.", expressao: "Alternativa B — LLL", foco: "LLL", final: true, answer: "LLL"},
      ],
    },
    "geo-19": {
      guiaRevisado: "item5SiglasCasos",
      passosResolucao: [
        {titulo: "Localize o ângulo entre os lados", explicacao: "Ângulo compreendido entre dois lados é aquele que fica no ponto em que esses lados se encontram. Na figura, por exemplo, os lados de 3 cm e 4 cm se encontram em um vértice, e o ângulo desse vértice é o compreendido entre eles.", expressao: "3 cm — ângulo entre eles — 4 cm", foco: "3 cm — ângulo entre eles — 4 cm"},
        {titulo: "Entenda por que esses dados bastam", explicacao: "Desenhe o ângulo e marque, a partir do vértice, o comprimento de cada um dos dois lados. As pontas dos lados ficam em lugares definidos, e só há um segmento que liga uma ponta à outra. Assim, o terceiro lado e o triângulo inteiro ficam determinados.", expressao: "dois lados + ângulo entre eles → terceiro lado definido", foco: "terceiro lado definido"},
        {titulo: "Entenda a ordem das letras na sigla", explicacao: "Nas siglas dos casos de congruência, L representa um lado e A representa um ângulo. A ordem também importa: a letra do meio indica o elemento que fica entre os outros dois.", expressao: "letra do meio = elemento entre os outros dois", foco: "letra do meio"},
        {titulo: "Escreva a sigla na ordem certa", explicacao: "Percorrendo os elementos comparados, temos lado, ângulo e lado. Por isso, a letra A fica entre duas letras L. A sigla ALA indicaria outra situação: dois ângulos e o lado entre eles.", expressao: "Alternativa B — LAL", foco: "LAL", final: true, answer: "LAL"},
      ],
    },
    "geo-material-8": {
      guiaRevisado: "item5SiglasCasos",
      passosResolucao: [
        {titulo: "Identifique os pares congruentes", explicacao: "Lados congruentes são lados de mesmo comprimento. O enunciado compara os três pares de lados e não cita nenhum ângulo. É o que aparece na figura: cada lado de um triângulo tem um lado de mesma medida no outro.", expressao: "nos dois: 3 cm, 4 cm e 5 cm", foco: "3 cm, 4 cm e 5 cm"},
        {titulo: "Verifique se os lados determinam o triângulo", explicacao: "Comece pelo lado de 4 cm. O terceiro vértice precisa ficar a 3 cm de uma ponta e a 5 cm da outra. Traçando com o compasso um arco de 3 cm com centro na primeira ponta e outro de 5 cm com centro na segunda, só encontramos dois cruzamentos, um de cada lado do segmento. Eles formam triângulos iguais, como uma figura e sua imagem no espelho. O mesmo vale para outras medidas de lados de um triângulo; portanto, conhecer os três lados basta para garantir a congruência.", expressao: "três medidas de lado → triângulo determinado", foco: "triângulo determinado"},
        {titulo: "Relacione letras e elementos", explicacao: "Na sigla de um caso de congruência, aparece uma letra para cada elemento comparado: L para lado e A para ângulo.", expressao: "lado → L; ângulo → A", foco: "lado → L"},
        {titulo: "Monte a sigla do caso", explicacao: "São três pares de lados e nenhum par de ângulos. A sigla precisa, então, ter três letras L e nenhuma letra A. As outras siglas apresentadas incluem ângulos, que não fazem parte dos dados.", expressao: "Alternativa C — LLL", foco: "LLL", final: true, answer: "LLL"},
      ],
    },
    "geo-material-9": {
      guiaRevisado: "item5SiglasCasos",
      passosResolucao: [
        {titulo: "Encontre o vértice comum aos dois lados", explicacao: "O ângulo compreendido entre dois lados tem como vértice o ponto em que eles se encontram. Use como exemplo os lados de 4 cm e 5 cm da figura: eles se encontram no vértice de baixo, e é ali que está o ângulo entre eles.", expressao: "4 cm — ângulo entre eles — 5 cm", foco: "4 cm — ângulo entre eles — 5 cm"},
        {titulo: "Veja como o triângulo fica determinado", explicacao: "A medida do ângulo fixa a abertura entre os dois lados, e os comprimentos fixam onde cada lado termina. Para fechar o triângulo, resta ligar essas duas pontas, e só há um segmento que faz isso. Assim, dois triângulos com esses mesmos dados são congruentes.", expressao: "abertura e dois comprimentos fixos → triângulo definido", foco: "triângulo definido"},
        {titulo: "Use a posição para ler a sigla", explicacao: "Nas siglas, L significa lado e A significa ângulo. As letras seguem a ordem dos elementos no contorno do triângulo; por isso, a do meio mostra o que está entre os outros dois.", expressao: "L = lado; A = ângulo; meio = entre os outros", foco: "meio = entre os outros"},
        {titulo: "Monte a sigla com o ângulo no meio", explicacao: "O contorno passa por um lado, pelo ângulo e pelo outro lado. Trocando cada elemento por sua letra, o A fica entre os dois L. Em ALA aconteceria o contrário: um lado ficaria entre dois ângulos.", expressao: "Alternativa A — LAL", foco: "LAL", final: true, answer: "LAL"},
      ],
    },
    "geo-material-10": {
      guiaRevisado: "item5SiglasCasos",
      passosResolucao: [
        {titulo: "Localize o lado entre os ângulos", explicacao: "O lado situado entre dois ângulos é o que liga os vértices deles. Tome como exemplo o lado de 3 cm da figura: em cada ponta dele há um ângulo, e o lado fica entre os dois.", expressao: "ângulo — lado de 3 cm — ângulo", foco: "lado de 3 cm"},
        {titulo: "Entenda por que esses dados bastam", explicacao: "Desenhe o lado conhecido. Em cada ponta, o ângulo indica a direção em que o próximo lado deve seguir. Essas duas linhas se encontram em um único ponto, que é o terceiro vértice. Por isso, não há como formar um triângulo com outras medidas.", expressao: "um lado + ângulos nas duas pontas → terceiro vértice definido", foco: "terceiro vértice definido"},
        {titulo: "Leia as letras e a ordem da sigla", explicacao: "A letra A representa um ângulo e a letra L representa um lado. A letra que fica no meio da sigla representa o elemento situado entre os outros dois.", expressao: "A = ângulo; L = lado; meio = entre os outros", foco: "meio = entre os outros"},
        {titulo: "Escreva a sigla com o lado no meio", explicacao: "A ordem dos elementos é ângulo, lado e ângulo; então, o L fica entre as duas letras A. LAAo também usa um lado e dois ângulos, mas nele um dos ângulos fica em frente ao lado, e não em uma de suas pontas.", expressao: "Alternativa B — ALA", foco: "ALA", final: true, answer: "ALA"},
      ],
    },
    "geo-material-11": {
      guiaRevisado: "item5SiglasCasos",
      passosResolucao: [
        {titulo: "Conte os elementos da sigla", explicacao: "Nas siglas de congruência, L significa lado e A significa ângulo. Em LAAo há uma letra L e duas letras A; portanto, conhecemos um lado e dois ângulos. A letra o não é outro elemento: ela informa a posição do último ângulo.", expressao: "LAAo: 1 lado e 2 ângulos", foco: "1 lado e 2 ângulos"},
        {titulo: "Localize o ângulo ao lado do L", explicacao: "O primeiro A vem logo depois do L, o que indica um ângulo que encosta no lado conhecido. Seu vértice está em uma das pontas desse lado. Se o lado for o de 3 cm da figura, pode ser, por exemplo, o ângulo entre os lados de 3 cm e 4 cm.", expressao: "L e A vizinhos → ângulo em uma ponta do lado", foco: "ângulo em uma ponta do lado"},
        {titulo: "Localize o ângulo marcado com a letra o", explicacao: "A letra o vem de \"oposto\", que aqui quer dizer \"em frente\". O vértice desse ângulo não está no lado conhecido. Para o lado de 3 cm da figura, é o ângulo do vértice de baixo, onde se encontram os lados de 4 cm e 5 cm.", expressao: "último A, com a letra o → ângulo em frente ao lado", foco: "em frente ao lado"},
        {titulo: "Reúna os três elementos", explicacao: "A sigla indica um lado, um ângulo que encosta nele e outro que fica à sua frente. O ângulo que encosta no lado é chamado de adjacente, e o que fica à frente é o oposto.", expressao: "Alternativa C — Um lado, um ângulo adjacente e o ângulo oposto ao lado", foco: "ângulo adjacente", final: true, answer: "Um lado, um ângulo adjacente e o ângulo oposto ao lado"},
      ],
    },
    "geo-material-12": {
      guiaRevisado: "item5CasoRetangulo",
      passosResolucao: [
        {titulo: "Traduza as letras do caso", explicacao: "A letra A representa um ângulo, e cada L representa um lado. Como o caso é próprio dos triângulos retângulos, o ângulo comparado é o de 90°, que todos eles têm.", expressao: "A.L.L.: ângulo de 90° e dois lados", foco: "ângulo de 90°"},
        {titulo: "Descubra a posição dos dois lados", explicacao: "Se os dois lados formassem o ângulo de 90°, ele estaria entre eles, e a sigla seria L.A.L. Em A.L.L., o ângulo não está no meio: um dos lados ajuda a formá-lo, e o outro fica em frente a ele.", expressao: "um lado forma os 90°; o outro fica em frente", foco: "o outro fica em frente"},
        {titulo: "Calcule o lado que falta em um exemplo", explicacao: "Imagine um triângulo retângulo com 5 cm no lado em frente aos 90° e 4 cm em um dos lados que formam esse ângulo. Chame de c o lado que falta. O teorema de Pitágoras diz que, em todo triângulo retângulo, o quadrado do lado em frente aos 90° é igual à soma dos quadrados dos outros dois. Então, 25 = 16 + c². Subtraindo 16 dos dois lados, obtemos c² = 9. Como c é um comprimento, c = 3 cm.", expressao: "5² = 4² + c² → c = 3 cm", foco: "c = 3 cm"},
        {titulo: "Verifique se esses dados bastam", explicacao: "No exemplo, o lado que falta só pode medir 3 cm. Com outras medidas acontece o mesmo: conhecidos o lado em frente aos 90° e um dos lados que formam esse ângulo, a conta dá um único valor para o terceiro. Assim, dois triângulos retângulos com esses dados iguais têm os três lados iguais e, por isso, são congruentes.", expressao: "mesmos dados → três lados iguais → congruentes", foco: "três lados iguais"},
        {titulo: "Dê nome aos elementos comparados", explicacao: "O lado em frente ao ângulo reto é a hipotenusa, e cada lado que forma esse ângulo é um cateto. Portanto, o caso compara o ângulo reto, um dos catetos e a hipotenusa. Comparar somente as hipotenusas não bastaria, pois os catetos ainda poderiam ser diferentes.", expressao: "Alternativa B — Ângulo reto, um cateto e a hipotenusa", foco: "um cateto e a hipotenusa", final: true, answer: "Ângulo reto, um cateto e a hipotenusa"},
      ],
    },
    "geo-material-13": {
      guiaRevisado: "item5AmpliacaoAngulos",
      passosResolucao: [
        {titulo: "Veja o que AAA informa", explicacao: "Cada letra A representa um par de ângulos iguais. Assim, AAA compara os três ângulos dos triângulos, mas não diz nada sobre o comprimento dos lados.", expressao: "AAA: três ângulos, nenhum lado", foco: "nenhum lado"},
        {titulo: "Amplie um triângulo da figura", explicacao: "Imagine ampliar um dos triângulos da figura até que todos os lados tenham o dobro do comprimento. Como todos aumentam na mesma proporção, o desenho não fica deformado e os ângulos não mudam, como acontece ao ampliar uma foto.", expressao: "3, 4 e 5 cm → 6, 8 e 10 cm", foco: "3, 4 e 5 cm"},
        {titulo: "Compare o original com a ampliação", explicacao: "Os três ângulos do original são iguais aos da ampliação, exatamente como AAA pede. Mesmo assim, um triângulo não se encaixa sobre o outro, porque os lados têm comprimentos diferentes. Eles não são congruentes.", expressao: "ângulos iguais, mas 3 cm ≠ 6 cm", foco: "3 cm ≠ 6 cm"},
        {titulo: "Explique o que falta em AAA", explicacao: "Três ângulos iguais garantem a mesma forma, mas o exemplo mostra que o tamanho pode ser diferente. Triângulos assim são chamados de semelhantes. Para serem também congruentes, seus lados correspondentes precisam ter as mesmas medidas.", expressao: "Alternativa B — Porque os triângulos podem ter a mesma forma e tamanhos diferentes", foco: "mesma forma e tamanhos diferentes", final: true, answer: "Porque os triângulos podem ter a mesma forma e tamanhos diferentes"},
      ],
    },
    "geo-material-14": {
      guiaRevisado: "item5CorrespondenciaCongruencia",
      passosResolucao: [
        {titulo: "Forme os pares de vértices", explicacao: "O símbolo ≅ significa \"é congruente a\". Nessa escrita, a ordem das letras mostra quais vértices se correspondem: primeira com primeira, segunda com segunda e terceira com terceira. É essa ordem que devemos seguir, e não a posição dos triângulos em um desenho.", expressao: "A ↔ D; B ↔ E; C ↔ F", foco: "A ↔ D; B ↔ E; C ↔ F"},
        {titulo: "Localize as pontas do lado BC", explicacao: "O lado BC liga os vértices B e C, que são a segunda e a terceira letras de ΔABC. O lado correspondente deve ligar os vértices que ocupam essas mesmas posições no outro triângulo.", expressao: "BC → segunda e terceira letras", foco: "segunda e terceira letras"},
        {titulo: "Escreva o lado correspondente", explicacao: "Em ΔDEF, a segunda letra é E e a terceira é F. Então, B corresponde a E, C corresponde a F, e o lado BC corresponde a EF. Os lados DE e DF também estão em ΔDEF, mas correspondem a outros: DE corresponde a AB, e DF corresponde a AC.", expressao: "Alternativa C — EF", foco: "EF", final: true, answer: "EF"},
      ],
    },
    // Item 10 — Conceitos — paralelogramo, retângulo, losango, quadrado e trapézio
    "geo-41": {
      guiaRevisado: "item10SomaQuadrilatero",
      passosResolucao: [
        {titulo: "Divida o quadrilátero em dois triângulos", explicacao: "Já sabemos que os três ângulos internos de um triângulo somam 180°. Para aproveitar isso, ligue dois vértices opostos do quadrilátero com uma diagonal que fique dentro dele. Sempre existe pelo menos uma assim. Ela separa a figura em dois triângulos.", expressao: "1 diagonal → 2 triângulos", foco: "2 triângulos"},
        {titulo: "Veja para onde vão os ângulos", explicacao: "Nos dois vértices ligados pela diagonal, o ângulo do quadrilátero foi repartido: uma parte ficou em cada triângulo. Nos outros dois vértices, o ângulo ficou inteiro em um dos triângulos. Nenhum pedaço sobrou nem foi contado duas vezes. Por isso, os quatro ângulos do quadrilátero somam o mesmo que os ângulos dos dois triângulos juntos.", expressao: "soma = 180° + 180°", foco: "180° + 180°"},
        {titulo: "Some e confira na figura", explicacao: "Somando os dois triângulos, 180° + 180° = 360°. O retângulo da figura confirma o resultado em um caso conhecido: 4 × 90° = 360°. Já 180° é a soma dos ângulos de apenas um dos triângulos.", expressao: "Alternativa C — 360°", foco: "360°", final: true, answer: "360°"},
      ],
    },
    "geo-material-41": {
      guiaRevisado: "item10SomaQuadrilatero",
      passosResolucao: [
        {titulo: "Trace uma diagonal", explicacao: "Em um quadrilátero convexo, nenhum canto aponta para dentro, e qualquer diagonal fica no interior da figura. Escolha uma delas: ela vai de um vértice ao vértice oposto e forma dois triângulos.", expressao: "quadrilátero = 2 triângulos", foco: "2 triângulos"},
        {titulo: "Relacione os ângulos das figuras", explicacao: "A diagonal reparte os ângulos dos dois vértices que ela liga. Juntando as partes, cada ângulo volta a ficar completo. Os ângulos dos outros dois vértices não são cortados. Assim, os ângulos dos dois triângulos formam exatamente os quatro ângulos do quadrilátero. Cada triângulo contribui com 180°, que é a soma de seus ângulos internos.", expressao: "soma = 2 × 180°", foco: "2 × 180°"},
        {titulo: "Calcule e teste o resultado", explicacao: "A conta dá 2 × 180° = 360°. Esse total não depende do formato. Veja dois exemplos: no retângulo da figura, 90° + 90° + 90° + 90° = 360°; em um paralelogramo com ângulos de 70° e 110°, 70° + 110° + 70° + 110° = 360°.", expressao: "Alternativa C — 360°", foco: "360°", final: true, answer: "360°"},
      ],
    },
    "geo-42": {
      guiaRevisado: "item10RequisitosNomes",
      passosResolucao: [
        {titulo: "Junte as duas condições pedidas", explicacao: "O nome procurado precisa garantir duas coisas ao mesmo tempo: lados todos iguais e ângulos todos de 90°. O retângulo, como o da figura, garante os ângulos, mas pode ter lados de medidas diferentes. O losango garante os lados, mas pode ter ângulos diferentes de 90°. Cada um desses nomes garante só uma das condições.", expressao: "4 lados iguais e 4 ângulos de 90°", foco: "90°"},
        {titulo: "Dê o nome que garante as duas", explicacao: "O quadrilátero com os quatro lados iguais e os quatro ângulos retos chama-se quadrado. O trapézio não serve, porque tem somente um par de lados paralelos, e o quadrado tem dois.", expressao: "Alternativa C — Quadrado", foco: "Quadrado", final: true, answer: "Quadrado"},
      ],
    },
    "geo-43": {
      guiaRevisado: "item10RequisitosNomes",
      passosResolucao: [
        {titulo: "Interprete a expressão “sem exigir”", explicacao: "Ter quatro ângulos retos, isto é, de 90°, é obrigatório. Já os quatro lados iguais não são obrigatórios, mas também não são proibidos: os lados podem ser todos iguais ou não. Procuramos, então, o nome que depende só dos ângulos, como os que estão marcados na figura.", expressao: "obrigatório: 4 ângulos de 90°", foco: "90°"},
        {titulo: "Dê o nome ligado aos ângulos", explicacao: "O quadrilátero com quatro ângulos retos chama-se retângulo. O quadrado também é um retângulo, só que com os lados todos iguais. Losango e deltoide, a figura em forma de pipa, são nomes ligados a lados iguais, e trapézio é um nome ligado a lados paralelos. Nenhum dos três obriga os quatro ângulos a serem retos.", expressao: "Alternativa A — Retângulo", foco: "Retângulo", final: true, answer: "Retângulo"},
      ],
    },
    "geo-44": {
      guiaRevisado: "item10RequisitosNomes",
      passosResolucao: [
        {titulo: "Imagine um losango que se movimenta", explicacao: "A palavra “sempre” pede algo que aconteça em todos os losangos, e não só em alguns. Para testar, imagine o losango da figura feito com quatro canudos de 5 cm, presos pelas pontas. Ao aproximar dois cantos opostos, ele muda de formato, e cada posição mostra um losango diferente.", expressao: "canudos: 5 cm, 5 cm, 5 cm e 5 cm", foco: "5 cm"},
        {titulo: "Observe o que muda no movimento", explicacao: "Os ângulos mudam: dois aumentam e os outros dois diminuem. As diagonais, que ligam os cantos opostos, também mudam: uma cresce e a outra encolhe. Só em uma posição especial, a do quadrado, os ângulos ficam retos e as diagonais ficam iguais. Portanto, nada disso vale sempre.", expressao: "mudam: ângulos e diagonais", foco: "ângulos e diagonais"},
        {titulo: "Conclua com o que não muda", explicacao: "Os canudos continuam com a mesma medida em todas as posições. É isso que define o losango: ele é o paralelogramo com os quatro lados iguais. E, como todo paralelogramo, tem dois pares de lados paralelos, não apenas um.", expressao: "Alternativa A — Quatro lados iguais", foco: "Quatro lados iguais", final: true, answer: "Quatro lados iguais"},
      ],
    },
    "geo-54": {
      guiaRevisado: "item10RequisitosNomes",
      passosResolucao: [
        {titulo: "Veja o que os dois têm em comum", explicacao: "O losango e o quadrado são paralelogramos e, por isso, têm dois pares de lados paralelos. Os dois também têm os quatro lados iguais, como os de 5 cm da figura. Nada disso serve para distinguir um do outro.", expressao: "em comum: lados iguais e paralelos", foco: "lados iguais e paralelos"},
        {titulo: "Compare os ângulos em um exemplo", explicacao: "O quadrado é obrigado a ter quatro ângulos de 90°. Para testar o losango, imagine dois triângulos equiláteros de lado 5 cm encostados por um lado inteiro. O contorno tem quatro lados de 5 cm, portanto é um losango. Dois de seus ângulos são ângulos dos triângulos equiláteros e medem 60°.", expressao: "quadrado: 90° ; este losango: 60°", foco: "este losango: 60°"},
        {titulo: "Escreva a diferença encontrada", explicacao: "O exemplo mostra que uma figura pode ser losango sem ter ângulos retos. Não precisar, porém, é diferente de não poder: quando um losango tem os quatro ângulos retos, ele é também um quadrado.", expressao: "Alternativa A — O losango não precisa ter ângulos retos", foco: "não precisa ter ângulos retos", final: true, answer: "O losango não precisa ter ângulos retos"},
      ],
    },
    "geo-material-48": {
      guiaRevisado: "item10RequisitosNomes",
      passosResolucao: [
        {titulo: "Observe os ângulos do quadrado", explicacao: "Todo quadrado tem quatro ângulos retos. Essa é a única condição para um quadrilátero ser chamado de retângulo: a definição não proíbe que os lados sejam iguais. Portanto, o quadrado cumpre essa condição.", expressao: "4 ângulos retos → é retângulo", foco: "ângulos retos"},
        {titulo: "Observe os lados do quadrado", explicacao: "Todo quadrado também tem quatro lados iguais, como os de 5 cm da figura. Essa é a condição para um quadrilátero ser chamado de losango, e a definição não proíbe que os ângulos sejam retos. O quadrado cumpre essa condição também.", expressao: "4 lados iguais → é losango", foco: "lados iguais"},
        {titulo: "Junte as duas classificações", explicacao: "“Simultaneamente” quer dizer ao mesmo tempo. O quadrado é retângulo e losango; por isso, as respostas com “somente” ficam incompletas. Ele não é trapézio na definição deste material, que pede exatamente um par de lados paralelos, porque o quadrado tem dois pares.", expressao: "Alternativa B — Retângulo e losango", foco: "Retângulo e losango", final: true, answer: "Retângulo e losango"},
      ],
    },
    "geo-55": {
      guiaRevisado: "item10ParalelogramoLadosAngulos",
      passosResolucao: [
        {titulo: "Comece pela definição de paralelogramo", explicacao: "Paralelogramo é o quadrilátero em que cada lado é paralelo ao lado oposto. A figura mostra um quadrado, que é um caso especial. Como a pergunta fala de todo paralelogramo, desenhe no caderno um inclinado, com vértices A, B, C e D nessa ordem. Falta descobrir como são as medidas dos lados opostos.", expressao: "AB ∥ CD e AD ∥ BC", foco: "AB ∥ CD e AD ∥ BC"},
        {titulo: "Trace a diagonal e compare os ângulos", explicacao: "A diagonal AC corta as retas paralelas AB e CD. Os ângulos ∠BAC e ∠DCA ficam entre essas retas, em lados opostos da diagonal: são alternos internos. Como as retas são paralelas, eles têm a mesma medida. Com AD e BC, que também são paralelas, acontece o mesmo: ∠BCA e ∠DAC são iguais.", expressao: "∠BAC = ∠DCA e ∠BCA = ∠DAC", foco: "∠BAC = ∠DCA e ∠BCA = ∠DAC"},
        {titulo: "Compare os dois triângulos formados", explicacao: "A diagonal separa o paralelogramo nos triângulos ABC e CDA. O lado AC pertence aos dois, e os ângulos nas pontas dele são iguais, como vimos. Um lado e os dois ângulos junto a ele formam o caso ALA; então, os outros lados também têm as mesmas medidas. AB corresponde a CD, e BC corresponde a DA.", expressao: "ALA → AB = CD e BC = DA", foco: "AB = CD e BC = DA"},
        {titulo: "Reúna as duas informações", explicacao: "Os lados opostos são paralelos, pela definição, e têm a mesma medida, como mostraram os triângulos. Lados de mesma medida são chamados de congruentes.", expressao: "Alternativa B — Paralelos e congruentes", foco: "Paralelos e congruentes", final: true, answer: "Paralelos e congruentes"},
      ],
    },
    "geo-material-42": {
      guiaRevisado: "item10ParalelogramoLadosAngulos",
      passosResolucao: [
        {titulo: "Separe o que a definição já garante", explicacao: "Pela definição, os lados opostos de um paralelogramo são paralelos. O que ainda precisamos comparar são as medidas. O quadrado da figura tem todos os lados iguais, mas ele é só um caso. Para pensar em todos, desenhe um paralelogramo ABCD inclinado, com os vértices nessa ordem, e trace a diagonal BD.", expressao: "AB ∥ CD e AD ∥ BC", foco: "AB ∥ CD e AD ∥ BC"},
        {titulo: "Encontre ângulos iguais junto a BD", explicacao: "A diagonal BD corta os dois pares de lados paralelos. Entre AB e CD, ela forma os ângulos ∠ABD e ∠CDB; entre AD e BC, forma ∠ADB e ∠CBD. Em cada par, os ângulos ficam entre as paralelas e em lados opostos da diagonal. São alternos internos e, como as retas são paralelas, têm a mesma medida.", expressao: "∠ABD = ∠CDB e ∠ADB = ∠CBD", foco: "∠ABD = ∠CDB e ∠ADB = ∠CBD"},
        {titulo: "Use os triângulos para comparar os lados", explicacao: "Os triângulos ABD e CDB têm o lado BD em comum e ângulos iguais nas duas pontas desse lado. Pelo caso ALA, as demais medidas também são iguais. Em cada triângulo, compare os lados que ficam em frente a ângulos iguais: AB com CD e AD com CB.", expressao: "ALA → AB = CD e AD = CB", foco: "AB = CD e AD = CB"},
        {titulo: "Junte direção e medida", explicacao: "Os lados opostos têm a mesma direção, pois são paralelos, e a mesma medida, isto é, são congruentes. O raciocínio partiu apenas da definição; por isso, vale para qualquer paralelogramo, e não só para o quadrado da figura.", expressao: "Alternativa A — Paralelos e congruentes", foco: "Paralelos e congruentes", final: true, answer: "Paralelos e congruentes"},
      ],
    },
    "geo-material-43": {
      guiaRevisado: "item10ParalelogramoLadosAngulos",
      passosResolucao: [
        {titulo: "Trace AC e encontre ângulos iguais", explicacao: "Ângulos opostos não têm lado em comum: na figura, são Â e Ĉ, e também B̂ e D̂. Para compará-los, imagine a diagonal AC. Ela corta os lados paralelos AB e CD e forma com eles os ângulos alternos internos ∠BAC e ∠DCA, que são iguais porque as retas são paralelas. Pelo mesmo motivo, com AD e BC paralelos, ∠DAC e ∠BCA são iguais.", expressao: "∠BAC = ∠DCA e ∠DAC = ∠BCA", foco: "∠BAC = ∠DCA e ∠DAC = ∠BCA"},
        {titulo: "Compare B̂ com D̂", explicacao: "Os triângulos ABC e CDA têm o lado AC em comum e, nas pontas dele, os ângulos iguais que acabamos de encontrar. Pelo caso ALA, todas as suas medidas coincidem. O ângulo em frente a AC é B̂ no primeiro triângulo e D̂ no segundo; logo, eles são iguais.", expressao: "ALA → B̂ = D̂", foco: "B̂ = D̂"},
        {titulo: "Compare Â com Ĉ", explicacao: "A diagonal reparte Â em ∠BAC e ∠DAC. Ela também reparte Ĉ em ∠DCA e ∠BCA. Cada parte de Â é igual a uma parte de Ĉ, como vimos no primeiro passo. Somando partes iguais, obtemos ângulos iguais.", expressao: "Â = Ĉ", foco: "Â = Ĉ"},
        {titulo: "Dê o nome a essa relação", explicacao: "Ângulos de mesma medida são chamados de congruentes. Em um paralelogramo com Â = 70°, por exemplo, Ĉ também mede 70°, e os dois não são retos. Eles somam 140°; portanto, ângulos opostos não são obrigatoriamente suplementares, nome usado quando a soma é 180°.", expressao: "Alternativa B — Congruentes", foco: "Congruentes", final: true, answer: "Congruentes"},
      ],
    },
    "geo-material-44": {
      guiaRevisado: "item10ParalelogramoLadosAngulos",
      passosResolucao: [
        {titulo: "Localize dois ângulos consecutivos", explicacao: "Ângulos consecutivos têm um lado em comum. A figura mostra um retângulo, que é um caso especial; desenhe também um paralelogramo inclinado, com A e B embaixo, da esquerda para a direita, e D e C em cima, na mesma ordem. Os ângulos Â e D̂ têm em comum o lado AD, que liga as retas paralelas AB e CD.", expressao: "Â e D̂, com AB ∥ CD", foco: "Â e D̂"},
        {titulo: "Forme um ângulo igual a Â", explicacao: "Prolongue o lado CD para a esquerda, além de D. Entre esse prolongamento e AD aparece um novo ângulo, do lado de fora do paralelogramo. Ele e Â são alternos internos: ficam entre as paralelas e em lados opostos da reta AD. Como as retas são paralelas, os dois têm a mesma medida.", expressao: "novo ângulo = Â", foco: "novo ângulo = Â"},
        {titulo: "Junte os dois ângulos no vértice D", explicacao: "O novo ângulo e D̂ estão lado a lado sobre a reta CD e formam uma meia-volta, de 180°. Como o novo ângulo mede o mesmo que Â, podemos trocar um pelo outro sem mudar a soma.", expressao: "Â + D̂ = 180°", foco: "180°"},
        {titulo: "Dê o nome a essa relação", explicacao: "Dois ângulos que somam 180° são chamados de suplementares. O mesmo raciocínio vale em cada lado do paralelogramo. Se um ângulo mede 70°, o consecutivo mede 110°; portanto, eles não precisam ser iguais nem ser os dois agudos. Complementares é o nome usado quando a soma é 90°.", expressao: "Alternativa C — Suplementares", foco: "Suplementares", final: true, answer: "Suplementares"},
      ],
    },
    "geo-48": {
      guiaRevisado: "item10Diagonais",
      passosResolucao: [
        {titulo: "Ponha cada diagonal em um triângulo", explicacao: "Chame de A e B os vértices de baixo do retângulo, da esquerda para a direita, de C o que fica acima de B e de D o que fica acima de A. Imagine as diagonais AC e BD, que não estão desenhadas. A diagonal AC é um lado do triângulo ABC, e a diagonal BD é um lado do triângulo BAD. Comparar esses triângulos permite comparar as diagonais.", expressao: "AC em △ABC ; BD em △BAD", foco: "AC em △ABC ; BD em △BAD"},
        {titulo: "Compare os dois triângulos", explicacao: "O lado AB pertence aos dois triângulos. Os lados BC e AD têm a mesma medida, porque são lados opostos do retângulo. O ângulo entre os lados comparados é B̂ em um triângulo e Â no outro, e os dois medem 90°. Dois lados e o ângulo entre eles são iguais: é o caso LAL, que garante que todas as outras medidas também coincidem.", expressao: "BC = AD e B̂ = Â = 90° → LAL", foco: "90°"},
        {titulo: "Compare as diagonais", explicacao: "As diagonais são os lados que faltavam comparar; então, AC = BD. Segmentos de mesma medida são chamados de congruentes. Já para as diagonais serem perpendiculares ou dividirem os ângulos ao meio, os quatro lados teriam de ser iguais, e o retângulo não exige isso. Paralelas elas nunca são, porque se cruzam.", expressao: "Alternativa B — Congruentes", foco: "Congruentes", final: true, answer: "Congruentes"},
      ],
    },
    "geo-56": {
      guiaRevisado: "item10Diagonais",
      passosResolucao: [
        {titulo: "Desenhe as diagonais e compare ângulos", explicacao: "No losango da figura, chame de A o vértice da esquerda, B o de baixo, C o da direita e D o de cima. Desenhe as diagonais AC e BD e chame de O o ponto em que se cruzam. Todo losango é um paralelogramo; por isso, os lados AB e CD são paralelos. Cada diagonal forma com esses dois lados um par de ângulos alternos internos, que ficam entre as paralelas e em lados opostos da diagonal. Como os lados são paralelos, os ângulos de cada par são iguais.", expressao: "∠OAB = ∠OCD e ∠OBA = ∠ODC", foco: "∠OAB = ∠OCD e ∠OBA = ∠ODC"},
        {titulo: "Compare as partes de cada diagonal", explicacao: "Nos triângulos AOB e COD, os lados AB e CD são iguais, porque são lados do losango, e os ângulos nas pontas deles também são iguais, como acabamos de ver. Um lado e os dois ângulos junto a ele formam o caso ALA; então, os outros lados dos triângulos também têm as mesmas medidas.", expressao: "ALA → AO = CO e BO = DO", foco: "AO = CO e BO = DO"},
        {titulo: "Compare dois triângulos vizinhos", explicacao: "Agora observe os triângulos AOB e COB. Os lados AB e CB são iguais, porque são lados do losango. Acabamos de ver que AO = CO, e o lado BO pertence aos dois. Com os três lados iguais, vale o caso LLL, e os ângulos dos dois triângulos no ponto O têm a mesma medida.", expressao: "LLL → ∠AOB = ∠COB", foco: "∠AOB = ∠COB"},
        {titulo: "Calcule o ângulo entre as diagonais", explicacao: "Os ângulos ∠AOB e ∠COB estão lado a lado sobre a diagonal AC. Juntos, eles formam uma meia-volta, que mede 180°. Como são iguais, cada um mede a metade.", expressao: "∠AOB = 180° ÷ 2 = 90°", foco: "90°"},
        {titulo: "Reúna as duas descobertas", explicacao: "O ponto O divide cada diagonal em duas partes iguais, e as diagonais formam 90°, ou seja, são perpendiculares. Elas só têm a mesma medida quando o losango é um quadrado.", expressao: "Alternativa B — São perpendiculares e se cortam ao meio", foco: "perpendiculares e se cortam ao meio", final: true, answer: "São perpendiculares e se cortam ao meio"},
      ],
    },
    "geo-material-45": {
      guiaRevisado: "item10Diagonais",
      passosResolucao: [
        {titulo: "Marque o encontro das diagonais", explicacao: "No paralelogramo à esquerda da figura, chame de A e B os vértices de baixo, da esquerda para a direita, e de D e C os de cima, na mesma ordem. No desenho, o A de “A = 40 cm²” indica a área, e não um vértice. Desenhe as diagonais AC e BD. Cada uma liga dois cantos opostos, e elas se cruzam dentro da figura, em um ponto que chamaremos de O. Vamos comparar os triângulos AOB e COD, que têm vértice nesse ponto.", expressao: "AC e BD se cruzam em O", foco: "O"},
        {titulo: "Encontre medidas iguais nos triângulos", explicacao: "Os lados AB e CD são opostos no paralelogramo; por isso, têm a mesma medida e são paralelos. A diagonal AC forma com eles os ângulos ∠OAB e ∠OCD. A diagonal BD forma ∠OBA e ∠ODC. Em cada par, os ângulos são alternos internos entre retas paralelas e, portanto, iguais.", expressao: "∠OAB = ∠OCD e ∠OBA = ∠ODC", foco: "∠OAB = ∠OCD e ∠OBA = ∠ODC"},
        {titulo: "Compare as partes de cada diagonal", explicacao: "Os triângulos AOB e COD têm um lado igual, AB = CD, e ângulos iguais nas pontas desse lado. Pelo caso ALA, os outros lados também coincidem. OA e OC formam a diagonal AC; OB e OD formam a diagonal BD.", expressao: "ALA → OA = OC e OB = OD", foco: "OA = OC e OB = OD"},
        {titulo: "Interprete as igualdades", explicacao: "O ponto O está no meio de AC e no meio de BD; logo, cada diagonal corta a outra ao meio. As demais relações dependem do tipo de paralelogramo: as diagonais só têm a mesma medida quando ele é retângulo e só são perpendiculares quando ele é losango.", expressao: "Alternativa C — Cortam-se ao meio", foco: "ao meio", final: true, answer: "Cortam-se ao meio"},
      ],
    },
    "geo-material-46": {
      guiaRevisado: "item10Diagonais",
      passosResolucao: [
        {titulo: "Desenhe as diagonais e compare ângulos", explicacao: "No retângulo à direita da figura, chame de A e B os vértices de baixo, da esquerda para a direita, e de D e C os de cima, na mesma ordem. No desenho, o A de “A = 40 cm²” indica a área, e não um vértice. Desenhe as diagonais AC e BD, que se cruzam em um ponto O. Os lados AB e CD são paralelos; por isso, cada diagonal forma com eles dois ângulos alternos internos iguais.", expressao: "∠OAB = ∠OCD e ∠OBA = ∠ODC", foco: "∠OAB = ∠OCD e ∠OBA = ∠ODC"},
        {titulo: "Compare as partes de cada diagonal", explicacao: "Nos triângulos AOB e COD, os lados AB e CD são iguais, porque são lados opostos do retângulo, e os ângulos nas pontas deles também são iguais, como acabamos de ver. Pelo caso ALA, os outros lados dos triângulos têm as mesmas medidas. Eles são as partes das diagonais.", expressao: "ALA → OA = OC e OB = OD", foco: "OA = OC e OB = OD"},
        {titulo: "Compare as diagonais inteiras", explicacao: "Agora use os triângulos ABC e BAD, que têm as diagonais AC e BD como lados. O lado AB pertence aos dois. BC e AD são iguais, por serem lados opostos, e os ângulos B̂ e Â são retos. Dois lados e o ângulo entre eles são iguais. Pelo caso LAL, os terceiros lados, que são as diagonais, também são iguais.", expressao: "LAL → AC = BD", foco: "AC = BD"},
        {titulo: "Reúna as propriedades", explicacao: "As diagonais têm a mesma medida, isto é, são congruentes, e O é o ponto médio das duas. Isso vale para qualquer retângulo, pois não usamos as medidas da figura. Já para serem perpendiculares ou dividirem os ângulos ao meio, todos os lados teriam de ser iguais.", expressao: "Alternativa A — São congruentes e cortam-se ao meio", foco: "congruentes e cortam-se ao meio", final: true, answer: "São congruentes e cortam-se ao meio"},
      ],
    },
    "geo-material-47": {
      guiaRevisado: "item10Diagonais",
      passosResolucao: [
        {titulo: "Veja como a diagonal reparte os ângulos", explicacao: "No losango da figura, chame de A o vértice da esquerda, B o de baixo, C o da direita e D o de cima. Desenhe a diagonal BD. Ela separa os triângulos ABD e CBD, que têm o lado BD em comum; os outros lados são lados do losango e medem 5 cm. Com os três lados iguais, vale o caso LLL, e os ângulos também coincidem. Logo, BD divide B̂ em duas partes iguais e faz o mesmo com D̂.", expressao: "LLL → ∠ABD = ∠CBD", foco: "∠ABD = ∠CBD"},
        {titulo: "Compare os ângulos no cruzamento", explicacao: "Desenhe também a diagonal AC e chame de O o ponto em que ela cruza BD. Nos triângulos AOB e COB, os lados AB e CB são iguais, o lado BO é comum e os ângulos entre esses lados são as duas partes iguais de B̂. Pelo caso LAL, os ângulos dos dois triângulos no ponto O também são iguais.", expressao: "LAL → ∠AOB = ∠COB", foco: "∠AOB = ∠COB"},
        {titulo: "Calcule o ângulo entre as diagonais", explicacao: "Os dois ângulos que comparamos em O estão lado a lado sobre a diagonal AC. Juntos, formam uma meia-volta, de 180°. Como são iguais, basta dividir por 2.", expressao: "∠AOB = 180° ÷ 2 = 90°", foco: "90°"},
        {titulo: "Nomeie as propriedades", explicacao: "As diagonais formam 90°; por isso, são perpendiculares. Cada uma também divide ao meio os ângulos dos vértices que liga, ou seja, é bissetriz deles: o que fizemos com BD vale também para AC, pois os quatro lados são iguais. Elas só têm a mesma medida quando o losango é um quadrado.", expressao: "Alternativa B — Perpendiculares e bissetrizes dos ângulos", foco: "Perpendiculares e bissetrizes", final: true, answer: "Perpendiculares e bissetrizes dos ângulos"},
      ],
    },
    "geo-45": {
      guiaRevisado: "item10Trapezios",
      passosResolucao: [
        {titulo: "Localize os lados paralelos na figura", explicacao: "Lados paralelos ficam em retas que nunca se encontram, porque a distância entre elas é sempre a mesma. No trapézio da figura, é o que acontece com os lados de 10 cm e 6 cm. A distância entre eles é a altura, de 4 cm.", expressao: "paralelos: lados de 10 cm e 6 cm", foco: "10 cm e 6 cm"},
        {titulo: "Verifique os outros dois lados", explicacao: "Se os outros dois lados também fossem paralelos entre si, a figura seria um paralelogramo, e os lados opostos teriam a mesma medida. Mas 10 cm e 6 cm são diferentes. Logo, os outros dois lados não são paralelos.", expressao: "10 cm ≠ 6 cm → não há outro par", foco: "10 cm ≠ 6 cm"},
        {titulo: "Defina o trapézio", explicacao: "O que observamos na figura é o que define o trapézio neste material: ele tem um par de lados paralelos, e somente um. O nome não exige quatro lados iguais nem quatro ângulos retos; o trapézio da figura, por exemplo, não tem nenhuma dessas duas características.", expressao: "Alternativa B — Um par de lados paralelos", foco: "Um par", final: true, answer: "Um par de lados paralelos"},
      ],
    },
    "geo-material-49": {
      guiaRevisado: "item10Trapezios",
      passosResolucao: [
        {titulo: "Veja quantos pares podem existir", explicacao: "Dois lados vizinhos se encontram em um vértice; por isso, não podem ser paralelos. Só lados opostos podem, e um quadrilátero tem dois pares de lados opostos. Assim, ele pode ter nenhum, um ou dois pares de lados paralelos.", expressao: "pares de paralelos: 0, 1 ou 2", foco: "pares de paralelos"},
        {titulo: "Compare com o paralelogramo", explicacao: "Quando os dois pares são paralelos, o quadrilátero se chama paralelogramo, e seus lados opostos têm a mesma medida. No trapézio da figura, os lados de 10 cm e 6 cm são paralelos, mas têm medidas diferentes. Por isso, os outros dois lados não podem ser paralelos.", expressao: "10 cm ≠ 6 cm: não é paralelogramo", foco: "10 cm ≠ 6 cm"},
        {titulo: "Aplique a convenção", explicacao: "Convenção é uma escolha combinada. Este material usa o nome trapézio só para o quadrilátero com um único par de lados paralelos, como o da figura, e deixa os paralelogramos de fora. Alguns livros combinam de outro modo e pedem pelo menos um par; por isso, a palavra “exatamente” é importante aqui.", expressao: "Alternativa A — Exatamente um par de lados paralelos", foco: "Exatamente um par", final: true, answer: "Exatamente um par de lados paralelos"},
      ],
    },
    "geo-material-50": {
      guiaRevisado: "item10Trapezios",
      passosResolucao: [
        {titulo: "Localize os lados paralelos", explicacao: "Na figura, os lados paralelos são o de baixo, de 10 cm, e o de cima, de 6 cm. A linha tracejada forma 90° com eles e mede a distância entre os dois, que é a altura do trapézio.", expressao: "lados paralelos: 10 cm e 6 cm", foco: "10 cm e 6 cm"},
        {titulo: "Dê o nome a esses lados", explicacao: "Os lados paralelos do trapézio chamam-se bases. A letra B indica a base maior, de 10 cm, e a letra b, a base menor, de 6 cm. O lado de cima também é uma base: no trapézio, o nome vem do paralelismo, e não de estar embaixo. Cateto é nome de lado em outra figura, o triângulo retângulo, e diagonais e bissetrizes não são lados.", expressao: "Alternativa B — Bases", foco: "Bases", final: true, answer: "Bases"},
      ],
    },
    "geo-material-51": {
      guiaRevisado: "item10Trapezios",
      passosResolucao: [
        {titulo: "Identifique os lados comparados", explicacao: "Os lados não paralelos são os dois lados inclinados da figura, chamados de laterais. O enunciado diz que eles são congruentes, isto é, têm a mesma medida. A classificação vai depender dessa igualdade, e não das medidas das bases.", expressao: "lateral esquerda = lateral direita", foco: "lateral esquerda = lateral direita"},
        {titulo: "Dê o nome desse trapézio", explicacao: "O trapézio com as duas laterais iguais chama-se isósceles, como o triângulo que tem dois lados iguais. Se as laterais tivessem medidas diferentes, ele seria escaleno. O trapézio retângulo é reconhecido por ângulos de 90°, e não por laterais iguais. E o losango não é trapézio neste material, pois tem dois pares de lados paralelos.", expressao: "Alternativa C — Isósceles", foco: "Isósceles", final: true, answer: "Isósceles"},
      ],
    },
    "geo-material-52": {
      guiaRevisado: "item10Trapezios",
      passosResolucao: [
        {titulo: "Transforme a informação em ângulos", explicacao: "Lado não base é um dos dois lados que não são paralelos, também chamado de lateral. Se uma lateral é perpendicular às duas bases, ela forma 90° com cada uma. A figura mostra um trapézio de outro tipo: a linha tracejada é a altura, e não um lado. Desenhe no caderno um trapézio em que essa linha seja a própria lateral esquerda.", expressao: "lateral ⟂ bases → 2 ângulos retos", foco: "2 ângulos retos"},
        {titulo: "Dê o nome ao trapézio", explicacao: "O trapézio com dois ângulos retos junto a uma lateral chama-se trapézio retângulo. Não o confunda com o retângulo, que tem quatro ângulos retos e dois pares de lados paralelos. Esse trapézio também não é isósceles: a outra lateral é inclinada e, para ir de uma base à outra, precisa ser mais comprida que a perpendicular.", expressao: "Alternativa A — Retângulo", foco: "Retângulo", final: true, answer: "Retângulo"},
      ],
    },
    "geo-material-53": {
      guiaRevisado: "item10Trapezios",
      passosResolucao: [
        {titulo: "Localize os dois ângulos", explicacao: "Na figura, chame de A e B as pontas da base de baixo, da esquerda para a direita, e de D e C as pontas da base de cima, na mesma ordem. No desenho, o B de “B = 10 cm” indica a medida da base maior, e não um vértice. Os ângulos Â e D̂ ficam junto à mesma lateral, AD. As bases AB e CD são paralelas, e a lateral AD corta as duas.", expressao: "Â e D̂, com AB ∥ CD", foco: "Â e D̂"},
        {titulo: "Forme um ângulo igual a Â", explicacao: "Prolongue a base de cima para a esquerda, além de D. Entre o prolongamento e AD aparece um novo ângulo, do lado de fora do trapézio. Ele e Â são alternos internos: ficam entre as bases e em lados opostos da reta AD. Como as bases são paralelas, os dois têm a mesma medida.", expressao: "novo ângulo = Â", foco: "novo ângulo = Â"},
        {titulo: "Junte os dois ângulos no vértice D", explicacao: "O novo ângulo e D̂ estão lado a lado sobre a reta CD; juntos, formam uma meia-volta. Como o novo ângulo mede o mesmo que Â, podemos trocar um pelo outro. Logo, Â e D̂ também somam uma meia-volta.", expressao: "Â + D̂ = meia-volta", foco: "meia-volta"},
        {titulo: "Escreva a meia-volta em graus", explicacao: "A volta completa mede 360°; então, a meia-volta mede 360° ÷ 2 = 180°. Se Â medir 70°, por exemplo, D̂ medirá 110°. Na outra lateral, o raciocínio é o mesmo. Já 360° é a soma dos quatro ângulos internos do trapézio, e não de apenas dois.", expressao: "Alternativa C — 180°", foco: "180°", final: true, answer: "180°"},
      ],
    },
    // Item 8 — Cálculos — mediana, bissetriz, baricentro, mediatriz e incentro
    "geo-29": {
      guiaRevisado: "item8MedianaPontoMedio",
      passosResolucao: [
        {titulo: "Reconheça as duas partes iguais", explicacao: "A mediana liga um vértice ao ponto médio do lado oposto, isto é, ao ponto que fica exatamente no meio desse lado. Por isso, as duas partes em que o lado fica dividido têm a mesma medida, indicada por x na figura.", expressao: "partes do lado: x e x", foco: "x e x"},
        {titulo: "Relacione as partes com o lado inteiro", explicacao: "Juntas, as duas partes formam o lado de 14 cm: x + x = 14 cm. Como x + x é o mesmo que 2x, o dobro de x vale 14 cm.", expressao: "2x = 14 cm", foco: "14 cm"},
        {titulo: "Reparta o lado ao meio", explicacao: "Se duas partes iguais medem 14 cm juntas, cada uma mede a metade. Divida os dois lados da igualdade por 2.", expressao: "x = 14 cm ÷ 2 = 7 cm", foco: "14 cm"},
        {titulo: "Confira as partes e conclua", explicacao: "As partes são iguais e recompõem o lado: 7 cm + 7 cm = 14 cm. Nas outras alternativas, as medidas também somam 14 cm, mas são diferentes entre si; nesse caso, o ponto não estaria no meio do lado. A mediana divide o lado em 7 cm e 7 cm.", expressao: "Alternativa C — 7 cm e 7 cm", foco: "7 cm e 7 cm", final: true, answer: "7 cm e 7 cm", rotuloFigura: "7 cm"},
      ],
    },
    "geo-calc-21": {
      guiaRevisado: "item8MedianaPontoMedio",
      passosResolucao: [
        {titulo: "Reconheça as duas partes iguais", explicacao: "O ponto médio é o ponto que fica exatamente no meio do lado. Como a mediana chega a esse ponto, ela separa o lado em duas partes de mesma medida, as duas indicadas por x na figura.", expressao: "partes do lado: x e x", foco: "x e x"},
        {titulo: "Relacione as partes com o lado inteiro", explicacao: "As duas partes juntas formam o lado de 12 cm: x + x = 12 cm. Escrevendo x + x como 2x, vemos que o dobro de x é 12 cm.", expressao: "2x = 12 cm", foco: "12 cm"},
        {titulo: "Reparta o lado ao meio", explicacao: "Para encontrar só uma das partes, divida os dois lados da igualdade por 2. Assim, x é a metade de 12 cm.", expressao: "x = 12 cm ÷ 2 = 6 cm", foco: "12 cm"},
        {titulo: "Confira a soma e conclua", explicacao: "Duas partes de 6 cm recompõem o lado: 6 cm + 6 cm = 12 cm. Portanto, x mede 6 cm.", expressao: "Alternativa A — 6 cm", foco: "6 cm", final: true, answer: "6 cm"},
      ],
    },
    "geo-calc-22": {
      guiaRevisado: "item8MedianaPontoMedio",
      passosResolucao: [
        {titulo: "Reconheça as duas partes iguais", explicacao: "A mediana chega ao ponto médio do lado, que está à mesma distância das duas pontas desse lado. Por isso, as duas partes formadas são iguais, e a figura usa a mesma letra, x, para cada uma.", expressao: "partes do lado: x e x", foco: "x e x"},
        {titulo: "Relacione as partes com o lado inteiro", explicacao: "O lado inteiro mede 18 cm e é formado pelas duas partes: x + x = 18 cm. Como x + x = 2x, o dobro de x é 18 cm.", expressao: "2x = 18 cm", foco: "18 cm"},
        {titulo: "Reparta o lado ao meio", explicacao: "Os 18 cm correspondem a duas partes de mesma medida. Divida por 2 os dois lados da igualdade para obter uma delas.", expressao: "x = 18 cm ÷ 2 = 9 cm", foco: "18 cm"},
        {titulo: "Confira a soma e conclua", explicacao: "Somando as duas partes, 9 cm + 9 cm = 18 cm, a medida do lado inteiro. Logo, x mede 9 cm.", expressao: "Alternativa B — 9 cm", foco: "9 cm", final: true, answer: "9 cm"},
      ],
    },
    "geo-calc-23": {
      guiaRevisado: "item8MedianaPontoMedio",
      passosResolucao: [
        {titulo: "Reconheça as duas partes iguais", explicacao: "Ponto médio é o ponto que divide um segmento em duas partes de mesma medida. A mediana encontra o lado justamente nesse ponto; então, cada parte do lado mede x, como mostra a figura.", expressao: "partes do lado: x e x", foco: "x e x"},
        {titulo: "Relacione as partes com o lado inteiro", explicacao: "Uma parte mais a outra completam os 24 cm do lado: x + x = 24 cm. Os dois x juntos formam 2x.", expressao: "2x = 24 cm", foco: "24 cm"},
        {titulo: "Reparta o lado ao meio", explicacao: "Se o dobro de x é 24 cm, então x é a metade de 24 cm. Por isso, divida os dois lados da igualdade por 2.", expressao: "x = 24 cm ÷ 2 = 12 cm", foco: "24 cm"},
        {titulo: "Confira a soma e conclua", explicacao: "As duas partes encontradas dão 12 cm + 12 cm = 24 cm, exatamente o lado dado. Assim, x mede 12 cm.", expressao: "Alternativa C — 12 cm", foco: "12 cm", final: true, answer: "12 cm"},
      ],
    },
    "geo-calc-24": {
      guiaRevisado: "item8MedianaPontoMedio",
      passosResolucao: [
        {titulo: "Reconheça as duas partes iguais", explicacao: "A mediana parte de um vértice e termina no ponto médio, ou seja, bem no meio do lado oposto. À esquerda e à direita desse ponto ficam partes de mesma medida, marcadas com x na figura.", expressao: "partes do lado: x e x", foco: "x e x"},
        {titulo: "Relacione as partes com o lado inteiro", explicacao: "O lado de 30 cm é a soma das duas partes: x + x = 30 cm. Como são duas medidas iguais a x, podemos escrever 2x.", expressao: "2x = 30 cm", foco: "30 cm"},
        {titulo: "Reparta o lado ao meio", explicacao: "As duas partes juntas medem 30 cm, e a pergunta pede só uma. Divida os dois lados da igualdade por 2.", expressao: "x = 30 cm ÷ 2 = 15 cm", foco: "30 cm"},
        {titulo: "Confira a soma e conclua", explicacao: "De fato, 15 cm + 15 cm = 30 cm, o comprimento do lado inteiro. Então, x mede 15 cm.", expressao: "Alternativa D — 15 cm", foco: "15 cm", final: true, answer: "15 cm"},
      ],
    },
    "geo-30": {
      guiaRevisado: "item8BissetrizAngulo",
      passosResolucao: [
        {titulo: "Reconheça os dois ângulos iguais", explicacao: "A bissetriz é a linha que sai do vértice de um ângulo e o divide em dois ângulos de mesma medida. Na figura, cada um desses ângulos está indicado por x.", expressao: "partes do ângulo: x e x", foco: "x e x"},
        {titulo: "Relacione as partes com o ângulo inteiro", explicacao: "Lado a lado, os dois ângulos formam o ângulo de 80°: x + x = 80°. Como x + x é o mesmo que 2x, o dobro de x vale 80°.", expressao: "2x = 80°", foco: "80°"},
        {titulo: "Reparta o ângulo ao meio", explicacao: "Duas partes iguais somam 80°; então, cada uma é a metade desse valor. Divida os dois lados da igualdade por 2.", expressao: "x = 80° ÷ 2 = 40°", foco: "80°"},
        {titulo: "Confira a soma e conclua", explicacao: "Juntando as duas partes, 40° + 40° = 80°, que é o ângulo inteiro. Portanto, cada parte mede 40°.", expressao: "Alternativa B — 40°", foco: "40°", final: true, answer: "40°", rotuloFigura: false},
      ],
    },
    "geo-calc-25": {
      guiaRevisado: "item8BissetrizAngulo",
      passosResolucao: [
        {titulo: "Reconheça os dois ângulos iguais", explicacao: "A bissetriz sai do vértice e divide o ângulo em dois ângulos de mesma medida. Por isso, a figura indica os dois pela mesma letra, x.", expressao: "partes do ângulo: x e x", foco: "x e x"},
        {titulo: "Relacione as partes com o ângulo inteiro", explicacao: "Os dois ângulos menores, juntos, formam o ângulo de 64°: x + x = 64°. Escrevendo x + x como 2x, vemos que o dobro de x é 64°.", expressao: "2x = 64°", foco: "64°"},
        {titulo: "Reparta o ângulo ao meio", explicacao: "Para encontrar apenas uma das partes, divida os dois lados da igualdade por 2. O ângulo x é a metade de 64°.", expressao: "x = 64° ÷ 2 = 32°", foco: "64°"},
        {titulo: "Confira a soma e conclua", explicacao: "As duas partes recompõem o ângulo dado: 32° + 32° = 64°. Portanto, x mede 32°.", expressao: "Alternativa A — 32°", foco: "32°", final: true, answer: "32°", rotuloFigura: false},
      ],
    },
    "geo-calc-26": {
      guiaRevisado: "item8BissetrizAngulo",
      passosResolucao: [
        {titulo: "Reconheça os dois ângulos iguais", explicacao: "Bissetriz é a linha que parte do vértice e separa o ângulo em duas partes iguais. Se dobrássemos o ângulo por essa linha, uma parte cairia exatamente sobre a outra. Cada uma delas mede x.", expressao: "partes do ângulo: x e x", foco: "x e x"},
        {titulo: "Relacione as partes com o ângulo inteiro", explicacao: "O ângulo inteiro, de 78°, é a soma das duas partes: x + x = 78°. Como x + x = 2x, o dobro de x é 78°.", expressao: "2x = 78°", foco: "78°"},
        {titulo: "Reparta o ângulo ao meio", explicacao: "Os 78° pertencem a dois ângulos iguais. Divida por 2 os dois lados da igualdade para obter a medida de um deles.", expressao: "x = 78° ÷ 2 = 39°", foco: "78°"},
        {titulo: "Confira a soma e conclua", explicacao: "Somando as partes, 39° + 39° = 78°, a medida do ângulo inteiro. Logo, x mede 39°.", expressao: "Alternativa B — 39°", foco: "39°", final: true, answer: "39°", rotuloFigura: false},
      ],
    },
    "geo-calc-27": {
      guiaRevisado: "item8BissetrizAngulo",
      passosResolucao: [
        {titulo: "Reconheça os dois ângulos iguais", explicacao: "A linha que sai do vértice na figura é a bissetriz, que divide o ângulo em dois ângulos de mesma medida. É por isso que os dois aparecem com a letra x.", expressao: "partes do ângulo: x e x", foco: "x e x"},
        {titulo: "Relacione as partes com o ângulo inteiro", explicacao: "Uma parte mais a outra completam o ângulo de 96°: x + x = 96°. Os dois x juntos formam 2x.", expressao: "2x = 96°", foco: "96°"},
        {titulo: "Reparta o ângulo ao meio", explicacao: "Se o dobro de x é 96°, então x é a metade de 96°. Divida os dois lados da igualdade por 2.", expressao: "x = 96° ÷ 2 = 48°", foco: "96°"},
        {titulo: "Confira a soma e conclua", explicacao: "Os dois ângulos juntos medem 48° + 48° = 96°, exatamente o ângulo dado. Assim, x mede 48°.", expressao: "Alternativa C — 48°", foco: "48°", final: true, answer: "48°", rotuloFigura: false},
      ],
    },
    "geo-calc-28": {
      guiaRevisado: "item8BissetrizAngulo",
      passosResolucao: [
        {titulo: "Reconheça os dois ângulos iguais", explicacao: "A bissetriz divide um ângulo em duas partes de mesma medida. Isso vale também quando o ângulo é maior que 90°, como neste caso. As duas partes estão indicadas por x na figura.", expressao: "partes do ângulo: x e x", foco: "x e x"},
        {titulo: "Relacione as partes com o ângulo inteiro", explicacao: "As duas partes, lado a lado, formam o ângulo de 110°: x + x = 110°. Como são duas medidas iguais a x, podemos escrever 2x.", expressao: "2x = 110°", foco: "110°"},
        {titulo: "Reparta o ângulo ao meio", explicacao: "Os 110° são a medida das duas partes juntas, e x é apenas uma delas. Divida os dois lados da igualdade por 2.", expressao: "x = 110° ÷ 2 = 55°", foco: "110°"},
        {titulo: "Confira a soma e conclua", explicacao: "De fato, 55° + 55° = 110°, que é o ângulo inteiro. Então, x mede 55°.", expressao: "Alternativa D — 55°", foco: "55°", final: true, answer: "55°", rotuloFigura: false},
      ],
    },
    "geo-37": {
      guiaRevisado: "item8BaricentroRazao",
      passosResolucao: [
        {titulo: "Entenda como o baricentro divide a mediana", explicacao: "O baricentro é o ponto em que as três medianas do triângulo se encontram. Em qualquer triângulo, ele divide cada mediana em dois trechos, e o trecho que sai do vértice é o dobro do trecho que chega ao lado. É como repartir a mediana em partes iguais: 2 ficam junto ao vértice e 1 fica junto ao ponto médio M.", expressao: "mediana = 2 partes + 1 parte", foco: "2 partes"},
        {titulo: "Descubra quanto mede uma parte", explicacao: "O trecho dado, de 10 cm, vai do vértice ao baricentro. Ele contém 2 partes iguais; por isso, dividindo 10 cm por 2, encontramos 1 parte, que é o trecho do baricentro até M.", expressao: "1 parte = 10 cm ÷ 2 = 5 cm", foco: "10 cm"},
        {titulo: "Junte os dois trechos da mediana", explicacao: "A mediana inteira vai do vértice até M. Seu comprimento é a soma do trecho de 10 cm com o trecho de 5 cm.", expressao: "mediana = 10 cm + 5 cm = 15 cm", foco: "10 cm + 5 cm"},
        {titulo: "Confira as três partes e conclua", explicacao: "A mediana deve ter 3 partes de 5 cm, e 3 · 5 cm = 15 cm. O resultado combina com a divisão feita pelo baricentro, então a mediana inteira mede 15 cm.", expressao: "Alternativa B — 15 cm", foco: "15 cm", final: true, answer: "15 cm"},
      ],
    },
    "geo-38": {
      guiaRevisado: "item8BaricentroRazao",
      passosResolucao: [
        {titulo: "Entenda como o baricentro divide a mediana", explicacao: "O baricentro é o ponto em que as três medianas do triângulo se cruzam. Em todo triângulo, o trecho da mediana que vai do vértice ao baricentro é o dobro do trecho que vai do baricentro ao ponto médio do lado. Assim, o primeiro trecho tem 2 partes iguais, e o segundo, indicado por x, tem 1 parte.", expressao: "mediana = 2 partes + 1 parte", foco: "2 partes"},
        {titulo: "Conte as partes da mediana inteira", explicacao: "Somando os dois trechos, são 2 + 1 = 3 partes iguais. Essas 3 partes juntas formam a mediana inteira, de 18 cm.", expressao: "3 partes = 18 cm", foco: "18 cm"},
        {titulo: "Calcule uma das três partes", explicacao: "O trecho pedido é exatamente 1 dessas partes. Como as três são iguais, divida 18 cm por 3.", expressao: "x = 18 cm ÷ 3 = 6 cm", foco: "18 cm"},
        {titulo: "Confira os dois trechos e conclua", explicacao: "O trecho junto ao vértice mede o dobro: 2 · 6 cm = 12 cm. Somando os dois, 12 cm + 6 cm = 18 cm, que é a mediana inteira. Logo, do baricentro ao ponto médio há 6 cm.", expressao: "Alternativa A — 6 cm", foco: "6 cm", final: true, answer: "6 cm"},
      ],
    },
    "geo-material-35": {
      guiaRevisado: "item8BaricentroRazao",
      passosResolucao: [
        {titulo: "Entenda como o baricentro divide a mediana", explicacao: "O baricentro é o ponto de encontro das três medianas do triângulo. Em qualquer triângulo, ele separa a mediana em um trecho maior, junto ao vértice, e um menor, junto ao lado, sendo o maior o dobro do menor. Por isso, o trecho maior tem 2 partes iguais e o menor, indicado por x, tem 1 parte.", expressao: "mediana = 2 partes + 1 parte", foco: "2 partes"},
        {titulo: "Calcule a metade do trecho maior", explicacao: "O trecho do vértice ao baricentro mede 14 cm e contém 2 partes. O trecho x é apenas 1 parte, ou seja, a metade de 14 cm.", expressao: "x = 14 cm ÷ 2 = 7 cm", foco: "14 cm"},
        {titulo: "Confira a relação e conclua", explicacao: "O dobro de 7 cm é 14 cm, como pede a relação entre os trechos. Multiplicar 14 cm por 2 daria 28 cm, mas o trecho junto ao lado não pode ser maior que o trecho junto ao vértice. Portanto, do baricentro ao ponto médio há 7 cm.", expressao: "Alternativa B — 7 cm", foco: "7 cm", final: true, answer: "7 cm"},
      ],
    },
    "geo-material-36": {
      guiaRevisado: "item8BaricentroRazao",
      passosResolucao: [
        {titulo: "Entenda como o baricentro divide a mediana", explicacao: "O baricentro é o ponto em que as três medianas do triângulo se encontram. Em todo triângulo, o trecho da mediana entre o vértice e o baricentro é o dobro do trecho entre o baricentro e o ponto médio do lado. Então, o primeiro tem 2 partes iguais e o segundo tem 1 parte.", expressao: "mediana = 2 partes + 1 parte", foco: "2 partes"},
        {titulo: "Calcule as três partes juntas", explicacao: "O trecho dado, do baricentro ao ponto médio, é 1 parte e mede 6 cm. A mediana inteira tem 2 + 1 = 3 partes iguais a essa; por isso, multiplique 6 cm por 3.", expressao: "mediana = 3 · 6 cm = 18 cm", foco: "6 cm"},
        {titulo: "Confira os dois trechos e conclua", explicacao: "Tirando os 6 cm da mediana, sobram 18 cm − 6 cm = 12 cm para o trecho junto ao vértice, que é mesmo o dobro de 6 cm. Assim, o comprimento total da mediana é 18 cm.", expressao: "Alternativa C — 18 cm", foco: "18 cm", final: true, answer: "18 cm"},
      ],
    },
    "geo-material-37": {
      guiaRevisado: "item8BaricentroRazao",
      passosResolucao: [
        {titulo: "Entenda como o baricentro divide a mediana", explicacao: "O baricentro é o ponto em que as três medianas do triângulo se cruzam. Em qualquer triângulo, o trecho da mediana que sai do vértice é o dobro do trecho que chega ao ponto médio do lado. Assim, o trecho x, junto ao vértice, tem 2 partes iguais, e o outro tem 1 parte.", expressao: "mediana = 2 partes + 1 parte", foco: "1 parte"},
        {titulo: "Conte as partes da mediana inteira", explicacao: "Os dois trechos reúnem 2 + 1 = 3 partes iguais, que formam a mediana inteira, de 24 cm.", expressao: "3 partes = 24 cm", foco: "24 cm"},
        {titulo: "Descubra quanto mede uma parte", explicacao: "Como as 3 partes são iguais, divida 24 cm por 3. O resultado é o trecho do baricentro ao ponto médio; ainda não é o trecho pedido.", expressao: "1 parte = 24 cm ÷ 3 = 8 cm", foco: "24 cm"},
        {titulo: "Calcule o trecho junto ao vértice", explicacao: "O trecho pedido vai do vértice ao baricentro e tem 2 partes. Então, multiplique a medida de uma parte por 2.", expressao: "x = 2 · 8 cm = 16 cm", foco: "8 cm"},
        {titulo: "Confira a soma dos trechos e conclua", explicacao: "Os dois trechos juntos medem 16 cm + 8 cm = 24 cm, que é a mediana inteira. Portanto, do vértice ao baricentro há 16 cm.", expressao: "Alternativa C — 16 cm", foco: "16 cm", final: true, answer: "16 cm"},
      ],
    },
    "geo-calc-29": {
      guiaRevisado: "item8BaricentroRazao",
      passosResolucao: [
        {titulo: "Entenda como o baricentro divide a mediana", explicacao: "As três medianas de um triângulo se encontram em um ponto chamado baricentro. Esse ponto divide cada mediana em dois trechos: o que sai do vértice é sempre o dobro do que chega ao ponto médio do lado. Por isso, a figura mostra 2 partes iguais no trecho de cima; o trecho de baixo, x, tem 1 parte.", expressao: "mediana = 2 partes + 1 parte", foco: "2 partes"},
        {titulo: "Conte as partes da mediana inteira", explicacao: "Do vértice ao ponto médio há 2 + 1 = 3 partes iguais. Elas correspondem aos 18 cm da mediana inteira.", expressao: "3 partes = 18 cm", foco: "18 cm"},
        {titulo: "Calcule uma das três partes", explicacao: "O trecho do baricentro ao ponto médio tem 1 parte. Para encontrar sua medida, reparta os 18 cm em 3 partes iguais.", expressao: "x = 18 cm ÷ 3 = 6 cm", foco: "18 cm"},
        {titulo: "Confira os dois trechos e conclua", explicacao: "Se x mede 6 cm, o trecho de cima mede 2 · 6 cm = 12 cm, e os dois juntos dão 12 cm + 6 cm = 18 cm. O valor está de acordo com a mediana dada; o trecho pedido mede 6 cm.", expressao: "Alternativa A — 6 cm", foco: "6 cm", final: true, answer: "6 cm"},
      ],
    },
    "geo-calc-30": {
      guiaRevisado: "item8BaricentroRazao",
      passosResolucao: [
        {titulo: "Entenda como o baricentro divide a mediana", explicacao: "O ponto marcado sobre a mediana é o baricentro, onde as três medianas do triângulo se encontram. Em todo triângulo, o trecho do vértice ao baricentro é o dobro do trecho do baricentro ao ponto médio do lado. Então, se o trecho de baixo é 1 parte, o trecho de cima, x, tem 2 partes iguais a ela.", expressao: "mediana = 2 partes + 1 parte", foco: "1 parte"},
        {titulo: "Conte as partes da mediana inteira", explicacao: "A mediana é formada por 2 + 1 = 3 partes iguais, que juntas medem 24 cm.", expressao: "3 partes = 24 cm", foco: "24 cm"},
        {titulo: "Descubra quanto mede uma parte", explicacao: "Reparta os 24 cm em 3 partes iguais. O valor obtido é o trecho de baixo, do baricentro ao ponto médio, e servirá para calcular o de cima.", expressao: "1 parte = 24 cm ÷ 3 = 8 cm", foco: "24 cm"},
        {titulo: "Calcule o trecho junto ao vértice", explicacao: "O trecho x, do vértice ao baricentro, tem 2 partes de 8 cm. Por isso, calcule o dobro de 8 cm.", expressao: "x = 2 · 8 cm = 16 cm", foco: "8 cm"},
        {titulo: "Confira a soma dos trechos e conclua", explicacao: "Somando o trecho de cima com o de baixo, 16 cm + 8 cm = 24 cm, a medida da mediana inteira. Logo, o trecho do vértice ao baricentro mede 16 cm.", expressao: "Alternativa B — 16 cm", foco: "16 cm", final: true, answer: "16 cm"},
      ],
    },
    "geo-calc-31": {
      guiaRevisado: "item8BaricentroRazao",
      passosResolucao: [
        {titulo: "Entenda como o baricentro divide a mediana", explicacao: "O baricentro é o ponto comum às três medianas do triângulo. Ele não fica no meio da mediana: em qualquer triângulo, o trecho até o vértice é o dobro do trecho até o ponto médio do lado. Assim, o trecho junto ao vértice tem 2 partes iguais e o trecho x tem 1 parte.", expressao: "mediana = 2 partes + 1 parte", foco: "2 partes"},
        {titulo: "Conte as partes da mediana inteira", explicacao: "Juntando os trechos, temos 2 + 1 = 3 partes iguais. A mediana inteira, de 30 cm, é o total dessas 3 partes.", expressao: "3 partes = 30 cm", foco: "30 cm"},
        {titulo: "Calcule uma das três partes", explicacao: "O trecho x corresponde a 1 das 3 partes. Portanto, divida os 30 cm por 3, e não por 2.", expressao: "x = 30 cm ÷ 3 = 10 cm", foco: "30 cm"},
        {titulo: "Confira os dois trechos e conclua", explicacao: "O trecho junto ao vértice mede 2 · 10 cm = 20 cm. Com os 10 cm do outro trecho, a soma é 20 cm + 10 cm = 30 cm, como no enunciado. Então, do baricentro ao ponto médio há 10 cm.", expressao: "Alternativa C — 10 cm", foco: "10 cm", final: true, answer: "10 cm"},
      ],
    },
    "geo-calc-32": {
      guiaRevisado: "item8BaricentroRazao",
      passosResolucao: [
        {titulo: "Entenda como o baricentro divide a mediana", explicacao: "O baricentro é o ponto em que as três medianas do triângulo se encontram. Em qualquer triângulo, ele divide a mediana em um trecho maior, junto ao vértice, e um menor, até o ponto médio do lado. O maior é o dobro do menor; por isso, o trecho x tem 2 partes iguais, e o outro tem 1 parte.", expressao: "mediana = 2 partes + 1 parte", foco: "mediana"},
        {titulo: "Conte as partes da mediana inteira", explicacao: "Ao todo, a mediana tem 2 + 1 = 3 partes iguais, e seu comprimento é 21 cm.", expressao: "3 partes = 21 cm", foco: "21 cm"},
        {titulo: "Descubra quanto mede uma parte", explicacao: "Divida 21 cm por 3 para encontrar cada parte. Esse é o comprimento do trecho menor, do baricentro ao ponto médio.", expressao: "1 parte = 21 cm ÷ 3 = 7 cm", foco: "21 cm"},
        {titulo: "Calcule o trecho junto ao vértice", explicacao: "O trecho x é o maior e tem 2 partes de 7 cm. Multiplique 7 cm por 2.", expressao: "x = 2 · 7 cm = 14 cm", foco: "7 cm"},
        {titulo: "Confira a soma dos trechos e conclua", explicacao: "O trecho maior e o menor somam 14 cm + 7 cm = 21 cm, o comprimento da mediana inteira. Assim, do vértice ao baricentro há 14 cm.", expressao: "Alternativa D — 14 cm", foco: "14 cm", final: true, answer: "14 cm"},
      ],
    },
    "geo-calc-33": {
      guiaRevisado: "item8BaricentroRazao",
      passosResolucao: [
        {titulo: "Entenda como o baricentro divide a mediana", explicacao: "O baricentro é o ponto de encontro das três medianas do triângulo. Em todo triângulo, o trecho da mediana que sai do vértice é o dobro do trecho que vai do baricentro ao ponto médio do lado. Então, o primeiro tem 2 partes iguais e o segundo tem 1 parte.", expressao: "mediana = 2 partes + 1 parte", foco: "2 partes"},
        {titulo: "Calcule as três partes juntas", explicacao: "O trecho de 8 cm é 1 parte. Como a mediana inteira tem 2 + 1 = 3 partes iguais, seu comprimento é o triplo de 8 cm.", expressao: "mediana = 3 · 8 cm = 24 cm", foco: "8 cm"},
        {titulo: "Confira os dois trechos e conclua", explicacao: "O trecho junto ao vértice mede 2 · 8 cm = 16 cm. Esse ainda não é o total: somando o outro trecho, 16 cm + 8 cm = 24 cm. Portanto, a mediana inteira mede 24 cm.", expressao: "Alternativa A — 24 cm", foco: "24 cm", final: true, answer: "24 cm"},
      ],
    },
    "geo-calc-34": {
      guiaRevisado: "item8BaricentroRazao",
      passosResolucao: [
        {titulo: "Entenda como o baricentro divide a mediana", explicacao: "As três medianas de um triângulo se cruzam em um ponto chamado baricentro. Em cada mediana, o trecho do vértice até esse ponto é o dobro do trecho desse ponto até o meio do lado. Assim, o trecho de cima da figura tem 2 partes iguais e o de baixo tem 1 parte.", expressao: "mediana = 2 partes + 1 parte", foco: "2 partes"},
        {titulo: "Calcule as três partes juntas", explicacao: "O trecho de baixo mostra que 1 parte mede 10 cm. A mediana inteira reúne 2 + 1 = 3 partes iguais; então, multiplique 10 cm por 3.", expressao: "mediana = 3 · 10 cm = 30 cm", foco: "10 cm"},
        {titulo: "Confira os dois trechos e conclua", explicacao: "Com 2 partes de 10 cm, o trecho de cima mede 20 cm. Juntando o de baixo, 20 cm + 10 cm = 30 cm. Logo, a mediana inteira mede 30 cm.", expressao: "Alternativa B — 30 cm", foco: "30 cm", final: true, answer: "30 cm"},
      ],
    },
    "geo-calc-35": {
      guiaRevisado: "item8BaricentroRazao",
      passosResolucao: [
        {titulo: "Entenda como o baricentro divide a mediana", explicacao: "O baricentro é o ponto por onde passam as três medianas do triângulo. Em qualquer triângulo, ele separa a mediana em um trecho maior, junto ao vértice, e um menor, junto ao ponto médio do lado. O maior é o dobro do menor; por isso, são 2 partes iguais em um e 1 parte no outro.", expressao: "mediana = 2 partes + 1 parte", foco: "2 partes"},
        {titulo: "Calcule as três partes juntas", explicacao: "O trecho dado é o menor: ele tem 1 parte e mede 14 cm. A mediana inteira tem 2 + 1 = 3 partes iguais a essa, ou seja, três vezes 14 cm.", expressao: "mediana = 3 · 14 cm = 42 cm", foco: "14 cm"},
        {titulo: "Confira os dois trechos e conclua", explicacao: "Retirando o trecho menor, sobram 42 cm − 14 cm = 28 cm para o maior, e 28 cm é o dobro de 14 cm. A relação entre os trechos está correta, então a mediana inteira mede 42 cm.", expressao: "Alternativa C — 42 cm", foco: "42 cm", final: true, answer: "42 cm"},
      ],
    },
    "geo-calc-36": {
      guiaRevisado: "item8BaricentroRazao",
      passosResolucao: [
        {titulo: "Entenda como o baricentro divide a mediana", explicacao: "O baricentro é o ponto em que se encontram as três medianas do triângulo. Em todo triângulo, a distância dele ao vértice é o dobro da distância dele ao ponto médio do lado, medida sobre a mesma mediana. Portanto, há 2 partes iguais junto ao vértice e 1 parte junto ao lado.", expressao: "mediana = 2 partes + 1 parte", foco: "2 partes"},
        {titulo: "Calcule as três partes juntas", explicacao: "Do baricentro ao ponto médio há 1 parte, que mede 16 cm. Para ter a mediana inteira, são necessárias 2 + 1 = 3 partes como essa. Multiplique 16 cm por 3.", expressao: "mediana = 3 · 16 cm = 48 cm", foco: "16 cm"},
        {titulo: "Confira os dois trechos e conclua", explicacao: "Junto ao vértice ficam 48 cm − 16 cm = 32 cm, e 32 cm é mesmo o dobro de 16 cm. Assim, a mediana inteira mede 48 cm.", expressao: "Alternativa D — 48 cm", foco: "48 cm", final: true, answer: "48 cm"},
      ],
    },
    "geo-material-38": {
      guiaRevisado: "item8IncentroDistancias",
      passosResolucao: [
        {titulo: "Iguale as duas distâncias", explicacao: "O incentro é o encontro das três bissetrizes, as linhas que dividem cada ângulo do triângulo ao meio. Dobrando o ângulo pela bissetriz, um lado cai sobre o outro; por isso, cada ponto dela fica à mesma distância dos dois lados. Como I está nas três bissetrizes, suas distâncias aos três lados são iguais. Então, x + 2 e 9 representam a mesma medida, em centímetros.", expressao: "x + 2 = 9", foco: "x + 2 = 9"},
        {titulo: "Deixe x sozinho na igualdade", explicacao: "À esquerda, 2 está somado a x. Subtraia 2 dos dois lados da igualdade: ela continua verdadeira, e sobra apenas x.", expressao: "x = 9 − 2 = 7", foco: "9 − 2"},
        {titulo: "Confira as distâncias e conclua", explicacao: "Trocando x por 7, a primeira distância fica 7 + 2 = 9 cm, igual à outra distância dada. Logo, x vale 7.", expressao: "Alternativa C — 7", foco: "7", final: true, answer: "7"},
      ],
    },
    "geo-material-39": {
      guiaRevisado: "item8MediatrizEquidistancia",
      passosResolucao: [
        {titulo: "Iguale as distâncias até A e até B", explicacao: "O circuncentro O é o centro da circunferência que passa pelos três vértices do triângulo. Os segmentos OA e OB ligam o centro a pontos dessa circunferência, ou seja, são raios e têm a mesma medida. Então, 3x − 1 e 14 representam o mesmo comprimento, em centímetros.", expressao: "3x − 1 = 14", foco: "3x − 1 = 14"},
        {titulo: "Desfaça a subtração de 1", explicacao: "Some 1 aos dois lados da igualdade. À esquerda, a subtração de 1 é desfeita e sobra 3x; à direita, 14 + 1 = 15.", expressao: "3x = 14 + 1 = 15", foco: "14 + 1"},
        {titulo: "Encontre o valor de x", explicacao: "O triplo de x é 15. Para encontrar x, divida os dois lados da igualdade por 3.", expressao: "x = 15 ÷ 3 = 5", foco: "15"},
        {titulo: "Confira a medida de OA e conclua", explicacao: "Com x = 5, OA mede 3 · 5 − 1 = 14 cm, a mesma medida de OB. Portanto, x vale 5.", expressao: "Alternativa B — 5", foco: "5", final: true, answer: "5"},
      ],
    },
    "geo-calc-37": {
      guiaRevisado: "item8MediatrizEquidistancia",
      passosResolucao: [
        {titulo: "Iguale as distâncias PA e PB", explicacao: "A mediatriz de AB, tracejada na figura, é a reta que passa pelo meio de AB e forma ângulo reto com ele. Dobrando a figura por essa reta, A cai sobre B e P não sai do lugar; por isso, PA = PB. Na figura, essas distâncias são 2x + 3 e x + 10.", expressao: "2x + 3 = x + 10", foco: "2x + 3 = x + 10"},
        {titulo: "Deixe x em um só lado da igualdade", explicacao: "Subtraia x dos dois lados da igualdade. À esquerda, 2x − x = x; à direita, o x desaparece e resta 10.", expressao: "x + 3 = 10", foco: "x + 3 = 10"},
        {titulo: "Encontre o valor de x", explicacao: "Agora, 3 está somado a x. Subtraia 3 dos dois lados da igualdade para x ficar sozinho.", expressao: "x = 10 − 3 = 7", foco: "10 − 3"},
        {titulo: "Confira as duas distâncias e conclua", explicacao: "Com x = 7, PA = 2 · 7 + 3 = 17 e PB = 7 + 10 = 17. As distâncias ficaram iguais, como deve acontecer com um ponto da mediatriz. Portanto, x vale 7.", expressao: "Alternativa A — 7", foco: "7", final: true, answer: "7"},
      ],
    },
    "geo-calc-38": {
      guiaRevisado: "item8MediatrizEquidistancia",
      passosResolucao: [
        {titulo: "Iguale as distâncias PA e PB", explicacao: "O ponto P está na mediatriz, a reta tracejada que corta AB ao meio e forma ângulo reto com ele. Ao dobrar a figura por essa reta, o segmento PA cai sobre PB, porque A coincide com B e P fica parado. Logo, as medidas 3x − 2 e x + 12 são iguais.", expressao: "3x − 2 = x + 12", foco: "3x − 2 = x + 12"},
        {titulo: "Deixe x em um só lado da igualdade", explicacao: "Subtraia x dos dois lados da igualdade. À esquerda, 3x − x = 2x; à direita, sobra apenas 12.", expressao: "2x − 2 = 12", foco: "2x − 2 = 12"},
        {titulo: "Desfaça a subtração de 2", explicacao: "Some 2 aos dois lados da igualdade. Assim, 2x fica sozinho à esquerda, e à direita temos 12 + 2 = 14.", expressao: "2x = 12 + 2 = 14", foco: "12 + 2"},
        {titulo: "Encontre o valor de x", explicacao: "O número 14 é o dobro de x, e não o próprio x. Divida os dois lados da igualdade por 2.", expressao: "x = 14 ÷ 2 = 7", foco: "14"},
        {titulo: "Confira as duas distâncias e conclua", explicacao: "Trocando x por 7, PA = 3 · 7 − 2 = 19 e PB = 7 + 12 = 19. Como PA e PB são iguais, o valor está correto: x vale 7.", expressao: "Alternativa B — 7", foco: "7", final: true, answer: "7"},
      ],
    },
    "geo-calc-39": {
      guiaRevisado: "item8MediatrizEquidistancia",
      passosResolucao: [
        {titulo: "Iguale as distâncias PA e PB", explicacao: "A mediatriz é a reta tracejada: ela passa pelo meio de AB e forma ângulo reto com esse segmento. Ela funciona como uma linha de dobra que leva A até B sem mover P; por isso, PA e PB têm a mesma medida. Iguale, então, as expressões 4x − 5 e 2x + 9.", expressao: "4x − 5 = 2x + 9", foco: "4x − 5 = 2x + 9"},
        {titulo: "Deixe x em um só lado da igualdade", explicacao: "Há 2x do lado direito. Subtraia 2x dos dois lados da igualdade: à esquerda, 4x − 2x = 2x; à direita, resta 9.", expressao: "2x − 5 = 9", foco: "2x − 5 = 9"},
        {titulo: "Desfaça a subtração de 5", explicacao: "Some 5 aos dois lados da igualdade. Com isso, 2x fica sozinho e passa a ser igual a 9 + 5 = 14.", expressao: "2x = 9 + 5 = 14", foco: "9 + 5"},
        {titulo: "Encontre o valor de x", explicacao: "Se o dobro de x é 14, então x é a metade de 14. Divida os dois lados da igualdade por 2.", expressao: "x = 14 ÷ 2 = 7", foco: "14"},
        {titulo: "Confira as duas distâncias e conclua", explicacao: "Para x = 7, PA = 4 · 7 − 5 = 23 e PB = 2 · 7 + 9 = 23. As duas distâncias coincidem, então x vale 7.", expressao: "Alternativa C — 7", foco: "7", final: true, answer: "7"},
      ],
    },
    "geo-calc-40": {
      guiaRevisado: "item8MediatrizEquidistancia",
      passosResolucao: [
        {titulo: "Iguale as distâncias PA e PB", explicacao: "A reta tracejada é a mediatriz de AB: ela corta AB ao meio, formando ângulo reto. Se a figura for dobrada por ela, A encontra B, P continua no mesmo lugar e PA se sobrepõe a PB. Portanto, 5x − 8 e 3x + 10 são medidas iguais.", expressao: "5x − 8 = 3x + 10", foco: "5x − 8 = 3x + 10"},
        {titulo: "Deixe x em um só lado da igualdade", explicacao: "Subtraia 3x dos dois lados da igualdade. À esquerda, 5x − 3x = 2x; à direita, fica somente 10.", expressao: "2x − 8 = 10", foco: "2x − 8 = 10"},
        {titulo: "Desfaça a subtração de 8", explicacao: "Some 8 aos dois lados da igualdade. À esquerda sobra 2x, e à direita temos 10 + 8 = 18.", expressao: "2x = 10 + 8 = 18", foco: "10 + 8"},
        {titulo: "Encontre o valor de x", explicacao: "Cuidado: 18 é o valor de 2x. Para chegar a x, divida os dois lados da igualdade por 2.", expressao: "x = 18 ÷ 2 = 9", foco: "18"},
        {titulo: "Confira as duas distâncias e conclua", explicacao: "Usando x = 9, PA = 5 · 9 − 8 = 37 e PB = 3 · 9 + 10 = 37. As medidas são iguais, como deve ocorrer na mediatriz. Logo, x vale 9.", expressao: "Alternativa D — 9", foco: "9", final: true, answer: "9"},
      ],
    },
    // Item 4 — Cálculos — soma interna, isósceles, perímetro, desigualdade, lado e ângulo, externos e equilátero
    "geo-9": {
      guiaRevisado: "item4SomaInternos",
      passosResolucao: [
        {titulo: "Monte a soma dos três ângulos", explicacao: "Se os três ângulos internos de um triângulo forem encaixados lado a lado, eles formam uma meia-volta. Por isso, em qualquer triângulo, a soma deles é 180°. Aqui, dois medem 50° e 60°, e o terceiro é o x da figura.", expressao: "50° + 60° + x = 180°", foco: "50° + 60°"},
        {titulo: "Junte os dois ângulos conhecidos", explicacao: "Como 50° + 60° = 110°, os dois ângulos dados já ocupam 110° do total. O ângulo x ocupa o restante.", expressao: "110° + x = 180°", foco: "110°"},
        {titulo: "Calcule quanto falta para 180°", explicacao: "Para deixar x sozinho, subtraia 110° dos dois lados da igualdade. Do lado direito aparece o que falta para completar 180°.", expressao: "x = 180° − 110° = 70°", foco: "180° − 110°"},
        {titulo: "Confira a soma e conclua", explicacao: "Somando os três ângulos, 50° + 60° + 70° = 180°, que é o total esperado. Portanto, o terceiro ângulo do triângulo mede 70°.", expressao: "Alternativa B — 70°", foco: "70°", final: true, answer: "70°"},
      ],
    },
    "geo-calc-1": {
      guiaRevisado: "item4SomaInternos",
      passosResolucao: [
        {titulo: "Monte a soma dos três ângulos", explicacao: "A figura mostra os três ângulos internos do triângulo: 35°, 65° e x. Encaixados lado a lado, os ângulos internos de qualquer triângulo formam uma meia-volta; por isso, somam 180°.", expressao: "35° + 65° + x = 180°", foco: "35° + 65°"},
        {titulo: "Junte os dois ângulos conhecidos", explicacao: "Como 35° + 65° = 100°, os ângulos conhecidos ocupam 100° do total. Cuidado: 100° é a parte já preenchida, e não a medida de x.", expressao: "100° + x = 180°", foco: "100°"},
        {titulo: "Calcule quanto falta para 180°", explicacao: "Subtraia 100° dos dois lados da igualdade. Assim, x fica sozinho e é igual ao que falta para completar 180°.", expressao: "x = 180° − 100° = 80°", foco: "180° − 100°"},
        {titulo: "Confira a soma e conclua", explicacao: "Com x = 80°, a soma fica 35° + 65° + 80° = 180°. O total está correto, então o ângulo indicado mede 80°.", expressao: "Alternativa A — 80°", foco: "80°", final: true, answer: "80°"},
      ],
    },
    "geo-calc-2": {
      guiaRevisado: "item4SomaInternos",
      passosResolucao: [
        {titulo: "Monte a soma dos três ângulos", explicacao: "Os ângulos internos do triângulo medem 42°, 73° e x. Em todo triângulo, os três ângulos internos encaixados lado a lado formam uma meia-volta, ou seja, somam 180°.", expressao: "42° + 73° + x = 180°", foco: "42° + 73°"},
        {titulo: "Junte os dois ângulos conhecidos", explicacao: "Como 42° + 73° = 115°, os dois ângulos conhecidos usam 115° do total. Cuidado: 115° é a soma deles, e não a medida de x.", expressao: "115° + x = 180°", foco: "115°"},
        {titulo: "Calcule quanto falta para 180°", explicacao: "Para descobrir x, subtraia 115° dos dois lados da igualdade. O que sobra dos 180° é o ângulo que falta.", expressao: "x = 180° − 115° = 65°", foco: "180° − 115°"},
        {titulo: "Confira a soma e conclua", explicacao: "Trocando x por 65°, temos 42° + 73° + 65° = 180°, como deve acontecer em um triângulo. Logo, x mede 65°.", expressao: "Alternativa B — 65°", foco: "65°", final: true, answer: "65°"},
      ],
    },
    "geo-calc-3": {
      guiaRevisado: "item4SomaInternos",
      passosResolucao: [
        {titulo: "Monte a soma dos três ângulos", explicacao: "O triângulo tem ângulos internos de 28°, 92° e x. Os três ângulos internos de um triângulo, encaixados lado a lado, formam uma meia-volta. Então, a soma deles é 180°.", expressao: "28° + 92° + x = 180°", foco: "28° + 92°"},
        {titulo: "Junte os dois ângulos conhecidos", explicacao: "Como 28° + 92° = 120°, esses dois ângulos ocupam 120° do total. Cuidado: 120° é a soma deles; a medida de x é o que ainda falta.", expressao: "120° + x = 180°", foco: "120°"},
        {titulo: "Calcule quanto falta para 180°", explicacao: "Subtraia 120° dos dois lados da igualdade para que reste apenas x do lado esquerdo.", expressao: "x = 180° − 120° = 60°", foco: "180° − 120°"},
        {titulo: "Confira a soma e conclua", explicacao: "Juntando os três ângulos, 28° + 92° + 60° = 180°. O total está correto, portanto o ângulo indicado por x mede 60°.", expressao: "Alternativa C — 60°", foco: "60°", final: true, answer: "60°"},
      ],
    },
    "geo-calc-4": {
      guiaRevisado: "item4SomaInternos",
      passosResolucao: [
        {titulo: "Monte a soma dos três ângulos", explicacao: "Na figura, os ângulos internos são 55°, 45° e x. Como os três ângulos internos de qualquer triângulo formam uma meia-volta quando são encaixados lado a lado, a soma deles é 180°.", expressao: "55° + 45° + x = 180°", foco: "55° + 45°"},
        {titulo: "Junte os dois ângulos conhecidos", explicacao: "Como 55° + 45° = 100°, os ângulos conhecidos preenchem 100° do total. Cuidado: 100° é a soma dos dois, e não a medida de x.", expressao: "100° + x = 180°", foco: "100°"},
        {titulo: "Calcule quanto falta para 180°", explicacao: "Subtraia 100° dos dois lados da igualdade. O resultado é a parte dos 180° que pertence ao ângulo x.", expressao: "x = 180° − 100° = 80°", foco: "180° − 100°"},
        {titulo: "Confira a soma e conclua", explicacao: "De fato, 55° + 45° + 80° = 180°. Os três ângulos completam o total do triângulo, então x mede 80°.", expressao: "Alternativa D — 80°", foco: "80°", final: true, answer: "80°"},
      ],
    },
    "geo-calc-5": {
      guiaRevisado: "item4SomaInternos",
      passosResolucao: [
        {titulo: "Monte a soma dos três ângulos", explicacao: "Os três ângulos internos do triângulo são 64°, 71° e x. Em qualquer triângulo, eles formam uma meia-volta quando são encaixados lado a lado; portanto, somam 180°.", expressao: "64° + 71° + x = 180°", foco: "64° + 71°"},
        {titulo: "Junte os dois ângulos conhecidos", explicacao: "Como 64° + 71° = 135°, os dois ângulos conhecidos ocupam 135° do total. Cuidado: 135° é a soma deles, e não o ângulo x.", expressao: "135° + x = 180°", foco: "135°"},
        {titulo: "Calcule quanto falta para 180°", explicacao: "Subtraia 135° dos dois lados da igualdade. Com isso, x fica sozinho e mostra quanto falta para chegar a 180°.", expressao: "x = 180° − 135° = 45°", foco: "180° − 135°"},
        {titulo: "Confira a soma e conclua", explicacao: "Colocando 45° no lugar de x, a soma é 64° + 71° + 45° = 180°. Por isso, o ângulo indicado mede 45°.", expressao: "Alternativa A — 45°", foco: "45°", final: true, answer: "45°"},
      ],
    },
    "geo-calc-6": {
      guiaRevisado: "item4SomaInternos",
      passosResolucao: [
        {titulo: "Monte a soma dos três ângulos", explicacao: "O triângulo tem ângulos internos de 30°, 105° e x. Mesmo quando um dos ângulos é maior que 90°, os três encaixados lado a lado formam uma meia-volta e somam 180°.", expressao: "30° + 105° + x = 180°", foco: "30° + 105°"},
        {titulo: "Junte os dois ângulos conhecidos", explicacao: "Como 30° + 105° = 135°, os dois ângulos conhecidos preenchem 135° do total. Cuidado: 135° é a soma deles, e não a medida de x.", expressao: "135° + x = 180°", foco: "135°"},
        {titulo: "Calcule quanto falta para 180°", explicacao: "Subtraia 135° dos dois lados da igualdade. A diferença é a medida do ângulo que completa a soma.", expressao: "x = 180° − 135° = 45°", foco: "180° − 135°"},
        {titulo: "Confira a soma e conclua", explicacao: "Os três ângulos somam 30° + 105° + 45° = 180°, exatamente o total esperado. Assim, o ângulo indicado por x mede 45°.", expressao: "Alternativa B — 45°", foco: "45°", final: true, answer: "45°"},
      ],
    },
    "geo-calc-9": {
      guiaRevisado: "item4SomaInternos",
      passosResolucao: [
        {titulo: "Monte a soma dos três ângulos", explicacao: "A letra x indica um ângulo interno do triângulo; os outros dois medem 47° e 68°. Encaixados lado a lado, os três ângulos internos de qualquer triângulo formam uma meia-volta, isto é, somam 180°.", expressao: "47° + 68° + x = 180°", foco: "47° + 68°"},
        {titulo: "Junte os dois ângulos conhecidos", explicacao: "Como 47° + 68° = 115°, sabemos que 115° do total já estão ocupados. Cuidado: 115° é a soma dos dois ângulos dados, e não o valor de x.", expressao: "115° + x = 180°", foco: "115°"},
        {titulo: "Calcule quanto falta para 180°", explicacao: "Subtraia 115° dos dois lados da igualdade. Dessa forma, x fica sozinho e é igual à parte que falta.", expressao: "x = 180° − 115° = 65°", foco: "180° − 115°"},
        {titulo: "Confira a soma e conclua", explicacao: "Como 47° + 68° + 65° = 180°, o valor encontrado completa a soma dos ângulos do triângulo. Então, x vale 65°.", expressao: "Alternativa A — 65°", foco: "65°", final: true, answer: "65°"},
      ],
    },
    "geo-calc-10": {
      guiaRevisado: "item4SomaInternos",
      passosResolucao: [
        {titulo: "Monte a soma dos três ângulos", explicacao: "Os ângulos internos deste triângulo são 75°, 35° e x. Os três ângulos internos de um triângulo sempre formam uma meia-volta quando são encaixados lado a lado. Por isso, a soma é 180°.", expressao: "75° + 35° + x = 180°", foco: "75° + 35°"},
        {titulo: "Junte os dois ângulos conhecidos", explicacao: "Como 75° + 35° = 110°, os ângulos conhecidos usam 110° do total. Cuidado: 110° é a soma deles, e x é apenas o que resta.", expressao: "110° + x = 180°", foco: "110°"},
        {titulo: "Calcule quanto falta para 180°", explicacao: "Subtraia 110° dos dois lados da igualdade para descobrir quanto sobra para o ângulo x.", expressao: "x = 180° − 110° = 70°", foco: "180° − 110°"},
        {titulo: "Confira a soma e conclua", explicacao: "Os três ângulos juntos dão 75° + 35° + 70° = 180°, como em todo triângulo. Portanto, x vale 70°.", expressao: "Alternativa B — 70°", foco: "70°", final: true, answer: "70°"},
      ],
    },
    "geo-17": {
      guiaRevisado: "item4AngulosProporcionais",
      passosResolucao: [
        {titulo: "Some as três expressões", explicacao: "Os ângulos internos de qualquer triângulo somam 180°. Como aqui eles medem x, 2x e 3x, a soma dessas três expressões deve dar 180°.", expressao: "x + 2x + 3x = 180°", foco: "x + 2x + 3x"},
        {titulo: "Conte quantos x há na soma", explicacao: "Pense em x como uma parte: o primeiro ângulo tem 1 parte, o segundo tem 2 e o terceiro tem 3. Ao todo, são 1 + 2 + 3 = 6 partes iguais.", expressao: "6x = 180°", foco: "6x"},
        {titulo: "Descubra quanto vale x", explicacao: "Se 6 partes iguais somam 180°, divida os dois lados da igualdade por 6 para saber o valor de uma parte. Esse é o menor ângulo, e não o que a questão pede.", expressao: "x = 180° ÷ 6 = 30°", foco: "180° ÷ 6"},
        {titulo: "Calcule o maior ângulo", explicacao: "O maior ângulo é o que tem mais partes: 3x. Multiplique por 3 o valor de cada parte.", expressao: "3x = 3 × 30° = 90°", foco: "3 × 30°"},
        {titulo: "Confira os três ângulos e conclua", explicacao: "Os ângulos medem x = 30°, 2x = 60° e 3x = 90°. A soma é 30° + 60° + 90° = 180°, e o maior deles mede 90°.", expressao: "Alternativa C — 90°", foco: "90°", final: true, answer: "90°", rotuloFigura: "30°"},
      ],
    },
    "geo-calc-17": {
      guiaRevisado: "item4AngulosProporcionais",
      passosResolucao: [
        {titulo: "Some as três expressões", explicacao: "Os três ângulos internos de um triângulo somam sempre 180°. Neste triângulo, eles são 1x, 2x e 3x; então, a soma das três expressões é igual a 180°.", expressao: "1x + 2x + 3x = 180°", foco: "1x + 2x + 3x"},
        {titulo: "Conte quantos x há na soma", explicacao: "O número antes de x diz quantas vezes ele aparece em cada ângulo. Como 1 + 2 + 3 = 6, a soma tem 6 vezes o valor de x.", expressao: "6x = 180°", foco: "6x"},
        {titulo: "Descubra quanto vale x", explicacao: "Divida os dois lados da igualdade por 6 para encontrar o valor de um só x. Ele corresponde ao ângulo 1x, o menor; a pergunta é sobre o maior.", expressao: "x = 180° ÷ 6 = 30°", foco: "180° ÷ 6"},
        {titulo: "Calcule o maior ângulo", explicacao: "Como x é positivo, o maior ângulo é aquele em que x aparece mais vezes: 3x. Troque x por 30° e multiplique.", expressao: "3x = 3 × 30° = 90°", foco: "3 × 30°"},
        {titulo: "Confira os três ângulos e conclua", explicacao: "Os outros dois ângulos medem 1x = 30° e 2x = 60°. Como 30° + 60° + 90° = 180°, a soma está correta, e o maior ângulo mede 90°.", expressao: "Alternativa A — 90°", foco: "90°", final: true, answer: "90°"},
      ],
    },
    "geo-calc-18": {
      guiaRevisado: "item4AngulosProporcionais",
      passosResolucao: [
        {titulo: "Some as três expressões", explicacao: "Os ângulos internos do triângulo são 2x, 3x e 4x. Como os três ângulos internos de qualquer triângulo somam 180°, iguale a soma das expressões a 180°.", expressao: "2x + 3x + 4x = 180°", foco: "2x + 3x + 4x"},
        {titulo: "Conte quantos x há na soma", explicacao: "Os ângulos têm 2, 3 e 4 partes de tamanho x. Juntos, têm 2 + 3 + 4 = 9 partes iguais.", expressao: "9x = 180°", foco: "9x"},
        {titulo: "Descubra quanto vale x", explicacao: "Divida os dois lados da igualdade por 9 para achar o valor de uma parte. Nenhum dos ângulos mede só x; por isso, esse valor ainda não é a resposta.", expressao: "x = 180° ÷ 9 = 20°", foco: "180° ÷ 9"},
        {titulo: "Calcule o maior ângulo", explicacao: "O maior ângulo é 4x, pois tem o maior número de partes. Multiplique 4 pelo valor de x.", expressao: "4x = 4 × 20° = 80°", foco: "4 × 20°"},
        {titulo: "Confira os três ângulos e conclua", explicacao: "Os outros ângulos medem 2x = 40° e 3x = 60°. Como 40° + 60° + 80° = 180°, a soma está correta, e o maior ângulo do triângulo mede 80°.", expressao: "Alternativa B — 80°", foco: "80°", final: true, answer: "80°"},
      ],
    },
    "geo-14": {
      guiaRevisado: "item4AngulosBaseIsosceles",
      passosResolucao: [
        {titulo: "Reconheça os dois ângulos iguais", explicacao: "Um triângulo isósceles tem dois lados de mesma medida, marcados com tracinhos na figura. Se ele for dobrado ao meio a partir do vértice de cima, um desses lados cai sobre o outro e os ângulos da base coincidem. Por isso, os dois ângulos da base têm a mesma medida, x.", expressao: "ângulos da base: x e x", foco: "x e x"},
        {titulo: "Monte a soma dos três ângulos", explicacao: "Os ângulos internos de um triângulo somam 180°. Neste, são o ângulo do vértice, de 40°, e os dois da base: 40° + x + x = 180°. Como x + x é o mesmo que 2x, a igualdade fica mais curta.", expressao: "40° + 2x = 180°", foco: "40°"},
        {titulo: "Retire o ângulo do vértice", explicacao: "Subtraia 40° dos dois lados da igualdade. O resultado é a medida dos dois ângulos da base juntos.", expressao: "2x = 180° − 40° = 140°", foco: "180° − 40°"},
        {titulo: "Reparta entre os dois ângulos da base", explicacao: "Os 140° pertencem a dois ângulos iguais. Então, divida por 2 para encontrar a medida de cada um.", expressao: "x = 140° ÷ 2 = 70°", foco: "140°"},
        {titulo: "Confira a soma e conclua", explicacao: "O vértice e os dois ângulos da base somam 40° + 70° + 70° = 180°. Portanto, cada ângulo da base mede 70°.", expressao: "Alternativa C — 70°", foco: "70°", final: true, answer: "70°"},
      ],
    },
    "geo-material-33": {
      guiaRevisado: "item4AngulosBaseIsosceles",
      passosResolucao: [
        {titulo: "Reconheça os dois ângulos iguais", explicacao: "No triângulo isósceles, os dois lados marcados com tracinhos têm a mesma medida. Ao dobrar o triângulo ao meio a partir do vértice de cima, esses lados se sobrepõem, e os ângulos da base também. Logo, os dois ângulos da base são iguais, e cada um mede x.", expressao: "ângulos da base: x e x", foco: "x e x"},
        {titulo: "Monte a soma dos três ângulos", explicacao: "O ângulo do vértice mede 46° e os da base medem x cada um. Como os ângulos internos de um triângulo somam 180°, temos 46° + x + x = 180°. Os dois x juntos formam 2x.", expressao: "46° + 2x = 180°", foco: "46°"},
        {titulo: "Retire o ângulo do vértice", explicacao: "Subtraia 46° dos dois lados da igualdade. Assim, fica apenas o total dos dois ângulos da base.", expressao: "2x = 180° − 46° = 134°", foco: "180° − 46°"},
        {titulo: "Reparta entre os dois ângulos da base", explicacao: "Esses 134° são a soma de dois ângulos de mesma medida. Dividindo por 2, encontramos um deles.", expressao: "x = 134° ÷ 2 = 67°", foco: "134°"},
        {titulo: "Confira a soma e conclua", explicacao: "Somando o ângulo do vértice e os dois da base, 46° + 67° + 67° = 180°. O total está correto, então cada ângulo da base mede 67°.", expressao: "Alternativa C — 67°", foco: "67°", final: true, answer: "67°", rotuloFigura: false},
      ],
    },
    "geo-calc-15": {
      guiaRevisado: "item4AngulosBaseIsosceles",
      passosResolucao: [
        {titulo: "Reconheça os dois ângulos iguais", explicacao: "Os tracinhos da figura mostram os dois lados de mesma medida do triângulo isósceles. Se o triângulo for dobrado ao meio a partir do vértice de cima, um lado cai sobre o outro e um ângulo da base cai sobre o outro. É por isso que os dois recebem a mesma letra, x.", expressao: "ângulos da base: x e x", foco: "x e x"},
        {titulo: "Monte a soma dos três ângulos", explicacao: "A figura informa que o ângulo do vértice mede 40°. Junto com os dois ângulos da base, ele deve completar 180°, a soma dos ângulos internos: 40° + x + x = 180°. Escreva x + x como 2x.", expressao: "40° + 2x = 180°", foco: "40°"},
        {titulo: "Retire o ângulo do vértice", explicacao: "Subtraia 40° dos dois lados da igualdade para saber quanto medem, juntos, os dois ângulos da base.", expressao: "2x = 180° − 40° = 140°", foco: "180° − 40°"},
        {titulo: "Reparta entre os dois ângulos da base", explicacao: "Como os dois ângulos da base são iguais, cada um fica com a metade de 140°.", expressao: "x = 140° ÷ 2 = 70°", foco: "140°"},
        {titulo: "Confira a soma e conclua", explicacao: "Com x = 70°, a soma dos ângulos do triângulo é 40° + 70° + 70° = 180°. Então, cada ângulo x da base mede 70°.", expressao: "Alternativa C — 70°", foco: "70°", final: true, answer: "70°"},
      ],
    },
    "geo-calc-16": {
      guiaRevisado: "item4AngulosBaseIsosceles",
      passosResolucao: [
        {titulo: "Reconheça os dois ângulos iguais", explicacao: "O triângulo é isósceles: os lados com tracinhos têm a mesma medida. Dobrando-o ao meio a partir do vértice de cima, esses lados se encaixam um sobre o outro, e os ângulos da base também se encaixam. Portanto, os dois ângulos da base têm a mesma medida, x.", expressao: "ângulos da base: x e x", foco: "x e x"},
        {titulo: "Monte a soma dos três ângulos", explicacao: "Os três ângulos internos são 32°, no vértice, e x duas vezes, na base. A soma dos ângulos internos de um triângulo é 180°, então 32° + x + x = 180°. Como há dois x, escreva 2x.", expressao: "32° + 2x = 180°", foco: "32°"},
        {titulo: "Retire o ângulo do vértice", explicacao: "Subtraia 32° dos dois lados da igualdade. O que resta dos 180° é a soma dos dois ângulos da base.", expressao: "2x = 180° − 32° = 148°", foco: "180° − 32°"},
        {titulo: "Reparta entre os dois ângulos da base", explicacao: "Divida os 148° em duas partes iguais, uma para cada ângulo da base.", expressao: "x = 148° ÷ 2 = 74°", foco: "148°"},
        {titulo: "Confira a soma e conclua", explicacao: "Os três ângulos somam 32° + 74° + 74° = 180°, como deve ser. Logo, cada ângulo x da base mede 74°.", expressao: "Alternativa D — 74°", foco: "74°", final: true, answer: "74°"},
      ],
    },
    "geo-20": {
      guiaRevisado: "item4PerimetroIsosceles",
      passosResolucao: [
        {titulo: "Escreva o perímetro com x", explicacao: "Perímetro é a soma das medidas de todos os lados. Lados congruentes têm a mesma medida; por isso, os dois aparecem como x na figura. Somando a base e os dois lados, 10 cm + x + x = 32 cm. Como x + x é 2x, a igualdade fica mais curta.", expressao: "10 cm + 2x = 32 cm", foco: "10 cm + 2x = 32 cm"},
        {titulo: "Retire a base do perímetro", explicacao: "Subtraia 10 cm dos dois lados da igualdade. Sobra o comprimento dos dois lados congruentes juntos. Dividir 32 cm por 2 logo no início daria 16 cm, um valor que ainda incluiria metade da base.", expressao: "2x = 32 cm − 10 cm = 22 cm", foco: "32 cm − 10 cm"},
        {titulo: "Reparta entre os dois lados congruentes", explicacao: "Os 22 cm correspondem a dois lados de mesma medida. Divida por 2 para encontrar um deles.", expressao: "x = 22 cm ÷ 2 = 11 cm", foco: "22 cm"},
        {titulo: "Confira o perímetro e conclua", explicacao: "Somando os três lados, 10 cm + 11 cm + 11 cm = 32 cm, que é o perímetro dado. Portanto, cada lado congruente mede 11 cm.", expressao: "Alternativa B — 11 cm", foco: "11 cm", final: true, answer: "11 cm"},
      ],
    },
    "geo-calc-20": {
      guiaRevisado: "item4PerimetroIsosceles",
      passosResolucao: [
        {titulo: "Escreva o perímetro com x", explicacao: "Perímetro é a soma das medidas de todos os lados. A figura mostra que a base mede 10 cm e que os dois lados com tracinhos têm a mesma medida, x. Como o perímetro é 38 cm, temos 10 cm + x + x = 38 cm, e x + x é o mesmo que 2x.", expressao: "10 cm + 2x = 38 cm", foco: "10 cm + 2x = 38 cm"},
        {titulo: "Retire a base do perímetro", explicacao: "Subtraia 10 cm dos dois lados da igualdade para ficar só com os dois lados iguais. Dividir 38 cm por 2 sem fazer isso daria 19 cm, um valor que ainda incluiria metade da base.", expressao: "2x = 38 cm − 10 cm = 28 cm", foco: "38 cm − 10 cm"},
        {titulo: "Reparta entre os dois lados iguais", explicacao: "Juntos, os dois lados x medem 28 cm. Como são iguais, cada um mede a metade.", expressao: "x = 28 cm ÷ 2 = 14 cm", foco: "28 cm"},
        {titulo: "Confira o perímetro e conclua", explicacao: "A base e os dois lados iguais somam 10 cm + 14 cm + 14 cm = 38 cm, o perímetro do enunciado. Assim, cada lado x mede 14 cm.", expressao: "Alternativa D — 14 cm", foco: "14 cm", final: true, answer: "14 cm"},
      ],
    },
    "geo-material-21": {
      guiaRevisado: "item4DesigualdadeTriangular",
      passosResolucao: [
        {titulo: "Encontre o limite de cima para x", explicacao: "Chame de x o terceiro lado, como na figura. Para um triângulo fechar, cada lado precisa ser menor que a soma dos outros dois. Se x fosse igual a 8 cm + 21 cm, esses lados ficariam deitados sobre ele; se fosse maior, as pontas nem se encontrariam.", expressao: "x < 8 cm + 21 cm = 29 cm", foco: "8 cm + 21 cm"},
        {titulo: "Encontre o limite de baixo para x", explicacao: "A mesma regra vale para o lado de 21 cm: ele deve ser menor que x + 8 cm. Subtraindo 8 cm dos dois lados dessa comparação, descobrimos que x precisa ser maior que 13 cm. O lado de 8 cm não cria outro limite, pois já é menor que o de 21 cm.", expressao: "x > 21 cm − 8 cm = 13 cm", foco: "21 cm − 8 cm"},
        {titulo: "Procure os múltiplos de 6 entre 13 e 29", explicacao: "Os múltiplos de 6 maiores que zero são 6, 12, 18, 24, 30 e assim por diante. Os valores 6 e 12 são menores que 13, e 30 já passa de 29. Dentro dos limites, restam 18 e 24.", expressao: "13 < 18 < 24 < 29", foco: "18 < 24"},
        {titulo: "Confira os dois triângulos e conclua", explicacao: "Basta comparar o maior lado com a soma dos outros dois. Com x = 18 cm, o maior lado é o de 21 cm, e 8 + 18 = 26 é maior que 21. Com x = 24 cm, o maior lado é x, e 8 + 21 = 29 é maior que 24. Os dois triângulos existem, então os valores possíveis são 18 cm e 24 cm.", expressao: "Alternativa C — 18 cm e 24 cm", foco: "18 cm e 24 cm", final: true, answer: "18 cm e 24 cm"},
      ],
    },
    "geo-material-22": {
      guiaRevisado: "item4DesigualdadeTriangular",
      passosResolucao: [
        {titulo: "Encontre o limite de cima para x", explicacao: "Chame de x o terceiro lado, como na figura. Para um triângulo fechar, cada lado precisa ser menor que a soma dos outros dois. Se x medisse o mesmo que 5 cm e 12 cm juntos, esses lados ficariam deitados sobre ele; por isso, x tem de ser menor que essa soma.", expressao: "x < 5 cm + 12 cm = 17 cm", foco: "5 cm + 12 cm"},
        {titulo: "Encontre o limite de baixo para x", explicacao: "O lado de 12 cm também precisa ser menor que a soma dos outros dois, x + 5 cm. Subtraindo 5 cm dos dois lados dessa comparação, vemos que x deve ser maior que 7 cm. O lado de 5 cm não cria outro limite, pois já é menor que o de 12 cm.", expressao: "x > 12 cm − 5 cm = 7 cm", foco: "12 cm − 5 cm"},
        {titulo: "Liste os valores inteiros permitidos", explicacao: "O terceiro lado fica entre 7 cm e 17 cm, sem poder ser igual a nenhum dos dois. Assim, o primeiro inteiro que serve é 8 e o último é 16.", expressao: "8, 9, 10, 11, 12, 13, 14, 15, 16", foco: "16"},
        {titulo: "Conte os valores da lista", explicacao: "De 1 a 16 há 16 números inteiros. Os 7 primeiros, de 1 a 7, não servem. Retirando-os, resta a quantidade de números da lista.", expressao: "16 − 7 = 9 valores", foco: "16 − 7"},
        {titulo: "Teste os extremos e conclua", explicacao: "Com x = 8 cm, o triângulo fecha, porque 5 + 8 = 13 é maior que 12. Com x = 16 cm, também, porque 5 + 12 = 17 é maior que 16. Já 7 cm e 17 cm deixariam os três lados em linha reta. Portanto, o terceiro lado pode ter 9 valores inteiros.", expressao: "Alternativa C — 9", foco: "9", final: true, answer: "9", rotuloFigura: false},
      ],
    },
    "geo-material-23": {
      guiaRevisado: "item4DesigualdadeTriangular",
      passosResolucao: [
        {titulo: "Encontre o limite de cima para x", explicacao: "Chame de x o terceiro lado, como na figura. Para um triângulo fechar, cada lado precisa ser menor que a soma dos outros dois. Como a questão pede o maior valor de x, o limite que interessa é o de cima: x deve ser menor que 7 cm e 10 cm juntos.", expressao: "x < 7 cm + 10 cm = 17 cm", foco: "7 cm + 10 cm"},
        {titulo: "Escolha o maior inteiro abaixo de 17", explicacao: "O valor 17 não serve: os lados de 7 cm e 10 cm ficariam deitados sobre o terceiro, sem formar triângulo. O maior número inteiro menor que 17 é o que vem logo antes dele.", expressao: "x = 17 cm − 1 cm = 16 cm", foco: "16 cm"},
        {titulo: "Confira se o triângulo fecha e conclua", explicacao: "Com x = 16 cm, esse é o maior lado, e a soma dos outros dois, 7 + 10 = 17, é maior que 16. O triângulo existe. Como o inteiro seguinte já não serve, o maior valor inteiro possível é 16 cm.", expressao: "Alternativa B — 16 cm", foco: "16 cm", final: true, answer: "16 cm"},
      ],
    },
    "geo-material-24": {
      guiaRevisado: "item4LadoAnguloOposto",
      passosResolucao: [
        {titulo: "Relacione cada ângulo ao lado em frente", explicacao: "O ângulo oposto a um lado é o que fica em frente a ele, no vértice que esse lado não toca. Imagine uma tesoura: quanto mais ela se abre, mais as pontas se afastam. Nos triângulos há uma relação parecida: em um mesmo triângulo, o maior ângulo fica sempre em frente ao maior lado.", expressao: "maior lado ↔ maior ângulo em frente", foco: "maior ângulo em frente"},
        {titulo: "Compare os três lados", explicacao: "Coloque as medidas em ordem, da menor para a maior. Como as três são diferentes, existe um único lado maior e, por isso, é possível dizer qual ângulo é o maior.", expressao: "5 cm < 7 cm < 9 cm", foco: "9 cm"},
        {titulo: "Localize o ângulo em frente ao maior lado", explicacao: "O maior lado mede 9 cm e é a base da figura. O ângulo em frente a ele está no vértice de cima, onde se encontram os lados de 5 cm e 7 cm. Esse é o maior ângulo do triângulo.", expressao: "Alternativa C — O oposto ao lado de 9 cm", foco: "9 cm", final: true, answer: "O oposto ao lado de 9 cm"},
      ],
    },
    "geo-material-25": {
      guiaRevisado: "item4LadoAnguloOposto",
      passosResolucao: [
        {titulo: "Relacione cada lado ao ângulo em frente", explicacao: "O lado oposto a um ângulo é o que fica em frente a ele, sem tocar o seu vértice. Imagine uma tesoura: quanto maior a abertura, mais afastadas ficam as pontas. Nos triângulos há uma relação parecida: em um mesmo triângulo, o maior lado fica sempre em frente ao maior ângulo.", expressao: "maior ângulo ↔ maior lado em frente", foco: "maior lado em frente"},
        {titulo: "Compare os três ângulos", explicacao: "Coloque as medidas em ordem, da menor para a maior. Os três lados só seriam iguais se os três ângulos também fossem. Como os ângulos são todos diferentes, há um único lado maior.", expressao: "40° < 60° < 80°", foco: "80°"},
        {titulo: "Localize o lado em frente ao maior ângulo", explicacao: "O maior ângulo mede 80°. O lado em frente a ele é o que liga os vértices dos ângulos de 40° e 60°. Esse é o maior lado do triângulo.", expressao: "Alternativa C — O oposto a 80°", foco: "80°", final: true, answer: "O oposto a 80°"},
      ],
    },
    "geo-material-27": {
      guiaRevisado: "item4AnguloExterno",
      passosResolucao: [
        {titulo: "Relacione o externo aos dois ângulos dados", explicacao: "Os internos não adjacentes são os que ficam nos outros dois vértices, longe do externo x. O interno vizinho de x completa 180° com ele, pois os dois formam uma meia-volta. Esse mesmo vizinho também completa 180° com os ângulos de 48° e 75°, pois os três são os internos do triângulo. Então, x vale o mesmo que 48° e 75° juntos.", expressao: "x = 48° + 75°", foco: "48° + 75°"},
        {titulo: "Some os dois ângulos", explicacao: "A soma dos dois internos afastados é a própria medida do externo. Por isso, o resultado é maior que cada um deles.", expressao: "48° + 75° = 123°", foco: "123°"},
        {titulo: "Confira com o ângulo vizinho e conclua", explicacao: "Se o externo mede 123°, o interno vizinho mede 180° − 123° = 57°, como aparece na figura. Os três internos somam 48° + 75° + 57° = 180°. O resultado está correto: o ângulo externo mede 123°.", expressao: "Alternativa B — 123°", foco: "123°", final: true, answer: "123°"},
      ],
    },
    "geo-calc-19": {
      guiaRevisado: "item4AnguloExterno",
      passosResolucao: [
        {titulo: "Relacione o externo aos dois ângulos dados", explicacao: "Os internos não adjacentes a x são os que ficam nos outros dois vértices: 48° e 75°. O enunciado diz que x é igual à soma deles. Isso acontece porque o interno vizinho de x completa 180° com x, formando uma meia-volta, e também completa 180° com 48° e 75°, que são os outros internos do triângulo.", expressao: "x = 48° + 75°", foco: "48° + 75°"},
        {titulo: "Some os dois ângulos", explicacao: "Junte as medidas dos dois internos afastados para obter a medida do ângulo externo.", expressao: "48° + 75° = 123°", foco: "123°"},
        {titulo: "Confira com o ângulo vizinho e conclua", explicacao: "Na figura, o interno vizinho de x mede 57°. Como 123° + 57° = 180°, os dois formam a meia-volta esperada. Cuidado para não trocar os ângulos: 57° é o interno vizinho, e o externo x mede 123°.", expressao: "Alternativa C — 123°", foco: "123°", final: true, answer: "123°"},
      ],
    },
    "geo-material-28": {
      guiaRevisado: "item4AnguloExterno",
      passosResolucao: [
        {titulo: "Observe a meia-volta formada pelos dois ângulos", explicacao: "Adjacentes são ângulos vizinhos: têm o mesmo vértice e um lado em comum. Na figura, o interno de 68° e o externo x ficam lado a lado sobre uma linha reta. Juntos, eles formam uma meia-volta, que mede 180°.", expressao: "x + 68° = 180°", foco: "68°"},
        {titulo: "Calcule o que falta para completar 180°", explicacao: "Subtraia 68° dos dois lados da igualdade. O que resta da meia-volta é o ângulo externo.", expressao: "x = 180° − 68° = 112°", foco: "180° − 68°"},
        {titulo: "Confira a meia-volta e conclua", explicacao: "Somando os dois ângulos vizinhos, 112° + 68° = 180°, exatamente uma meia-volta. Portanto, o ângulo externo mede 112°.", expressao: "Alternativa B — 112°", foco: "112°", final: true, answer: "112°"},
      ],
    },
    "geo-material-26": {
      guiaRevisado: "item4SomaExternos",
      passosResolucao: [
        {titulo: "Descubra a soma dos três ângulos externos", explicacao: "Cada ângulo externo fica entre um lado e o prolongamento tracejado de outro. Junto com o ângulo interno ao seu lado, ele forma uma meia-volta, de 180°. Nos três vértices, são 3 × 180° = 540°. Retirando os ângulos internos, que somam 180°, restam só os externos.", expressao: "540° − 180° = 360°", foco: "360°"},
        {titulo: "Escreva essa soma com as expressões dadas", explicacao: "Os três ângulos externos medem x, x + 20° e x + 40°. Juntos, eles devem completar os 360°.", expressao: "x + (x + 20°) + (x + 40°) = 360°", foco: "(x + 20°) + (x + 40°)"},
        {titulo: "Junte os termos parecidos", explicacao: "Como só há adições, os parênteses podem ser retirados sem mudar nenhum sinal. Some os x entre si, x + x + x = 3x, e os números entre si, 20° + 40° = 60°.", expressao: "3x + 60° = 360°", foco: "3x + 60°"},
        {titulo: "Retire os 60° que acompanham 3x", explicacao: "Subtraia 60° dos dois lados da igualdade. Do lado esquerdo ficam apenas os três x.", expressao: "3x = 360° − 60° = 300°", foco: "360° − 60°"},
        {titulo: "Encontre o valor de um x", explicacao: "Três valores iguais a x somam 300°. Divida os dois lados da igualdade por 3 para obter um deles.", expressao: "x = 300° ÷ 3 = 100°", foco: "300° ÷ 3"},
        {titulo: "Confira a soma e conclua", explicacao: "Com x = 100°, os externos medem 100°, 120° e 140°, e a soma é 100° + 120° + 140° = 360°. A questão pede o valor de x, que é o menor deles: 100°.", expressao: "Alternativa C — 100°", foco: "100°", final: true, answer: "100°"},
      ],
    },
    "geo-material-34": {
      guiaRevisado: "item4BissetrizEquilatero",
      passosResolucao: [
        {titulo: "Encontre o ângulo inteiro do vértice", explicacao: "No triângulo equilátero, os três lados são iguais e os três ângulos também. Como os ângulos internos somam 180°, cada um mede um terço desse total. É o valor que aparece no vértice da figura.", expressao: "180° ÷ 3 = 60°", foco: "60°"},
        {titulo: "Mostre que as duas partes são iguais", explicacao: "A altura forma um ângulo de 90° com a base e separa o triângulo em dois. Cada um deles tem um ângulo de 90° e um ângulo de 60°, que é um dos ângulos da base. Como esses dois ângulos são os mesmos nos dois triângulos, o terceiro também é. Por isso, as duas partes do vértice têm a mesma medida, x.", expressao: "x + x = 60°", foco: "x + x"},
        {titulo: "Divida o ângulo do vértice ao meio", explicacao: "Duas partes iguais a x formam os 60° do vértice. Divida esse ângulo por 2 para encontrar cada parte.", expressao: "x = 60° ÷ 2 = 30°", foco: "60° ÷ 2"},
        {titulo: "Confira em um dos triângulos e conclua", explicacao: "Cada metade do triângulo tem ângulos que somam 90° + 60° + 30° = 180°, como deve ser. O ângulo inteiro do vértice mede 60°, e cada parte formada pela altura mede 30°.", expressao: "Alternativa B — 30°", foco: "30°", final: true, answer: "30°", rotuloFigura: false},
      ],
    },
    "geo-material-40": {
      guiaRevisado: "item4RaiosEquilatero",
      passosResolucao: [
        {titulo: "Coloque o raio conhecido na relação", explicacao: "A circunferência circunscrita é a de fora, que passa pelos três vértices; seu raio é R = 8 cm. A inscrita é a de dentro, que encosta nos três lados; seu raio é r. O enunciado informa que R = 2r, ou seja, o raio maior é o dobro do menor. Troque R por 8 cm.", expressao: "8 cm = 2r", foco: "8 cm"},
        {titulo: "Divida por 2 para achar o raio menor", explicacao: "Se 8 cm é o dobro de r, então r é a metade de 8 cm. Por isso, divida os dois lados da igualdade por 2.", expressao: "r = 8 cm ÷ 2 = 4 cm", foco: "8 cm ÷ 2"},
        {titulo: "Confira o dobro e conclua", explicacao: "O dobro de 4 cm é 8 cm, como pede a relação R = 2r. Além disso, a circunferência de dentro ficou com o raio menor, o que não aconteceria se 8 cm fossem multiplicados por 2. Logo, o raio da inscrita mede 4 cm.", expressao: "Alternativa B — 4 cm", foco: "4 cm", final: true, answer: "4 cm"},
      ],
    },
    // Item 7 — Conceitos — mediana, bissetriz, altura, mediatriz e pontos notáveis
    "geo-21": {
      guiaRevisado: "item7NomeDoSegmento",
      passosResolucao: [
        {titulo: "Siga o segmento de uma ponta à outra", explicacao: "O segmento começa em um vértice e termina no lado oposto, que é o lado que não passa por esse vértice. A chegada acontece no ponto médio, o ponto que divide o lado em duas partes de mesma medida. Na figura, o lado de 12 cm fica dividido em duas partes de 6 cm.", expressao: "6 cm + 6 cm = 12 cm", foco: "6 cm + 6 cm"},
        {titulo: "Veja o que a descrição não exige", explicacao: "O enunciado não diz que o segmento forma 90° com o lado nem que divide o ângulo do vértice em duas partes iguais. A única exigência sobre a chegada é que ela aconteça no meio do lado.", expressao: "chegada no meio, com qualquer ângulo", foco: "qualquer ângulo"},
        {titulo: "Dê o nome ao segmento", explicacao: "O segmento que vai de um vértice ao ponto médio do lado oposto é a mediana. O nome parecido pode confundir, mas a mediatriz é outra linha: ela também passa pelo meio do lado, só que precisa formar 90° com ele e não precisa passar por um vértice.", expressao: "Alternativa B — Mediana", foco: "Mediana", final: true, answer: "Mediana"},
      ],
    },
    "geo-22": {
      guiaRevisado: "item7NomeDoSegmento",
      passosResolucao: [
        {titulo: "Observe a saída e a chegada do segmento", explicacao: "Na figura, o segmento tracejado sai do vértice A e chega ao lado oposto, BC, formando um ângulo de 90°. Duas linhas que formam 90° são chamadas de perpendiculares.", expressao: "de A até BC, formando 90°", foco: "90°"},
        {titulo: "Descubra o que esse segmento mede", explicacao: "Imagine outro segmento, inclinado, também saindo de A e chegando a BC. Ele seria o lado em frente aos 90° de um triângulo retângulo, que é sempre o maior lado. Por isso, o segmento perpendicular é o caminho mais curto: seu comprimento é a distância do vértice A até a reta BC.", expressao: "menor caminho de A até a reta BC", foco: "menor caminho"},
        {titulo: "Dê o nome ao segmento", explicacao: "Com BC como base, essa distância diz quanto o vértice A está acima dela. Por isso, o segmento é chamado de altura. A mediana e a bissetriz também saem de um vértice, mas são definidas por outra condição: a mediana chega ao meio do lado, e a bissetriz divide o ângulo em partes iguais. Nenhuma delas precisa formar 90° com o lado.", expressao: "Alternativa A — Altura", foco: "Altura", final: true, answer: "Altura"},
      ],
    },
    "geo-23": {
      guiaRevisado: "item7PropriedadeDoSegmento",
      passosResolucao: [
        {titulo: "Veja de onde sai a bissetriz", explicacao: "O enunciado fala da bissetriz de um ângulo. Ela é uma semirreta, isto é, uma linha que tem começo e segue em um só sentido. Começa no vértice do ângulo e passa entre os dois lados dele.", expressao: "sai do vértice, entre os lados do ângulo", foco: "entre os lados do ângulo"},
        {titulo: "Compare as aberturas em um exemplo", explicacao: "Ao passar entre os lados, a bissetriz separa o ângulo em dois menores, e esses dois têm a mesma medida. Em um ângulo de 80°, por exemplo, cada um mede 80° ÷ 2 = 40°.", expressao: "80° = 40° + 40°", foco: "40° + 40°"},
        {titulo: "Escreva a propriedade da bissetriz", explicacao: "O que define a bissetriz é a divisão da abertura, e não a de um lado. O segmento da figura, que termina no meio do lado, mostra outra ideia: a da mediana. Também não é preciso aparecer um ângulo de 90°: no exemplo, a bissetriz forma 40° com cada lado do ângulo.", expressao: "Alternativa C — Divide o ângulo em duas partes iguais", foco: "duas partes iguais", final: true, answer: "Divide o ângulo em duas partes iguais"},
      ],
    },
    "geo-24": {
      guiaRevisado: "item7PropriedadeDoSegmento",
      passosResolucao: [
        {titulo: "Veja em que ponto a reta cruza o lado", explicacao: "A mediatriz de um lado é uma reta definida por duas condições. A primeira é passar pelo ponto médio do lado. Na figura, ela é a reta tracejada e divide AB em duas partes de 6 cm.", expressao: "partes de AB: 6 cm e 6 cm", foco: "6 cm e 6 cm"},
        {titulo: "Observe a inclinação da reta", explicacao: "Muitas retas passam pelo ponto médio de AB, cada uma com uma inclinação. A segunda condição escolhe uma delas: a mediatriz é perpendicular ao lado. É isso que indica o quadradinho laranja da figura.", expressao: "ângulo entre a reta e AB = 90°", foco: "90°"},
        {titulo: "Reúna as duas condições", explicacao: "A mediatriz passa pelo meio do lado e é perpendicular a ele. Na figura, ela também passa pelo vértice de cima, mas isso só acontece porque esse vértice está à mesma distância de A e de B. Quando essas distâncias são diferentes, a mediatriz não passa por ele; portanto, partir do vértice não é obrigatório.", expressao: "Alternativa B — Corta o lado ao meio formando 90°", foco: "Corta o lado ao meio", final: true, answer: "Corta o lado ao meio formando 90°"},
      ],
    },
    "geo-25": {
      guiaRevisado: "item7EncontroDasFamilias",
      passosResolucao: [
        {titulo: "Lembre o que cada mediana faz", explicacao: "A mediana liga um vértice ao ponto médio do lado oposto. A figura mostra uma delas: o lado de 12 cm fica dividido em duas partes de 6 cm. Como o triângulo tem três vértices, ele tem três medianas.", expressao: "lado dividido: 6 cm e 6 cm", foco: "6 cm e 6 cm"},
        {titulo: "Apoie o triângulo em uma mediana", explicacao: "Imagine o triângulo recortado em papelão e fatiado em tiras muito finas, paralelas ao lado de 12 cm. Cada tira é uma cópia reduzida desse lado, feita a partir do vértice de cima. Por isso, a mediana também passa pelo meio de cada tira. Como cada tira tem metade à esquerda e metade à direita da mediana, o papelão fica equilibrado quando é apoiado ao longo dela.", expressao: "mediana = linha de equilíbrio", foco: "linha de equilíbrio"},
        {titulo: "Encontre o ponto comum às três linhas", explicacao: "O mesmo raciocínio vale para as outras duas medianas. Para o papelão se equilibrar sobre a ponta de um lápis, o ponto de apoio precisa estar nas três linhas de equilíbrio. Esse ponto é o encontro das medianas.", expressao: "encontro das três = ponto de equilíbrio", foco: "ponto de equilíbrio"},
        {titulo: "Dê o nome ao ponto de equilíbrio", explicacao: "O ponto de equilíbrio do triângulo, em que as três medianas se encontram, é chamado de baricentro; a parte \"bari\" vem de uma palavra que significa peso. Os outros nomes são de encontros de outras linhas: bissetrizes no incentro, alturas no ortocentro e mediatrizes no circuncentro.", expressao: "Alternativa C — Baricentro", foco: "Baricentro", final: true, answer: "Baricentro"},
      ],
    },
    "geo-26": {
      guiaRevisado: "item7EncontroDasFamilias",
      passosResolucao: [
        {titulo: "Lembre o que é uma altura", explicacao: "A altura sai de um vértice e forma 90° com a reta que contém o lado oposto. O segmento da figura é diferente: ele vai até o meio do lado, portanto é uma mediana. Para acompanhar, desenhe no caderno um triângulo com um ângulo de 90°.", expressao: "altura: 90° com a reta do lado", foco: "90°"},
        {titulo: "Localize o encontro em um exemplo", explicacao: "Em um triângulo retângulo, cada um dos dois lados que formam o ângulo de 90° já é uma altura, porque sai de um vértice e é perpendicular ao outro lado. Eles se encontram no vértice desse ângulo, de onde também sai a terceira altura. Assim, as três passam pelo mesmo ponto. Nos outros triângulos, as alturas também se encontram em um só ponto, mas em outra posição; às vezes, é preciso prolongá-las.", expressao: "três alturas → um ponto comum", foco: "um ponto comum"},
        {titulo: "Dê o nome ao encontro das alturas", explicacao: "O encontro das alturas é chamado de ortocentro. O começo do nome ajuda a lembrar: \"orto\" significa reto, como o ângulo que cada altura forma com a reta do lado oposto. Os outros nomes não são de encontros de alturas: o incentro vem das bissetrizes, o baricentro, das medianas, e o circuncentro, das mediatrizes.", expressao: "Alternativa A — Ortocentro", foco: "Ortocentro", final: true, answer: "Ortocentro"},
      ],
    },
    "geo-27": {
      guiaRevisado: "item7EncontroDasFamilias",
      passosResolucao: [
        {titulo: "Compare distâncias a partir de uma bissetriz", explicacao: "A figura mostra uma mediana; por isso, desenhe no caderno um triângulo ABC e a bissetriz do ângulo B̂, que o divide em dois ângulos iguais. Marque um ponto P nela e trace, de P, uma perpendicular a BA e outra a BC: elas medem a distância de P até cada lado. Dobre o papel ao longo da bissetriz. Como os dois ângulos em B são iguais, BA cai na mesma linha que BC. P não sai do lugar, e uma perpendicular cai sobre a outra. Logo, as duas distâncias são iguais.", expressao: "de P até BA = de P até BC", foco: "de P até BA"},
        {titulo: "Leve P ao encontro das bissetrizes", explicacao: "Agora, coloque P no ponto em que as três bissetrizes se encontram. Por estar na bissetriz de B̂, ele fica à mesma distância de BA e de BC. Por estar na bissetriz de Ĉ, fica à mesma distância de BC e de CA. Logo, as três distâncias são iguais.", expressao: "P à mesma distância de BA, BC e CA", foco: "mesma distância"},
        {titulo: "Desenhe uma circunferência com centro em P", explicacao: "Abra o compasso com essa distância e trace a circunferência de centro P. Ela toca os três lados sem ultrapassá-los e, por isso, fica dentro do triângulo. Dizemos que é a circunferência inscrita nele.", expressao: "P = centro da circunferência inscrita", foco: "circunferência inscrita"},
        {titulo: "Dê o nome ao centro encontrado", explicacao: "O encontro das bissetrizes internas, que é o centro da circunferência inscrita, chama-se incentro. O começo dos dois nomes, \"in\", lembra \"dentro\". Não confunda com o circuncentro, que é o centro da circunferência que contorna o triângulo, passando pelos vértices.", expressao: "Alternativa B — Incentro", foco: "Incentro", final: true, answer: "Incentro"},
      ],
    },
    "geo-28": {
      guiaRevisado: "item7EncontroDasFamilias",
      passosResolucao: [
        {titulo: "Compare distâncias a partir de uma mediatriz", explicacao: "Na figura, a mediatriz de AB é a reta tracejada. Chame de M o ponto em que ela corta AB e escolha nela outro ponto P. Nos triângulos PMA e PMB, os lados MA e MB medem 6 cm, o lado PM é comum e o ângulo entre esses lados mede 90°. Pelo caso LAL, eles são congruentes; então, P está à mesma distância de A e de B.", expressao: "MA = MB = 6 cm → PA = PB", foco: "6 cm"},
        {titulo: "Leve P ao encontro das mediatrizes", explicacao: "Chame de C o terceiro vértice do triângulo, marcado em laranja na figura. Agora, coloque P no ponto em que as mediatrizes dos lados se encontram, que não está marcado nela. A mediatriz de AB garante PA = PB. A mediatriz de BC, pelo mesmo raciocínio, garante PB = PC. Logo, P está à mesma distância dos três vértices.", expressao: "PA = PB = PC", foco: "PA = PB = PC"},
        {titulo: "Desenhe uma circunferência com centro em P", explicacao: "Coloque a ponta do compasso em P e abra-o até o vértice A. Como B e C estão à mesma distância, a circunferência passa pelos três vértices e contorna o triângulo. Dizemos que ela é circunscrita ao triângulo.", expressao: "P = centro da circunferência circunscrita", foco: "circunscrita"},
        {titulo: "Dê o nome ao centro encontrado", explicacao: "O encontro das mediatrizes, que é o centro da circunferência circunscrita, chama-se circuncentro. Os dois nomes começam com \"circun\", que significa \"ao redor\". Já o incentro é o centro da circunferência que fica dentro do triângulo e toca os lados; ele vem das bissetrizes.", expressao: "Alternativa A — Circuncentro", foco: "Circuncentro", final: true, answer: "Circuncentro"},
      ],
    },
    "geo-31": {
      guiaRevisado: "item7CentrosEquidistantes",
      passosResolucao: [
        {titulo: "Entenda o que o centro tem de especial", explicacao: "A circunferência inscrita fica dentro do triângulo e toca cada lado em um só ponto. Esse é o ponto do lado mais próximo do centro, pois todos os outros ficam fora da circunferência. O caminho mais curto até uma reta é o perpendicular; então, o raio traçado até esse ponto mede a distância do centro ao lado. Como os raios são iguais, o centro está à mesma distância dos três lados.", expressao: "raio = distância do centro a cada lado", foco: "raio"},
        {titulo: "Compare a distância a dois lados", explicacao: "A figura mostra só uma mediana; então, desenhe no caderno um triângulo ABC com a circunferência inscrita. Chame de P o centro dela e trace os raios até os pontos em que ela toca BA e BC. Com o segmento PB, formam-se dois triângulos retângulos. Eles têm a mesma hipotenusa, PB, e um cateto de mesma medida, o raio. Pelo caso A.L.L., próprio dos triângulos retângulos, são congruentes. Logo, os dois ângulos formados em B são iguais, e PB divide o ângulo B̂ ao meio.", expressao: "P está na bissetriz de B̂", foco: "bissetriz de B̂"},
        {titulo: "Repita a comparação nos outros vértices", explicacao: "O mesmo raciocínio pode ser feito nos vértices A e C, porque P também está à mesma distância dos lados que se encontram em cada um deles. Portanto, P está nas três bissetrizes internas ao mesmo tempo: é o ponto em que elas se cruzam.", expressao: "P = encontro das bissetrizes internas", foco: "bissetrizes internas"},
        {titulo: "Dê o nome ao encontro das bissetrizes", explicacao: "O ponto de encontro das bissetrizes internas é o incentro. Portanto, é ele o centro da circunferência inscrita. O circuncentro também é centro de uma circunferência, mas daquela que passa pelos três vértices, e não da que toca os lados.", expressao: "Alternativa C — Incentro", foco: "Incentro", final: true, answer: "Incentro"},
      ],
    },
    "geo-32": {
      guiaRevisado: "item7CentrosEquidistantes",
      passosResolucao: [
        {titulo: "Comece por dois vértices", explicacao: "A figura mostra só uma mediana; então, desenhe no caderno um triângulo ABC e chame de P o ponto procurado. Ele precisa estar à mesma distância de A e de B, ou seja, PA = PB. Marque também M, o ponto médio de AB. Se P não coincidir com M, os triângulos PMA e PMB têm três pares de lados iguais: PA = PB, MA = MB e PM em comum. Pelo caso LLL, eles são congruentes.", expressao: "PA = PB → ΔPMA ≅ ΔPMB", foco: "ΔPMA ≅ ΔPMB"},
        {titulo: "Descubra em que reta o ponto está", explicacao: "Como os triângulos são congruentes, os dois ângulos formados em M são iguais. Juntos, eles formam meia-volta, 180°; então, cada um mede 90°. Isso mostra que P está na reta perpendicular a AB que passa pelo ponto médio: a mediatriz de AB. Se P coincidir com M, ele também está nessa reta.", expressao: "P está na mediatriz de AB", foco: "mediatriz de AB"},
        {titulo: "Inclua o terceiro vértice", explicacao: "P também está à mesma distância de B e de C e à mesma distância de A e de C. Repetindo o raciocínio com esses pares, vemos que ele está nas mediatrizes dos outros dois lados. Portanto, P é o ponto em que as três mediatrizes se cruzam.", expressao: "P = encontro das mediatrizes", foco: "encontro das mediatrizes"},
        {titulo: "Dê o nome ao encontro das mediatrizes", explicacao: "O encontro das mediatrizes é o circuncentro. O nome combina com a propriedade: com a ponta do compasso nesse ponto, é possível traçar a circunferência que passa pelos três vértices e contorna o triângulo. O incentro também tem distâncias iguais, mas aos três lados, e não aos vértices.", expressao: "Alternativa A — Circuncentro", foco: "Circuncentro", final: true, answer: "Circuncentro"},
      ],
    },
    "geo-34": {
      guiaRevisado: "item7PeDaAltura",
      passosResolucao: [
        {titulo: "Lembre o que é o ortocentro", explicacao: "O ortocentro é o ponto em que as três alturas do triângulo se encontram. Cada altura sai de um vértice e forma 90° com a reta que contém o lado oposto. Então, para localizar esse ponto, precisamos descobrir onde ficam as alturas. O ponto laranja da figura marca outro encontro, o das medianas; por isso, vamos usar um desenho no caderno.", expressao: "ortocentro = encontro das alturas", foco: "encontro das alturas"},
        {titulo: "Encontre duas alturas no próprio triângulo", explicacao: "Desenhe no caderno um triângulo ABC com o ângulo de 90° em B. O lado AB sai do vértice A e já forma 90° com o lado oposto, BC; portanto, AB é a altura que sai de A. Do mesmo modo, CB sai do vértice C e forma 90° com AB; portanto, CB é a altura que sai de C.", expressao: "AB e CB são alturas", foco: "AB e CB"},
        {titulo: "Veja onde as três alturas se cruzam", explicacao: "AB e CB são dois lados do triângulo e só têm em comum o ponto B. A terceira altura é a que sai justamente de B em direção ao lado AC. Assim, as três alturas passam por B.", expressao: "as três alturas passam por B", foco: "passam por B"},
        {titulo: "Descreva a posição do ponto B", explicacao: "No desenho, B é o vértice em que está o ângulo de 90°, isto é, o ângulo reto. É nele que fica o ortocentro de qualquer triângulo retângulo, pois os dois lados que formam esse ângulo sempre são alturas. O ponto médio da hipotenusa é a posição de outro ponto notável, o circuncentro.", expressao: "Alternativa B — No vértice do ângulo reto", foco: "vértice do ângulo reto", final: true, answer: "No vértice do ângulo reto"},
      ],
    },
    "geo-35": {
      guiaRevisado: "item7BaricentroRazao",
      alternativas: ["1:1","2:1, com a parte maior junto ao vértice","3:1","1:2, com a parte maior junto ao lado"],
      passosResolucao: [
        {titulo: "Dê nomes aos dois trechos da mediana", explicacao: "Copie a figura no caderno. Chame de A o vértice de cima e de B e C os da base; M é o ponto médio de BC, e AM é uma mediana. Marque N, o ponto médio de AB, e trace a mediana CN. As duas medianas se cruzam no baricentro, que chamaremos de G. Precisamos comparar GA, o trecho junto ao vértice, com GM, o trecho junto ao lado.", expressao: "mediana AM: trechos GA e GM", foco: "GA e GM"},
        {titulo: "Ligue os pontos médios N e M", explicacao: "Compare os triângulos BNM e BAC. BN é metade de BA, BM é metade de BC e o ângulo em B é o mesmo. Então, BNM é uma cópia de BAC reduzida à metade. Por isso, NM mede metade de AC e é paralelo a AC.", expressao: "NM = metade de AC, e são paralelos", foco: "metade de AC"},
        {titulo: "Compare os triângulos GMN e GAC", explicacao: "As retas AM e CN cortam os segmentos paralelos NM e AC. Por isso, os ângulos em M e em A são iguais, assim como os ângulos em N e em C: são alternos internos, isto é, ficam entre as paralelas, em lados opostos da reta que as corta. Triângulos com os mesmos ângulos têm a mesma forma, e um é ampliação do outro. Como NM é metade de AC, cada lado de GMN é metade do lado correspondente de GAC. O lado GM corresponde a GA.", expressao: "GM = metade de GA", foco: "metade de GA"},
        {titulo: "Confira com as medidas da figura", explicacao: "Na figura, a mediana mede 15 cm: são 10 cm do vértice até o baricentro e 5 cm do baricentro até o lado. De fato, 10 é o dobro de 5, e 10 + 5 = 15.", expressao: "10 cm ÷ 5 cm = 2", foco: "10 cm ÷ 5 cm"},
        {titulo: "Escreva a razão na ordem certa", explicacao: "Para cada parte junto ao lado, há duas partes iguais a ela junto ao vértice. Começando pelo trecho do vértice, a razão é de 2 para 1. O mesmo raciocínio vale para as outras medianas. A ordem importa: a opção 1:2 coloca a parte maior junto ao lado, o contrário do que encontramos.", expressao: "Alternativa B — 2:1, com a parte maior junto ao vértice", foco: "parte maior junto ao vértice", final: true, answer: "2:1, com a parte maior junto ao vértice"},
      ],
    },
    "geo-36": {
      guiaRevisado: "item7ArcosMediatriz",
      passosResolucao: [
        {titulo: "Entenda para que servem os arcos", explicacao: "Na construção, traçamos um arco com centro em A e outro com centro em B, sem mudar a abertura do compasso. Cada cruzamento dos arcos fica à mesma distância de A e de B, e todo ponto com essa propriedade pertence à mediatriz. Como dois pontos determinam uma reta, precisamos que os arcos se cruzem em dois pontos.", expressao: "dois cruzamentos → mediatriz", foco: "dois cruzamentos"},
        {titulo: "Descubra quando os arcos se cruzam", explicacao: "O segmento AB da figura mede 6 + 6 = 12 cm. Um cruzamento fora de AB forma com A e B um triângulo: um lado mede 12 cm, e os outros dois têm a medida da abertura. Para esse triângulo existir, a soma dos dois lados iguais precisa ser maior que 12 cm.", expressao: "abertura + abertura > 12 cm", foco: "abertura + abertura"},
        {titulo: "Teste três aberturas", explicacao: "Com 5 cm, os arcos não se alcançam, pois 5 + 5 = 10, menos que 12. Com 6 cm, eles apenas se tocam no meio de AB, pois 6 + 6 = 12: é um ponto só. Com 7 cm, temos 7 + 7 = 14, mais que 12, e os arcos se cruzam em dois pontos, um de cada lado de AB.", expressao: "5 + 5 < 12, mas 7 + 7 > 12", foco: "7 + 7 > 12"},
        {titulo: "Compare a abertura com o segmento", explicacao: "Duas aberturas iguais só superam o segmento inteiro quando cada uma supera metade dele. Na figura, a abertura precisa passar de 6 cm. Usar uma abertura igual ao segmento, 12 cm, também funciona, mas não é obrigatório: 7 cm já foram suficientes.", expressao: "Alternativa B — Maior que a metade do segmento", foco: "Maior que a metade", final: true, answer: "Maior que a metade do segmento"},
      ],
    },
    "geo-39": {
      guiaRevisado: "item7CentroCircunscrita",
      passosResolucao: [
        {titulo: "Ligue o circuncentro aos vértices", explicacao: "O circuncentro, que chamaremos de O, está à mesma distância dos três vértices. Ele não está marcado na figura; nela, chame de C o vértice de cima. Como OA = OC, o triângulo OAC tem dois ângulos iguais, em A e em C: chame cada um de a. Como OB = OC, o triângulo OBC também tem dois ângulos iguais, em B e em C: chame cada um de b.", expressao: "OA = OB = OC", foco: "OA = OB = OC"},
        {titulo: "Coloque o circuncentro fora do triângulo", explicacao: "Desenhe no caderno um triângulo ABC com O do lado de fora e chame de AB o lado que fica entre O e o vértice C. Os ângulos dos triângulos OAC e OBC somam, juntos, 180° + 180° = 360°. Nessa soma, a aparece duas vezes e b também. O restante são os dois ângulos em O, que, lado a lado, formam o ângulo AÔB.", expressao: "2a + 2b + AÔB = 360°", foco: "AÔB"},
        {titulo: "Compare o ângulo em C com 90°", explicacao: "AÔB é um ângulo do triângulo OAB; por isso, mede menos de 180°. Para completar 360°, 2a + 2b precisa valer mais de 180°. Então, a + b, que é a metade, vale mais de 90°. E a + b é justamente o ângulo do triângulo ABC em C.", expressao: "ângulo em C = a + b > 90°", foco: "a + b > 90°"},
        {titulo: "Teste as outras posições do circuncentro", explicacao: "Se O estivesse no lado AB, os dois ângulos em O formariam meia-volta, 180°. Sobrariam 180° para 2a + 2b, e o ângulo em C mediria 90°. Se O estivesse dentro do triângulo, os dois ângulos em O somariam mais de 180°, e o ângulo em C mediria menos de 90°. Nesse caso, a mesma conta vale para os ângulos em A e em B.", expressao: "no lado: 90°; dentro: menos de 90°", foco: "dentro"},
        {titulo: "Classifique o triângulo em que O fica fora", explicacao: "O circuncentro só fica fora quando um dos ângulos é maior que 90°. Um ângulo assim é chamado de obtuso, e o triângulo que o possui é obtusângulo. No retângulo, o circuncentro fica em um lado. No acutângulo, que tem os três ângulos menores que 90° e inclui o equilátero, ele fica dentro.", expressao: "Alternativa C — Obtusângulo", foco: "Obtusângulo", final: true, answer: "Obtusângulo"},
      ],
    },
    "geo-40": {
      guiaRevisado: "item7CongruenciaMediatriz",
      passosResolucao: [
        {titulo: "Use as duas condições da mediatriz", explicacao: "A mediatriz de AB é a reta perpendicular ao segmento que passa pelo seu ponto médio. Na figura, ela é a reta tracejada. Chame de M o ponto em que ela corta AB: de M até A são 6 cm, de M até B também são 6 cm, e os ângulos em M medem 90°.", expressao: "MA = MB = 6 cm; 90° em M", foco: "MA = MB = 6 cm"},
        {titulo: "Compare os triângulos formados", explicacao: "Chame de P um ponto qualquer da mediatriz, diferente de M, e ligue-o a A e a B. Os triângulos PMA e PMB têm MA = MB, o lado PM em comum e, entre esses lados, um ângulo de 90°. Dois lados e o ângulo entre eles são iguais; pelo caso LAL, os triângulos são congruentes.", expressao: "ΔPMA ≅ ΔPMB", foco: "ΔPMA ≅ ΔPMB"},
        {titulo: "Compare os lados PA e PB", explicacao: "Triângulos congruentes se encaixam exatamente. Nesse encaixe, M e P ficam no lugar e A cai sobre B; então, PA e PB têm o mesmo comprimento. Se P for o próprio ponto M, a igualdade também vale, pois M é o ponto médio de AB.", expressao: "PA = PB", foco: "PA = PB"},
        {titulo: "Interprete a igualdade", explicacao: "PA é a distância de P até A, e PB é a distância de P até B. Como são iguais, P não está mais perto de uma ponta do que da outra. Também não é certo que PAB seja equilátero: quando P se afasta de AB pela mediatriz, PA e PB aumentam juntos, mas AB continua com a mesma medida.", expressao: "Alternativa C — Está à mesma distância de A e B", foco: "mesma distância", final: true, answer: "Está à mesma distância de A e B"},
      ],
    },
    "geo-material-15": {
      guiaRevisado: "item7EncontroDasFamilias",
      passosResolucao: [
        {titulo: "Reconheça uma mediana na figura", explicacao: "O segmento azul sai do vértice de cima e chega a M, o ponto médio do lado oposto. Um segmento assim é uma mediana. Partindo dos outros dois vértices, podemos traçar mais duas. O ponto laranja é onde as três se encontram.", expressao: "mediana: do vértice ao ponto médio", foco: "ponto médio"},
        {titulo: "Veja como a mediana reparte o triângulo", explicacao: "Pense no triângulo como uma placa fina cortada em faixas paralelas ao lado que contém M. Cada faixa é uma redução desse lado, feita a partir do vértice de cima, e a mediana passa também pelo meio dela. Assim, cada faixa tem metade à esquerda e metade à direita da mediana, e a placa não tomba quando é apoiada sobre essa linha.", expressao: "apoiada na mediana, a placa se equilibra", foco: "se equilibra"},
        {titulo: "Use as três medianas ao mesmo tempo", explicacao: "Podemos cortar as faixas na direção de qualquer um dos lados; portanto, a placa se equilibra nas três medianas. Para equilibrá-la sobre um único ponto, é preciso escolher o que pertence às três linhas: o ponto em que elas se cruzam.", expressao: "ponto comum às três = equilíbrio da placa", foco: "equilíbrio da placa"},
        {titulo: "Escreva o nome desse ponto", explicacao: "O encontro das medianas é o ponto de equilíbrio da placa e recebe o nome de baricentro. O começo da palavra vem de um termo que significa peso. Incentro, circuncentro e ortocentro são os encontros das bissetrizes, das mediatrizes e das alturas, nessa ordem.", expressao: "Alternativa B — Baricentro", foco: "Baricentro", final: true, answer: "Baricentro"},
      ],
    },
    "geo-material-16": {
      guiaRevisado: "item7CentrosEquidistantes",
      passosResolucao: [
        {titulo: "Entenda o que o ponto precisa cumprir", explicacao: "Equidistante quer dizer \"à mesma distância\". A distância de um ponto a um lado é medida pelo segmento perpendicular, que é o caminho mais curto. Procuramos, então, um ponto P dentro do triângulo cujas perpendiculares até os três lados tenham o mesmo comprimento. O ponto laranja da figura não é P: ele marca o encontro das medianas.", expressao: "três perpendiculares de mesma medida", foco: "mesma medida"},
        {titulo: "Compare as distâncias a dois lados", explicacao: "Desenhe no caderno um triângulo ABC, o ponto P e as perpendiculares de P até AB e AC. Ligue P ao vértice A. Os dois triângulos retângulos formados têm a hipotenusa PA em comum e um cateto igual, que é a distância até o lado. Pelo caso A.L.L., são congruentes; então, os ângulos em A são iguais. Isso mostra que PA divide o ângulo Â em duas partes iguais.", expressao: "P está na bissetriz de Â", foco: "bissetriz de Â"},
        {titulo: "Repita com os outros pares de lados", explicacao: "As distâncias de P até BA e BC são iguais; logo, P também está na bissetriz de B̂. As distâncias até CA e CB são iguais; logo, P está na bissetriz de Ĉ. O ponto procurado é, portanto, aquele em que as três bissetrizes internas se encontram.", expressao: "P = encontro das três bissetrizes", foco: "três bissetrizes"},
        {titulo: "Relacione as bissetrizes ao nome do ponto", explicacao: "O encontro das bissetrizes internas chama-se incentro. Com centro nele e raio igual à distância até os lados, a circunferência toca os três lados por dentro. O circuncentro também é equidistante, mas dos três vértices.", expressao: "Alternativa A — Incentro", foco: "Incentro", final: true, answer: "Incentro"},
      ],
    },
    "geo-material-17": {
      guiaRevisado: "item7CentrosEquidistantes",
      passosResolucao: [
        {titulo: "Traduza a palavra equidistante", explicacao: "Equidistante significa \"à mesma distância\". Em um triângulo ABC, desenhado no caderno, o ponto procurado, P, deve cumprir PA = PB = PC. O ponto laranja da figura não é P: ele marca o encontro das medianas. Vamos usar uma igualdade de cada vez para descobrir onde P está.", expressao: "PA = PB = PC", foco: "PA = PB = PC"},
        {titulo: "Use a igualdade entre PA e PC", explicacao: "Chame de N o ponto médio de AC. Se P não for o próprio N, os triângulos PNA e PNC têm PA = PC, NA = NC e o lado PN em comum. Pelo caso LLL, são congruentes, e os ângulos em N são iguais. Como esses ângulos somam 180°, cada um mede 90°. Então, P está na reta que passa pelo meio de AC e é perpendicular a ele, chamada de mediatriz. Se P for o próprio N, também está nessa reta.", expressao: "P está na mediatriz de AC", foco: "mediatriz de AC"},
        {titulo: "Use as outras igualdades", explicacao: "De PA = PB, concluímos do mesmo modo que P está na mediatriz de AB. De PB = PC, concluímos que ele está na mediatriz de BC. O único lugar que atende às três condições é o ponto em que as mediatrizes se encontram.", expressao: "P = encontro das três mediatrizes", foco: "três mediatrizes"},
        {titulo: "Relacione as mediatrizes ao nome do ponto", explicacao: "O encontro das mediatrizes chama-se circuncentro. Como PA = PB = PC, ele é o centro da circunferência que passa pelos três vértices, chamada de circunscrita. O incentro é equidistante dos lados, e não dos vértices; por isso, não atende ao que foi pedido.", expressao: "Alternativa C — Circuncentro", foco: "Circuncentro", final: true, answer: "Circuncentro"},
      ],
    },
    "geo-material-18": {
      guiaRevisado: "item7PeDaAltura",
      passosResolucao: [
        {titulo: "Relembre o ortocentro e as alturas", explicacao: "O ortocentro é o ponto em que as retas das três alturas se encontram. Cada altura sai de um vértice e é perpendicular à reta que contém o lado oposto. O ponto laranja da figura marca outro encontro, o das medianas; por isso, desenhe no caderno um triângulo obtusângulo ABC, isto é, com um ângulo maior que 90°, e coloque esse ângulo em B.", expressao: "ângulo em B > 90°", foco: "ângulo em B"},
        {titulo: "Descubra onde cai a altura que sai de A", explicacao: "Chame de H o ponto em que essa altura encontra a reta BC. Se H estivesse no lado BC ou depois de C, o triângulo ABH teria 90° em H e um ângulo maior que 90° em B. Só esses dois já passariam de 180°, o que é impossível. H também não pode ser o próprio B, pois o ângulo em B não mede 90°. Então, H fica no prolongamento do lado, depois de B.", expressao: "H fica no prolongamento de CB", foco: "prolongamento de CB"},
        {titulo: "Veja em que ponto ela toca o triângulo", explicacao: "Como H está depois de B, os vértices B e C ficam do mesmo lado da reta AH. Assim, o triângulo inteiro fica desse lado e só encosta na reta no vértice A.", expressao: "reta da altura de A: toca só em A", foco: "toca só em A"},
        {titulo: "Repita com a altura que sai de C", explicacao: "O lado oposto a C é AB, que também tem uma ponta em B. Pelo mesmo raciocínio, a altura que sai de C cai no prolongamento de AB, depois de B, e sua reta só encosta no triângulo no vértice C.", expressao: "reta da altura de C: toca só em C", foco: "toca só em C"},
        {titulo: "Localize o encontro das duas retas", explicacao: "O ortocentro pertence às duas retas. Se ele estivesse no triângulo, teria de ser o ponto A e, ao mesmo tempo, o ponto C, o que é impossível. Portanto, as retas das alturas se encontram do lado de fora. A opção que cita a hipotenusa nem se aplica, pois só o triângulo retângulo tem hipotenusa.", expressao: "Alternativa C — Fora do triângulo", foco: "Fora do triângulo", final: true, answer: "Fora do triângulo"},
      ],
    },
    // Item 13 — Cálculos — Polígonos regulares: ângulos internos e externos, diagonais
    "geo-69": {
      guiaRevisado: "item13SomaAngulosInternos",
      passosResolucao: [
        {titulo: "Divida o pentágono em triângulos", explicacao: "Os três ângulos internos de um triângulo somam 180°. A figura mostra um hexágono. Imagine, no lugar dele, um pentágono convexo, isto é, um polígono de 5 lados sem cantos voltados para dentro. Ligue um de seus vértices (cantos) aos que não são vizinhos dele. Esses segmentos, chamados diagonais, dividem o pentágono em triângulos. Cada triângulo tem, em frente ao vértice escolhido, um lado do pentágono. Só os 2 lados que tocam esse vértice não ficam em frente a ele; por isso, descontamos 2.", expressao: "5 − 2 = 3 triângulos", foco: "3 triângulos"},
        {titulo: "Some os ângulos dos triângulos", explicacao: "As diagonais só repartem os ângulos do pentágono entre os triângulos: nada sobra e nada é contado duas vezes. Então, os ângulos internos do pentágono somam o mesmo que os ângulos dos 3 triângulos juntos.", expressao: "S = 3 · 180° = 540°", foco: "540°"},
        {titulo: "Compare e conclua", explicacao: "Um quadrilátero se divide em 2 triângulos e soma 360°; o hexágono da figura se divide em 4 e soma 720°. O pentágono, com 5 lados, fica entre os dois: 360° + 180° = 540°. Essa é a soma dos seus ângulos internos.", expressao: "Alternativa B — 540°", foco: "540°", final: true, answer: "540°"},
      ],
    },
    "geo-71": {
      guiaRevisado: "item13AnguloInternoRegular",
      passosResolucao: [
        {titulo: "Divida o hexágono em triângulos", explicacao: "O hexágono tem 6 lados. Imagine todas as diagonais que saem de um mesmo vértice, isto é, os segmentos que ligam esse canto aos que não são vizinhos dele. Elas dividem o hexágono em triângulos, e cada triângulo tem um lado do hexágono em frente ao vértice escolhido. Os 2 lados que tocam esse vértice não ficam em frente a ele; por isso, descontamos 2.", expressao: "6 − 2 = 4 triângulos", foco: "6"},
        {titulo: "Some os ângulos dos triângulos", explicacao: "Em cada triângulo, os ângulos internos somam 180°. Juntos, os 4 triângulos reúnem exatamente os ângulos internos do hexágono, sem sobra nem repetição. Assim, encontramos a soma S que aparece na figura.", expressao: "S = 4 · 180° = 720°", foco: "4 · 180°"},
        {titulo: "Reparta a soma entre os ângulos", explicacao: "O hexágono é regular: todos os seus lados têm a mesma medida, e todos os seus ângulos também. Como os 6 ângulos internos são iguais e somam 720°, divida essa soma por 6 para achar um deles.", expressao: "720° ÷ 6 = 120°", foco: "720°"},
        {titulo: "Confira por outro caminho", explicacao: "Quem anda pelo contorno gira o mesmo tanto em cada canto, até completar uma volta: 360° ÷ 6 = 60°. Esse giro é o ângulo externo, que forma 180° com o interno: 60° + 120° = 180°. Cada ângulo interno mede 120°.", expressao: "Alternativa C — 120°", foco: "120°", final: true, answer: "120°"},
      ],
    },
    "geo-72": {
      guiaRevisado: "item13DiagonaisPoligono",
      passosResolucao: [
        {titulo: "Conte as diagonais de um vértice", explicacao: "Uma diagonal liga dois vértices que não são vizinhos. A figura mostra um triângulo. Imagine, no lugar dele, um pentágono, que tem 5 lados e 5 vértices, e escolha um desses cantos. Dele não sai diagonal para ele mesmo nem para os 2 vizinhos, porque a ligação com cada vizinho já é um lado. Dos 5 vértices, descontamos esses 3.", expressao: "5 − 3 = 2 por vértice", foco: "por vértice"},
        {titulo: "Faça a contagem em todos os vértices", explicacao: "O mesmo acontece em cada um dos 5 vértices: de todos eles saem 2 diagonais. Somando o que sai de cada vértice, a contagem chega a 10.", expressao: "5 · 2 = 10 na contagem", foco: "10 na contagem"},
        {titulo: "Desconte as repetições", explicacao: "Cada diagonal tem duas pontas, então foi contada duas vezes: uma em cada vértice que ela liga. O número verdadeiro de diagonais, que chamaremos de D, é a metade da contagem.", expressao: "D = 10 ÷ 2 = 5", foco: "10 ÷ 2"},
        {titulo: "Reconte sem repetir", explicacao: "Percorra os vértices em ordem e anote só as diagonais novas: 2 no primeiro, 2 no segundo, 1 no terceiro, pois a outra já saiu do primeiro, e nenhuma nos dois últimos. São 2 + 2 + 1 = 5. O pentágono tem 5 diagonais.", expressao: "Alternativa B — 5", foco: "5", final: true, answer: "5"},
      ],
    },
    "geo-74": {
      guiaRevisado: "item13AnguloExternoRegular",
      passosResolucao: [
        {titulo: "Descubra a soma dos ângulos externos", explicacao: "A figura mostra um hexágono. Imagine, no lugar dele, um octógono regular e caminhe pelo seu contorno. Em cada canto, precisa girar para seguir pelo próximo lado, e a medida desse giro é o ângulo externo. Os giros são todos para o mesmo lado. Quando você volta ao ponto de partida, olhando para a direção em que começou, completou uma volta inteira, ou seja, 360°.", expressao: "soma dos externos = 360°", foco: "360°"},
        {titulo: "Reparta a volta entre os cantos", explicacao: "O octógono tem 8 lados e, portanto, 8 cantos. Como ele é regular, isto é, tem todos os lados iguais e todos os ângulos iguais, os 8 giros também são iguais. Divida a volta por 8.", expressao: "360° ÷ 8 = 45°", foco: "360°"},
        {titulo: "Confira a volta e conclua", explicacao: "Oito giros de 45° completam a volta: 8 · 45° = 360°. Portanto, cada ângulo externo do octógono regular mede 45°.", expressao: "Alternativa B — 45°", foco: "45°", final: true, answer: "45°"},
      ],
    },
    "geo-77": {
      guiaRevisado: "item13SomaAngulosInternos",
      passosResolucao: [
        {titulo: "Relacione a soma com os lados", explicacao: "Chame de n o número de lados. Em um polígono convexo, isto é, sem cantos voltados para dentro, trace de um vértice todas as diagonais, os segmentos que o ligam aos vértices não vizinhos. Formam-se triângulos, cada um com um lado do polígono em frente ao vértice escolhido. Como os 2 lados que tocam esse vértice não entram, são n − 2 triângulos. Cada um soma 180°, e juntos eles somam os 1260° do enunciado.", expressao: "(n − 2) · 180° = 1260°", foco: "1260°"},
        {titulo: "Descubra quantos triângulos há", explicacao: "Para saber quantas vezes 180° cabe em 1260°, divida os dois lados da igualdade por 180°. O resultado é o número de triângulos, que ainda não é o número de lados.", expressao: "n − 2 = 1260° ÷ 180° = 7", foco: "1260°"},
        {titulo: "Passe de triângulos para lados", explicacao: "O número de triângulos tem 2 unidades a menos que o número de lados. Some 2 aos dois lados da igualdade para voltar ao número de lados.", expressao: "n = 7 + 2 = 9", foco: "7"},
        {titulo: "Confira a soma e conclua", explicacao: "Um polígono de 9 lados se divide em 9 − 2 = 7 triângulos, e 7 · 180° = 1260°, como diz o enunciado. A alternativa com 7 indica os triângulos, não os lados. O polígono possui 9 lados.", expressao: "Alternativa C — 9", foco: "9", final: true, answer: "9"},
      ],
    },
    "geo-78": {
      guiaRevisado: "item13AnguloExternoRegular",
      passosResolucao: [
        {titulo: "Monte a volta com os ângulos externos", explicacao: "Imagine uma caminhada pelo contorno do polígono. O ângulo externo é o quanto você gira em cada canto para seguir pelo próximo lado. Ao voltar ao início, na mesma direção da partida, você completou uma volta de 360°. No polígono regular, todos os giros são iguais. Chamando de n o número de lados, são n cantos e n giros de 30°.", expressao: "n · 30° = 360°", foco: "30°"},
        {titulo: "Descubra quantos giros há na volta", explicacao: "Precisamos saber quantas vezes 30° cabe em 360°. Divida os dois lados da igualdade por 30°.", expressao: "n = 360° ÷ 30° = 12", foco: "360° ÷ 30°"},
        {titulo: "Confira a volta e conclua", explicacao: "Com 12 giros de 30°, a volta se completa: 12 · 30° = 360°. Como há um giro por canto e o número de cantos é igual ao de lados, o polígono tem 12 lados.", expressao: "Alternativa B — 12", foco: "12", final: true, answer: "12"},
      ],
    },
    "geo-79": {
      guiaRevisado: "item13DiagonaisPoligono",
      passosResolucao: [
        {titulo: "Conte as diagonais de um vértice", explicacao: "Chame de n o número de lados, que é igual ao número de vértices. Uma diagonal liga dois vértices não vizinhos. Por isso, de um vértice não sai diagonal para ele mesmo nem para os seus 2 vizinhos. Dos n vértices, sobram n − 3 para ligar.", expressao: "de cada vértice saem n − 3", foco: "de cada vértice"},
        {titulo: "Use as 20 diagonais do enunciado", explicacao: "Se contarmos o que sai de todos os n vértices, obtemos n · (n − 3). Nessa contagem, cada diagonal aparece duas vezes, uma em cada ponta. Então, o resultado deve ser o dobro de 20.", expressao: "n · (n − 3) = 2 · 20 = 40", foco: "20"},
        {titulo: "Procure dois números com diferença 3", explicacao: "Os números n e n − 3 têm diferença 3, e o produto deles precisa ser 40. Teste: 7 · 4 = 28 é pouco, 8 · 5 = 40 serve e 9 · 6 = 54 já passa. Quando n aumenta, os dois números aumentam e o produto também. Por isso, nenhum valor menor ou maior que 8 daria 40.", expressao: "8 · 5 = 40, então n = 8", foco: "8 · 5 = 40"},
        {titulo: "Confira as diagonais e conclua", explicacao: "Em um polígono de 8 lados, saem 8 − 3 = 5 diagonais de cada vértice. A contagem dá 8 · 5 = 40, e a metade é 20, exatamente o total informado. O polígono tem 8 lados.", expressao: "Alternativa B — 8", foco: "8", final: true, answer: "8"},
      ],
    },
    "geo-80": {
      guiaRevisado: "item13AnguloInternoRegular",
      passosResolucao: [
        {titulo: "Encontre o ângulo externo", explicacao: "Prolongue um lado do polígono em linha reta a partir de um vértice. O ângulo entre esse prolongamento e o lado seguinte é o ângulo externo. Ele fica encostado no ângulo interno, e os dois juntos formam um ângulo de meia-volta, que mede 180°. Para achar o externo, tire 150° de 180°.", expressao: "externo = 180° − 150° = 30°", foco: "150°"},
        {titulo: "Monte a volta com os ângulos externos", explicacao: "Quem caminha pelo contorno gira, em cada canto, a medida do ângulo externo. Ao voltar ao início, na mesma direção da partida, completou 360°. Como o polígono é regular, os ângulos são todos iguais e cada giro mede 30°. Chame de n o número de lados, que é também o número de giros.", expressao: "n · 30° = 360°", foco: "360°"},
        {titulo: "Descubra quantos giros há na volta", explicacao: "Divida os dois lados da igualdade por 30° para saber quantos giros de 30° completam 360°.", expressao: "n = 360° ÷ 30° = 12", foco: "360° ÷ 30°"},
        {titulo: "Confira a soma interna e conclua", explicacao: "Doze ângulos de 150° somam 12 · 150° = 1.800°. Dividindo o polígono em triângulos pelas diagonais de um vértice, são 12 − 2 = 10 triângulos, e 10 · 180° também dá 1.800°. O polígono possui 12 lados.", expressao: "Alternativa B — 12", foco: "12", final: true, answer: "12"},
      ],
    },
    "geo-material-72": {
      guiaRevisado: "item13AnguloCentralRegular",
      passosResolucao: [
        {titulo: "Observe os ângulos em volta do centro", explicacao: "O ângulo central tem o vértice no centro do polígono, e seus lados passam por dois vértices vizinhos. Imagine o centro ligado aos 12 vértices: formam-se 12 triângulos. Como o polígono é regular, o centro está à mesma distância de todos os vértices e os lados são iguais. Então, os 12 triângulos têm as mesmas medidas, e os 12 ângulos centrais são iguais.", expressao: "12 ângulos centrais iguais", foco: "12"},
        {titulo: "Reparta a volta em 12 partes", explicacao: "Lado a lado, os ângulos centrais dão a volta completa em torno do centro, que mede 360°. Divida essa volta em 12 partes iguais para encontrar x.", expressao: "x = 360° ÷ 12 = 30°", foco: "12"},
        {titulo: "Confira a volta e conclua", explicacao: "Doze ângulos de 30° completam a volta: 12 · 30° = 360°. Portanto, o ângulo central desse polígono mede 30°.", expressao: "Alternativa B — 30°", foco: "30°", final: true, answer: "30°"},
      ],
    },
    "geo-material-73": {
      guiaRevisado: "item13AnguloCentralRegular",
      passosResolucao: [
        {titulo: "Observe os ângulos em volta do centro", explicacao: "Pentadecágono é o polígono de 15 lados, como mostra a figura. O ângulo central tem o vértice no centro, e seus lados passam por dois vértices vizinhos. Imagine o centro ligado aos 15 vértices: surgem 15 triângulos. Por ser regular, o polígono tem lados iguais e vértices à mesma distância do centro. Assim, os triângulos têm as mesmas medidas, e os ângulos centrais são iguais.", expressao: "15 ângulos centrais iguais", foco: "15"},
        {titulo: "Reparta a volta em 15 partes", explicacao: "Os 15 ângulos centrais, lado a lado, completam os 360° em torno do centro. Como são iguais, cada um é a volta dividida por 15.", expressao: "x = 360° ÷ 15 = 24°", foco: "15"},
        {titulo: "Confira a volta e conclua", explicacao: "Multiplicando de volta, 15 · 24° = 360°, a volta inteira em torno do centro. O ângulo central do pentadecágono regular mede 24°.", expressao: "Alternativa B — 24°", foco: "24°", final: true, answer: "24°"},
      ],
    },
    "geo-material-74": {
      guiaRevisado: "item13AnguloCentralRegular",
      passosResolucao: [
        {titulo: "Monte a volta com os ângulos centrais", explicacao: "O ângulo central tem o vértice no centro do polígono, e seus lados passam por dois vértices vizinhos. Por isso, há um ângulo central para cada lado. Ligando o centro aos vértices de um polígono regular, os triângulos formados têm as mesmas medidas; por isso, os ângulos centrais são todos iguais. Juntos, eles completam os 360° em torno do centro. Chamando de n o número de lados, temos n ângulos de 20°.", expressao: "n · 20° = 360°", foco: "20°"},
        {titulo: "Descubra quantos ângulos há na volta", explicacao: "Queremos saber quantas vezes 20° cabe em 360°. Divida os dois lados da igualdade por 20°.", expressao: "n = 360° ÷ 20° = 18", foco: "360° ÷ 20°"},
        {titulo: "Confira a volta e conclua", explicacao: "Com 18 ângulos de 20°, a volta se completa: 18 · 20° = 360°. O número 20 da última alternativa repete a medida do ângulo, mas não conta os lados. O polígono possui 18 lados.", expressao: "Alternativa C — 18", foco: "18", final: true, answer: "18"},
      ],
    },
    "geo-material-75": {
      guiaRevisado: "item13AnguloCentralRegular",
      passosResolucao: [
        {titulo: "Observe o triângulo do ângulo central", explicacao: "Na figura, o ângulo de 30° fica entre dois segmentos que vão do centro a dois vértices vizinhos. Com o lado do polígono que une esses vértices, eles formam um triângulo. Os três ângulos de um triângulo somam 180°; então, os dois ângulos que ficam junto ao lado do polígono somam 180° menos 30°.", expressao: "dois ângulos: 180° − 30° = 150°", foco: "30°"},
        {titulo: "Monte o ângulo interno x", explicacao: "Os segmentos que vão do centro aos vértices são iguais, porque o polígono é regular. Por isso, o triângulo é isósceles, isto é, tem dois lados iguais, e os ângulos em frente a esses lados também são iguais: são os dois que ficam junto ao lado do polígono. Ligando o centro a todos os vértices, aparecem vários triângulos com as mesmas medidas desse. Em cada vértice do polígono, encostam dois triângulos vizinhos, e cada um contribui com um desses ângulos. Assim, x é a soma de dois deles, que já calculamos.", expressao: "x = soma dos dois = 150°", foco: "150°"},
        {titulo: "Confira com o número de lados", explicacao: "Como 360° ÷ 30° = 12, o polígono tem 12 lados e se divide em 12 − 2 = 10 triângulos. As somas coincidem: 10 · 180° = 1.800° e 12 · 150° = 1.800°. Cada ângulo interno mede 150°.", expressao: "Alternativa C — 150°", foco: "150°", final: true, answer: "150°"},
      ],
    },
    "geo-material-76": {
      guiaRevisado: "item13SomaAngulosInternos",
      passosResolucao: [
        {titulo: "Divida o polígono em triângulos", explicacao: "Os ângulos internos de um triângulo somam 180°, e podemos dividir o polígono da figura em triângulos. Escolha um vértice e imagine todas as suas diagonais, que são os segmentos até os vértices não vizinhos. Cada triângulo formado tem, em frente ao vértice escolhido, um dos 18 lados do polígono. Só os 2 lados que tocam esse vértice não ficam em frente a ele; por isso, descontamos 2.", expressao: "18 − 2 = 16 triângulos", foco: "18"},
        {titulo: "Some os ângulos dos triângulos", explicacao: "As diagonais repartem os ângulos do polígono entre os 16 triângulos, sem sobra nem repetição. Então, a soma S é 16 vezes 180°. Para facilitar, faça 10 · 180° = 1.800° e 6 · 180° = 1.080° e depois some os dois resultados.", expressao: "S = 16 · 180° = 2.880°", foco: "16 · 180°"},
        {titulo: "Confira por outra divisão", explicacao: "Ligando um ponto de dentro do polígono aos 18 vértices, surgem 18 triângulos, que somam 18 · 180° = 3.240°. Os 360° em torno desse ponto não fazem parte dos ângulos do polígono; tirando-os, 3.240° − 360° = 2.880°. Os dois caminhos dão a mesma soma.", expressao: "Alternativa C — 2.880°", foco: "2.880°", final: true, answer: "2.880°"},
      ],
    },
    "geo-material-77": {
      guiaRevisado: "item13DiagonaisPoligono",
      passosResolucao: [
        {titulo: "Conte as diagonais de um vértice", explicacao: "Dodecágono é o polígono de 12 lados, como mostra a figura, e ele tem também 12 vértices. Uma diagonal liga dois vértices não vizinhos. Assim, de um vértice não sai diagonal para ele mesmo nem para os 2 vizinhos, porque a ligação com cada vizinho já é um lado. Descontamos esses 3 vértices.", expressao: "12 − 3 = 9 por vértice", foco: "12"},
        {titulo: "Faça a contagem em todos os vértices", explicacao: "De cada um dos 12 vértices saem 9 diagonais. Multiplique para contar o que sai de todos eles.", expressao: "12 · 9 = 108 na contagem", foco: "12"},
        {titulo: "Desconte as repetições", explicacao: "Cada diagonal foi contada duas vezes, uma em cada vértice que ela liga. Por isso, o total de diagonais, que chamaremos de D, é a metade de 108.", expressao: "D = 108 ÷ 2 = 54", foco: "108"},
        {titulo: "Confira por outra contagem", explicacao: "Cada um dos 12 vértices pode ser ligado aos outros 11. Como cada ligação aparece duas vezes, há 12 · 11 ÷ 2 = 66 segmentos. Desses, 12 são os lados do polígono, e 66 − 12 = 54. O dodecágono possui 54 diagonais.", expressao: "Alternativa C — 54", foco: "54", final: true, answer: "54"},
      ],
    },
    "geo-material-78": {
      guiaRevisado: "item13DiagonaisPoligono",
      passosResolucao: [
        {titulo: "Conte as diagonais de um vértice", explicacao: "Chame de n o número de lados; o polígono tem também n vértices. Como uma diagonal liga vértices não vizinhos, de cada vértice não sai diagonal para ele mesmo nem para os 2 que estão ao seu lado. Restam n − 3 vértices para ligar.", expressao: "de cada vértice saem n − 3", foco: "de cada vértice"},
        {titulo: "Use as 35 diagonais do enunciado", explicacao: "Contando o que sai dos n vértices, chegamos a n · (n − 3). Mas cada diagonal tem duas pontas e entra nessa contagem duas vezes. Logo, o resultado é o dobro de 35.", expressao: "n · (n − 3) = 2 · 35 = 70", foco: "35"},
        {titulo: "Procure dois números com diferença 3", explicacao: "Precisamos de dois números com diferença 3 e produto 70, sendo n o maior deles. Teste: 9 · 6 = 54 é pouco, 10 · 7 = 70 serve e 11 · 8 = 88 já passa. Se n aumenta, n − 3 também aumenta, e o produto fica sempre maior. Então, só n = 10 dá exatamente 70.", expressao: "10 · 7 = 70, então n = 10", foco: "10 · 7 = 70"},
        {titulo: "Confira as diagonais e conclua", explicacao: "Com 10 lados, saem 10 − 3 = 7 diagonais de cada vértice. São 10 · 7 = 70 na contagem e 70 ÷ 2 = 35 diagonais diferentes, como informa o enunciado. O polígono tem 10 lados.", expressao: "Alternativa C — 10", foco: "10", final: true, answer: "10"},
      ],
    },
    "geo-calc-61": {
      guiaRevisado: "item13SomaAngulosInternos",
      passosResolucao: [
        {titulo: "Divida o polígono em triângulos", explicacao: "Sabemos que os ângulos internos de um triângulo somam 180°. Então, escolha um vértice do polígono da figura e imagine as diagonais que saem dele, isto é, os segmentos até os vértices não vizinhos. Cada triângulo formado tem, em frente ao vértice escolhido, um dos 5 lados do polígono. Os 2 lados que tocam esse vértice não ficam em frente a ele; por isso, descontamos 2.", expressao: "5 − 2 = 3 triângulos", foco: "5"},
        {titulo: "Some os ângulos dos triângulos", explicacao: "Os ângulos dos 3 triângulos, reunidos, formam exatamente os ângulos internos do polígono, sem sobra nem repetição. A soma S é, portanto, 3 vezes 180°.", expressao: "S = 3 · 180° = 540°", foco: "3 · 180°"},
        {titulo: "Confira por outra divisão", explicacao: "Ligando um ponto de dentro do polígono aos 5 vértices, surgem 5 triângulos, que somam 5 · 180° = 900°. Esse valor inclui os 360° em torno desse ponto, que não são ângulos do polígono. Tirando-os, 900° − 360° = 540°, a mesma soma.", expressao: "Alternativa A — 540°", foco: "540°", final: true, answer: "540°"},
      ],
    },
    "geo-calc-62": {
      guiaRevisado: "item13SomaAngulosInternos",
      passosResolucao: [
        {titulo: "Divida o polígono em triângulos", explicacao: "Em todo triângulo, os ângulos internos somam 180°. Para aproveitar isso, escolha um vértice do polígono da figura e imagine suas diagonais, os segmentos que o ligam aos vértices não vizinhos. Cada triângulo formado tem um dos 6 lados do polígono em frente ao vértice escolhido. Como 2 lados tocam esse vértice, eles não ficam em frente a ele e são descontados.", expressao: "6 − 2 = 4 triângulos", foco: "6"},
        {titulo: "Some os ângulos dos triângulos", explicacao: "As diagonais apenas repartem os ângulos do polígono entre os 4 triângulos. Por isso, a soma S dos ângulos internos é 4 vezes 180°.", expressao: "S = 4 · 180° = 720°", foco: "4 · 180°"},
        {titulo: "Confira por outra divisão", explicacao: "Se ligarmos um ponto de dentro do polígono aos 6 vértices, teremos 6 triângulos e 6 · 180° = 1080°. Nesse total entram os 360° em torno desse ponto, que não pertencem aos ângulos do polígono. Sem eles, 1080° − 360° = 720°, o mesmo resultado.", expressao: "Alternativa B — 720°", foco: "720°", final: true, answer: "720°"},
      ],
    },
    "geo-calc-63": {
      guiaRevisado: "item13SomaAngulosInternos",
      passosResolucao: [
        {titulo: "Divida o polígono em triângulos", explicacao: "A soma dos ângulos internos de um triângulo é 180°, e o polígono da figura pode ser dividido em triângulos. De um de seus vértices, imagine todas as diagonais, que são os segmentos até os vértices não vizinhos. Em frente ao vértice escolhido, cada triângulo tem um dos 7 lados do polígono. Só não contam os 2 lados que tocam esse vértice.", expressao: "7 − 2 = 5 triângulos", foco: "7"},
        {titulo: "Some os ângulos dos triângulos", explicacao: "Juntando os ângulos dos 5 triângulos, recompomos todos os ângulos internos do polígono, sem repetir nenhuma parte. Então, a soma S é 5 vezes 180°.", expressao: "S = 5 · 180° = 900°", foco: "5 · 180°"},
        {titulo: "Confira por outra divisão", explicacao: "Com um ponto de dentro do polígono ligado aos 7 vértices, há 7 triângulos, que somam 7 · 180° = 1260°. Esse total inclui a volta de 360° em torno desse ponto, que não faz parte dos ângulos do polígono. Sem ela, 1260° − 360° = 900°, como antes.", expressao: "Alternativa C — 900°", foco: "900°", final: true, answer: "900°"},
      ],
    },
    "geo-calc-64": {
      guiaRevisado: "item13SomaAngulosInternos",
      passosResolucao: [
        {titulo: "Divida o polígono em triângulos", explicacao: "Os três ângulos internos de um triângulo somam 180°. Escolha um vértice do polígono da figura e imagine as diagonais que partem dele, ligando-o aos vértices não vizinhos. O polígono fica dividido em triângulos, e cada um tem um dos 8 lados em frente ao vértice escolhido. Os 2 lados que tocam esse vértice ficam de fora da conta.", expressao: "8 − 2 = 6 triângulos", foco: "8"},
        {titulo: "Some os ângulos dos triângulos", explicacao: "Cada ângulo do polígono está inteiro em um triângulo ou repartido entre triângulos, sem sobra nem repetição. Assim, a soma S é igual à dos 6 triângulos juntos: 6 vezes 180°.", expressao: "S = 6 · 180° = 1080°", foco: "6 · 180°"},
        {titulo: "Confira por outra divisão", explicacao: "Ligando um ponto de dentro do polígono aos 8 vértices, formam-se 8 triângulos, com soma 8 · 180° = 1440°. É preciso tirar os 360° em torno desse ponto, que não são ângulos do polígono: 1440° − 360° = 1080°, a mesma soma.", expressao: "Alternativa D — 1080°", foco: "1080°", final: true, answer: "1080°"},
      ],
    },
    "geo-calc-65": {
      guiaRevisado: "item13AnguloExternoRegular",
      passosResolucao: [
        {titulo: "Descubra a soma dos ângulos externos", explicacao: "Imagine que você caminha pelo contorno do polígono. Em cada canto, gira para seguir pelo próximo lado; a medida desse giro é o ângulo externo. Todos os giros são para o mesmo lado. Ao chegar ao ponto de partida e voltar à direção inicial, você completou uma volta inteira, de 360°.", expressao: "soma dos externos = 360°", foco: "360°"},
        {titulo: "Reparta a volta entre os 5 cantos", explicacao: "O polígono de 5 lados tem 5 cantos. Por ser regular, ele tem todos os ângulos iguais, e os 5 giros também são iguais. Cada giro x é a volta dividida por 5.", expressao: "x = 360° ÷ 5 = 72°", foco: "5"},
        {titulo: "Confira a volta e conclua", explicacao: "Cinco giros de 72° completam a volta: 5 · 72° = 360°. Já 108° é o ângulo interno, que forma 180° com o externo. Cada ângulo externo mede 72°.", expressao: "Alternativa A — 72°", foco: "72°", final: true, answer: "72°"},
      ],
    },
    "geo-calc-66": {
      guiaRevisado: "item13AnguloExternoRegular",
      passosResolucao: [
        {titulo: "Descubra a soma dos ângulos externos", explicacao: "Pense em uma formiga que anda pelo contorno do polígono. No fim de cada lado, ela gira para entrar no lado seguinte, e esse giro é o ângulo externo. Ela gira sempre para o mesmo lado. Quando volta ao início e fica de novo na direção da partida, deu uma volta completa, de 360°.", expressao: "soma dos externos = 360°", foco: "360°"},
        {titulo: "Reparta a volta entre os 6 cantos", explicacao: "São 6 lados e, portanto, 6 cantos com um giro em cada um. Como o polígono é regular, seus ângulos são todos iguais, e os giros também. Divida 360° por 6 para encontrar x.", expressao: "x = 360° ÷ 6 = 60°", foco: "6"},
        {titulo: "Confira a volta e conclua", explicacao: "Seis giros de 60° formam a volta inteira: 6 · 60° = 360°. A medida de 120° é a do ângulo interno, pois 180° − 60° = 120°. Cada ângulo externo mede 60°.", expressao: "Alternativa B — 60°", foco: "60°", final: true, answer: "60°"},
      ],
    },
    "geo-calc-67": {
      guiaRevisado: "item13AnguloExternoRegular",
      passosResolucao: [
        {titulo: "Descubra a soma dos ângulos externos", explicacao: "Imagine um carrinho que percorre o contorno do polígono. Em cada canto, ele vira para seguir pelo próximo lado, e o quanto ele vira é o ângulo externo. O carrinho vira sempre para o mesmo lado. Ao terminar o percurso, apontando para a direção em que começou, ele virou 360° no total, que é uma volta completa.", expressao: "soma dos externos = 360°", foco: "360°"},
        {titulo: "Reparta a volta entre os 8 cantos", explicacao: "Com 8 lados, o polígono tem 8 cantos. Ele é regular, ou seja, tem lados iguais e ângulos iguais; por isso, o carrinho vira a mesma medida x em todos os cantos. Divida a volta por 8.", expressao: "x = 360° ÷ 8 = 45°", foco: "8"},
        {titulo: "Confira a volta e conclua", explicacao: "Juntando os 8 cantos, 8 · 45° = 360°, a volta completa. O valor 135° corresponde ao ângulo interno, porque 135° + 45° = 180°. Cada ângulo externo mede 45°.", expressao: "Alternativa C — 45°", foco: "45°", final: true, answer: "45°"},
      ],
    },
    "geo-calc-68": {
      guiaRevisado: "item13AnguloExternoRegular",
      passosResolucao: [
        {titulo: "Descubra a soma dos ângulos externos", explicacao: "Imagine-se andando pelo contorno do polígono. Para passar de um lado ao próximo, você gira no canto, e a medida desse giro é o ângulo externo. Os giros são sempre para o mesmo lado. No fim do percurso, de volta à posição e à direção do começo, os giros somam uma volta completa: 360°.", expressao: "soma dos externos = 360°", foco: "360°"},
        {titulo: "Reparta a volta entre os 10 cantos", explicacao: "O polígono tem 10 lados e 10 cantos. Sendo regular, tem todos os ângulos iguais, e os 10 giros medem o mesmo valor x. Basta dividir a volta por 10.", expressao: "x = 360° ÷ 10 = 36°", foco: "10"},
        {titulo: "Confira a volta e conclua", explicacao: "Dez giros de 36° somam 10 · 36° = 360°, uma volta. Não confunda com 144°, que é o ângulo interno: 180° − 36° = 144°. Cada ângulo externo mede 36°.", expressao: "Alternativa D — 36°", foco: "36°", final: true, answer: "36°"},
      ],
    },
    "geo-calc-69": {
      guiaRevisado: "item13AnguloInternoRegular",
      passosResolucao: [
        {titulo: "Calcule primeiro o ângulo externo", explicacao: "Imagine que você caminha pelo contorno do polígono e gira em cada canto para seguir pelo próximo lado. Esse giro é o ângulo externo. Ao voltar ao início, na mesma direção da partida, você girou 360° ao todo. São 5 cantos e, como o polígono é regular, os giros são iguais. Divida a volta por 5.", expressao: "externo = 360° ÷ 5 = 72°", foco: "5"},
        {titulo: "Passe do externo para o interno", explicacao: "O giro é medido a partir do prolongamento do lado por onde você vinha. Por isso, em cada canto, o ângulo externo e o interno ficam lado a lado sobre uma linha reta e somam 180°. Para achar o interno x, tire 72° de 180°.", expressao: "x = 180° − 72° = 108°", foco: "180° − 72°"},
        {titulo: "Confira a soma e conclua", explicacao: "As diagonais de um vértice dividem o polígono em 5 − 2 = 3 triângulos, e 3 · 180° = 540°. Os 5 ângulos de 108° dão o mesmo total: 5 · 108° = 540°. Cada ângulo interno mede 108°; 72° é o externo.", expressao: "Alternativa A — 108°", foco: "108°", final: true, answer: "108°"},
      ],
    },
    "geo-calc-70": {
      guiaRevisado: "item13AnguloInternoRegular",
      passosResolucao: [
        {titulo: "Calcule primeiro o ângulo externo", explicacao: "Pense em uma formiga que percorre o contorno do polígono. Em cada canto, ela gira para entrar no lado seguinte, e a medida do giro é o ângulo externo. Quando termina o percurso e retoma a direção inicial, ela girou 360° ao todo. O polígono regular tem ângulos iguais, então os 6 giros são iguais. Divida 360° por 6.", expressao: "externo = 360° ÷ 6 = 60°", foco: "6"},
        {titulo: "Passe do externo para o interno", explicacao: "Prolongue em linha reta o lado por onde a formiga chega ao canto. O ângulo externo fica entre esse prolongamento e o próximo lado, encostado no ângulo interno. Juntos, os dois formam um ângulo de meia-volta, de 180°. Então, x é o que falta a 60° para completar 180°.", expressao: "x = 180° − 60° = 120°", foco: "180° − 60°"},
        {titulo: "Confira a soma e conclua", explicacao: "Os 6 ângulos juntos somam 6 · 120° = 720°. Dividindo o polígono pelas diagonais de um vértice, são 6 − 2 = 4 triângulos, e 4 · 180° = 720°, o mesmo total. Cada ângulo interno mede 120°; 60° é o externo.", expressao: "Alternativa B — 120°", foco: "120°", final: true, answer: "120°"},
      ],
    },
    "geo-calc-71": {
      guiaRevisado: "item13AnguloInternoRegular",
      passosResolucao: [
        {titulo: "Calcule primeiro o ângulo externo", explicacao: "Imagine um carrinho que anda pelo contorno do polígono e vira em cada canto para seguir pelo próximo lado. O quanto ele vira é o ângulo externo. No fim do percurso, de novo na direção inicial, ele virou 360° ao todo. O polígono é regular, com ângulos iguais; logo, ele vira a mesma medida nos 8 cantos. Divida 360° por 8.", expressao: "externo = 360° ÷ 8 = 45°", foco: "8"},
        {titulo: "Passe do externo para o interno", explicacao: "Se o carrinho seguisse em frente no canto, andaria pelo prolongamento do lado. O ângulo externo vai desse prolongamento até o próximo lado, e o interno completa a linha reta. Por isso, os dois somam 180°. Tire 45° de 180° para achar x.", expressao: "x = 180° − 45° = 135°", foco: "180° − 45°"},
        {titulo: "Confira a soma e conclua", explicacao: "Um polígono de 8 lados se divide em 8 − 2 = 6 triângulos pelas diagonais de um vértice, e 6 · 180° = 1080°. Com os 8 ângulos encontrados, 8 · 135° = 1080°. As somas coincidem: cada ângulo interno mede 135°, e 45° é o externo.", expressao: "Alternativa C — 135°", foco: "135°", final: true, answer: "135°"},
      ],
    },
    "geo-calc-72": {
      guiaRevisado: "item13AnguloInternoRegular",
      passosResolucao: [
        {titulo: "Calcule primeiro o ângulo externo", explicacao: "Imagine-se andando pelo contorno do polígono. Em cada canto, você gira para seguir pelo próximo lado, e esse giro é o ângulo externo. De volta ao começo e à direção inicial, você completou uma volta de 360°. Como o polígono é regular, os 10 ângulos são iguais, e os 10 giros também. Reparta a volta por 10.", expressao: "externo = 360° ÷ 10 = 36°", foco: "10"},
        {titulo: "Passe do externo para o interno", explicacao: "O ângulo externo fica entre o prolongamento de um lado e o lado seguinte. Encostado nele está o ângulo interno, e os dois juntos completam uma linha reta, ou seja, 180°. Para encontrar x, tire 36° de 180°.", expressao: "x = 180° − 36° = 144°", foco: "180° − 36°"},
        {titulo: "Confira a soma e conclua", explicacao: "Dez ângulos de 144° somam 10 · 144° = 1440°. Pelas diagonais de um vértice, o polígono se divide em 10 − 2 = 8 triângulos, e 8 · 180° = 1440° também. Cada ângulo interno mede 144°; 36° é o externo.", expressao: "Alternativa D — 144°", foco: "144°", final: true, answer: "144°"},
      ],
    },
    "geo-calc-73": {
      guiaRevisado: "item13DiagonaisPoligono",
      passosResolucao: [
        {titulo: "Conte as diagonais de um vértice", explicacao: "Diagonal é o segmento que liga dois vértices não vizinhos. O polígono de 5 lados tem 5 vértices. Escolha um deles: não há diagonal dele para ele mesmo nem para os 2 vizinhos, aos quais já está ligado por lados. Descontamos, então, 3 vértices.", expressao: "5 − 3 = 2 por vértice", foco: "5"},
        {titulo: "Faça a contagem em todos os vértices", explicacao: "Em cada um dos 5 vértices acontece o mesmo: saem 2 diagonais. Multiplique para reunir a contagem de todos.", expressao: "5 · 2 = 10 na contagem", foco: "5"},
        {titulo: "Desconte as repetições", explicacao: "Uma diagonal que liga dois vértices foi contada em um e depois no outro. Como todas aparecem duas vezes, o número D de diagonais é a metade de 10.", expressao: "D = 10 ÷ 2 = 5", foco: "10 ÷ 2"},
        {titulo: "Reconte sem repetir", explicacao: "Siga os vértices em ordem e conte só as diagonais novas: 2 no primeiro, 2 no segundo e 1 no terceiro, pois a outra já saiu do primeiro. Os dois últimos não trazem nenhuma nova: 2 + 2 + 1 = 5. O polígono possui 5 diagonais.", expressao: "Alternativa A — 5 diagonais", foco: "diagonais", final: true, answer: "5 diagonais"},
      ],
    },
    "geo-calc-74": {
      guiaRevisado: "item13DiagonaisPoligono",
      passosResolucao: [
        {titulo: "Conte as diagonais de um vértice", explicacao: "Uma diagonal liga dois vértices que não são vizinhos. No polígono de 6 lados há 6 vértices. De um vértice, não podemos traçar diagonal até ele mesmo nem até os 2 vizinhos, porque a ligação com cada vizinho já é um lado. Então, descontamos 3 vértices.", expressao: "6 − 3 = 3 por vértice", foco: "6"},
        {titulo: "Faça a contagem em todos os vértices", explicacao: "Como saem 3 diagonais de cada um dos 6 vértices, multiplicamos 6 por 3.", expressao: "6 · 3 = 18 na contagem", foco: "6"},
        {titulo: "Desconte as repetições", explicacao: "Toda diagonal tem duas pontas e, por isso, entrou na contagem duas vezes, uma em cada vértice. Para achar o número D de diagonais, contando cada uma só uma vez, divida 18 por 2.", expressao: "D = 18 ÷ 2 = 9", foco: "18 ÷ 2"},
        {titulo: "Reconte sem repetir", explicacao: "Conte em ordem só as diagonais novas: 3 + 3 + 2 + 1 = 9. O segundo vértice é vizinho do primeiro, por isso não repete nenhuma. A partir do terceiro, há sempre uma nova a menos, até não restar nenhuma. O polígono possui 9 diagonais.", expressao: "Alternativa B — 9 diagonais", foco: "9 diagonais", final: true, answer: "9 diagonais"},
      ],
    },
    "geo-calc-75": {
      guiaRevisado: "item13DiagonaisPoligono",
      passosResolucao: [
        {titulo: "Conte as diagonais de um vértice", explicacao: "As diagonais são os segmentos que ligam vértices não vizinhos. O polígono de 7 lados tem 7 vértices. A partir de um deles, ficam de fora o próprio vértice e os 2 vizinhos, que já estão ligados a ele pelos lados. Cada um dos outros vértices recebe uma diagonal.", expressao: "7 − 3 = 4 por vértice", foco: "7"},
        {titulo: "Faça a contagem em todos os vértices", explicacao: "Repetindo essa contagem nos 7 vértices, com 4 diagonais em cada um, o resultado é 7 vezes 4.", expressao: "7 · 4 = 28 na contagem", foco: "7"},
        {titulo: "Desconte as repetições", explicacao: "A mesma diagonal foi contada no vértice em que começa e no vértice em que termina. Assim, 28 é o dobro do número D de diagonais, e precisamos da metade.", expressao: "D = 28 ÷ 2 = 14", foco: "28 ÷ 2"},
        {titulo: "Reconte sem repetir", explicacao: "Anote, em ordem, só as diagonais novas: 4 + 4 + 3 + 2 + 1 = 14. As do segundo vértice são todas novas, porque ele é vizinho do primeiro. Depois, cada vértice traz uma nova a menos, até não restar nenhuma. O polígono possui 14 diagonais.", expressao: "Alternativa C — 14 diagonais", foco: "14 diagonais", final: true, answer: "14 diagonais"},
      ],
    },
    "geo-calc-76": {
      guiaRevisado: "item13DiagonaisPoligono",
      passosResolucao: [
        {titulo: "Conte as diagonais de um vértice", explicacao: "Chamamos de diagonal o segmento que une dois vértices não vizinhos. Este polígono tem 9 lados e 9 vértices. De um vértice não sai diagonal para ele próprio nem para os 2 vizinhos, pois os segmentos até os vizinhos já são lados. Retiramos, então, 3 dos 9 vértices.", expressao: "9 − 3 = 6 por vértice", foco: "9"},
        {titulo: "Faça a contagem em todos os vértices", explicacao: "Os 9 vértices estão na mesma situação, com 6 diagonais saindo de cada um. Multiplique 9 por 6.", expressao: "9 · 6 = 54 na contagem", foco: "9"},
        {titulo: "Desconte as repetições", explicacao: "Como cada diagonal liga dois vértices, ela foi contada nos dois. O valor 54 é, portanto, o dobro do número D de diagonais. Divida 54 por 2.", expressao: "D = 54 ÷ 2 = 27", foco: "54 ÷ 2"},
        {titulo: "Reconte sem repetir", explicacao: "Contando em ordem só as diagonais novas, 6 + 6 + 5 + 4 + 3 + 2 + 1 = 27. O segundo vértice não repete nenhuma, pois é vizinho do primeiro; do terceiro em diante, há uma nova a menos a cada vértice, até zerar. O polígono possui 27 diagonais.", expressao: "Alternativa D — 27 diagonais", foco: "27 diagonais", final: true, answer: "27 diagonais"},
      ],
    },
    "geo-calc-77": {
      guiaRevisado: "item13SomaAngulosInternos",
      passosResolucao: [
        {titulo: "Relacione a soma com os lados", explicacao: "Chame de n o número de lados. Se o polígono é convexo, ou seja, sem cantos voltados para dentro, as diagonais que ligam um vértice aos não vizinhos o dividem em triângulos. Cada triângulo tem, em frente ao vértice escolhido, um lado do polígono. Os 2 lados que tocam esse vértice ficam de fora; há, então, n − 2 triângulos, e cada um soma 180°. Juntos, eles formam a soma interna, de 1.260°.", expressao: "(n − 2) · 180° = 1.260°", foco: "1.260°"},
        {titulo: "Descubra quantos triângulos há", explicacao: "Divida os dois lados da igualdade por 180°. Como 7 · 180° = 1.260°, a soma interna corresponde a 7 triângulos.", expressao: "n − 2 = 1.260° ÷ 180° = 7", foco: "1.260°"},
        {titulo: "Passe de triângulos para lados", explicacao: "O polígono tem 2 lados a mais do que triângulos: são os lados que tocam o vértice escolhido. Some 2 aos dois lados da igualdade.", expressao: "n = 7 + 2 = 9", foco: "7"},
        {titulo: "Confira a soma e conclua", explicacao: "Com 9 lados, há 9 − 2 = 7 triângulos, que somam 7 · 180° = 1.260°. O polígono tem 9 lados.", expressao: "Alternativa A — 9 lados", foco: "9 lados", final: true, answer: "9 lados"},
      ],
    },
    "geo-calc-78": {
      guiaRevisado: "item13AnguloExternoRegular",
      passosResolucao: [
        {titulo: "Monte a volta com os ângulos externos", explicacao: "O ângulo externo mostra quanto gira, em cada canto, quem caminha pelo contorno e passa para o próximo lado. No fim do percurso, de volta à direção inicial, os giros completam 360°. Como o polígono é regular, todos medem 24°. Chame de n o número de lados, que é também o número de cantos e de giros.", expressao: "n · 24° = 360°", foco: "24°"},
        {titulo: "Descubra quantos giros há na volta", explicacao: "Divida os dois lados da igualdade por 24°. Para fazer a conta, observe que 10 giros dão 240° e faltam 120°, que são mais 5 giros de 24°.", expressao: "n = 360° ÷ 24° = 15", foco: "360° ÷ 24°"},
        {titulo: "Confira a volta e conclua", explicacao: "Com 15 giros, 15 · 24° = 360°, exatamente uma volta. O 24 que aparece na última alternativa é a medida do ângulo, não a quantidade de lados. O polígono regular tem 15 lados.", expressao: "Alternativa B — 15 lados", foco: "15 lados", final: true, answer: "15 lados"},
      ],
    },
    "geo-calc-79": {
      guiaRevisado: "item13AnguloInternoRegular",
      passosResolucao: [
        {titulo: "Encontre o ângulo externo", explicacao: "Quando prolongamos um lado do polígono, o ângulo entre o prolongamento e o lado seguinte é o ângulo externo. Ele e o ângulo interno ficam lado a lado sobre uma linha reta; por isso, somam 180°. O externo é o que falta a 156° para chegar a 180°.", expressao: "externo = 180° − 156° = 24°", foco: "156°"},
        {titulo: "Monte a volta com os ângulos externos", explicacao: "Imagine uma caminhada pelo contorno: em cada canto, você gira a medida do ângulo externo. Ao voltar ao início, na mesma direção da partida, completou 360°. No polígono regular, os ângulos são iguais, então cada giro mede 24°. Chame de n o número de lados, igual ao número de giros.", expressao: "n · 24° = 360°", foco: "360°"},
        {titulo: "Descubra quantos giros há na volta", explicacao: "Para saber quantos giros de 24° cabem na volta, divida os dois lados da igualdade por 24°.", expressao: "n = 360° ÷ 24° = 15", foco: "360° ÷ 24°"},
        {titulo: "Confira a soma interna e conclua", explicacao: "Quinze ângulos de 156° somam 15 · 156° = 2.340°. As diagonais de um vértice dividem o polígono em 15 − 2 = 13 triângulos, e 13 · 180° também dá 2.340°. O polígono regular tem 15 lados.", expressao: "Alternativa C — 15 lados", foco: "lados", final: true, answer: "15 lados"},
      ],
    },
    "geo-calc-80": {
      guiaRevisado: "item13DiagonaisPoligono",
      passosResolucao: [
        {titulo: "Conte as diagonais de um vértice", explicacao: "Chame de n o número de lados, que é também o número de vértices. As diagonais ligam vértices não vizinhos. Então, a partir de um vértice, não contamos ele mesmo nem os seus 2 vizinhos, aos quais já está ligado por lados. Ficam n − 3 diagonais.", expressao: "de cada vértice saem n − 3", foco: "de cada vértice"},
        {titulo: "Use as 35 diagonais do enunciado", explicacao: "Somando o que sai dos n vértices, a contagem é n · (n − 3). Ela inclui cada diagonal duas vezes, uma em cada vértice que a diagonal liga. Como há 35 diagonais, a contagem precisa dar o dobro disso.", expressao: "n · (n − 3) = 2 · 35 = 70", foco: "35"},
        {titulo: "Procure dois números com diferença 3", explicacao: "O número n e o número n − 3 têm diferença 3, e seu produto é 70. Experimente: 8 · 5 = 40, 9 · 6 = 54, 10 · 7 = 70 e 11 · 8 = 88. Os produtos crescem sempre que n cresce, porque os dois números ficam maiores. Por isso, 70 aparece uma única vez, com n igual a 10.", expressao: "10 · 7 = 70, então n = 10", foco: "10 · 7 = 70"},
        {titulo: "Confira as diagonais e conclua", explicacao: "De cada um dos 10 vértices saem 10 − 3 = 7 diagonais. A contagem dá 70, e a metade, 35, é o número de diagonais do enunciado. O polígono tem 10 lados.", expressao: "Alternativa D — 10 lados", foco: "10 lados", final: true, answer: "10 lados"},
      ],
    },
    // Item 14 — Conceitos — polígonos inscritos e circunscritos; ladrilhamento
    "geo-68": {
      guiaRevisado: "item14HexagonoInscrito",
      passosResolucao: [
        {titulo: "Identificar a medida pedida", explicacao: "A questão pede a medida de um lado do hexágono regular inscrito.", expressao: "medida de um lado do hexágono", foco: "lado"},
        {titulo: "Reconhecer os setores da circunferência", explicacao: "A regularidade divide a volta completa em seis ângulos centrais iguais.", expressao: "360° divididos em 6 ângulos iguais", foco: "6"},
        {titulo: "Determinar um ângulo central", explicacao: "Uma volta completa mede 360°; dividi-la igualmente em seis partes dá o ângulo de cada setor.", expressao: "360° ÷ 6 = 60°", foco: "60°"},
        {titulo: "Formar o triângulo central", explicacao: "Dois dos lados do triângulo são raios, e o ângulo entre eles é o ângulo central de 60°.", expressao: "dois raios; ângulo incluído = 60°", foco: "60°"},
        {titulo: "Relacionar raios e ângulos da base", explicacao: "Os dois raios formam lados iguais do triângulo; ângulos opostos a lados iguais têm a mesma medida.", expressao: "raios iguais ⇒ ângulos da base iguais", foco: "ângulos da base"},
        {titulo: "Encontrar a soma dos ângulos da base", explicacao: "Subtraia o ângulo central da soma dos ângulos internos do triângulo.", expressao: "180° − 60° = 120°", foco: "120°"},
        {titulo: "Determinar cada ângulo da base", explicacao: "Como os dois ângulos da base são iguais, divida a soma deles por dois.", expressao: "120° ÷ 2 = 60°", foco: "÷ 2"},
        {titulo: "Verificar a soma dos ângulos", explicacao: "Some as medidas dos três ângulos internos do triângulo.", expressao: "60° + 60° + 60° = 180°", foco: "60° + 60°"},
        {titulo: "Classificar o triângulo central", explicacao: "Os três ângulos do triângulo têm a mesma medida, portanto ele é equilátero.", expressao: "60° = 60° = 60° ⇒ triângulo equilátero", foco: "triângulo equilátero"},
        {titulo: "Relacionar os lados do triângulo", explicacao: "O raio e o lado do hexágono são dois lados do triângulo equilátero, portanto têm a mesma medida.", expressao: "lado do hexágono = raio", foco: "raio"},
        {titulo: "Indicar a alternativa correspondente", explicacao: "A alternativa correta expressa a relação demonstrada entre o lado e o raio.", expressao: "Alternativa B — Ao raio", foco: "Ao raio", final: true, answer: "Ao raio"},
      ],
    },
    // Item 15 — Cálculos — polígonos inscritos e circunscritos; ladrilhamento
    "geo-material-79": {
      guiaRevisado: "item15HexagonoInscrito",
      passosResolucao: [
        {titulo: "Identificar a medida pedida", explicacao: "É preciso encontrar a medida de cada lado do hexágono regular.", expressao: "medida de cada lado", foco: "lado"},
        {titulo: "Separar os dados da construção", explicacao: "O polígono tem seis lados iguais e está inscrito numa circunferência cujo raio mede 7 cm.", expressao: "hexágono regular; raio = 7 cm", foco: "7 cm"},
        {titulo: "Relacionar o ângulo central e os setores", explicacao: "Os seis ângulos centrais iguais completam a volta de 360°.", expressao: "360° ÷ 6 = 60°", foco: "60°"},
        {titulo: "Relacionar raios e ângulos da base", explicacao: "Os dois raios são lados iguais do triângulo; os ângulos opostos a lados iguais também são iguais.", expressao: "raios iguais ⇒ ângulos da base iguais", foco: "ângulos da base"},
        {titulo: "Encontrar a soma dos ângulos da base", explicacao: "Subtraia o ângulo central da soma dos ângulos internos do triângulo.", expressao: "180° − 60° = 120°", foco: "120°"},
        {titulo: "Determinar cada ângulo da base", explicacao: "Divida igualmente a soma encontrada entre os dois ângulos da base.", expressao: "120° ÷ 2 = 60°", foco: "÷ 2"},
        {titulo: "Verificar a soma dos ângulos", explicacao: "Some as medidas dos três ângulos internos do triângulo.", expressao: "60° + 60° + 60° = 180°", foco: "60° + 60°"},
        {titulo: "Classificar o triângulo central", explicacao: "Os três ângulos do triângulo têm a mesma medida, portanto ele é equilátero.", expressao: "60° = 60° = 60° ⇒ triângulo equilátero", foco: "triângulo equilátero"},
        {titulo: "Relacionar os lados do triângulo", explicacao: "O raio e o lado do hexágono são lados do triângulo equilátero, portanto têm a mesma medida.", expressao: "lado do hexágono = raio", foco: "raio"},
        {titulo: "Substituir o raio conhecido", explicacao: "Substitua o raio pelo valor fornecido no enunciado.", expressao: "lado = 7 cm", foco: "7 cm"},
        {titulo: "Indicar a alternativa correspondente", explicacao: "A alternativa B apresenta a medida obtida para cada lado.", expressao: "Alternativa B — 7 cm", foco: "7 cm", final: true, answer: "7 cm"},
      ],
    },
    // Item 16 — Conceitos — comprimento da circunferência e área do círculo
    "geo-86": {
      guiaRevisado: "item16AreaCirculo",
      passosResolucao: [
        {titulo: "Identificar o que a expressão deve calcular", explicacao: "A pergunta solicita a medida da superfície interna do círculo.", expressao: "área do círculo", foco: "área"},
        {titulo: "Distinguir superfície e contorno", explicacao: "Área mede uma superfície; o comprimento da circunferência mede apenas a borda.", expressao: "superfície ≠ contorno", foco: "contorno"},
        {titulo: "Interpretar o símbolo do raio", explicacao: "r representa a distância do centro à borda, e A representa a área.", expressao: "r = raio; A = área", foco: "raio"},
        {titulo: "Verificar a unidade correspondente", explicacao: "Uma área é medida em unidades quadradas, diferentemente de um comprimento.", expressao: "unidade de área = unidade²", foco: "unidade²"},
        {titulo: "Relacionar a área à dimensão do raio", explicacao: "A área cresce com o quadrado do raio; a relação deve representar uma superfície, não uma medida linear.", expressao: "raio elevado ao quadrado", foco: "quadrado"},
        {titulo: "Escrever a fórmula da área", explicacao: "A área é o produto de π pelo quadrado do raio.", expressao: "A = πr²", foco: "A = πr²"},
        {titulo: "Selecionar a expressão de área", explicacao: "Entre as opções, a expressão que contém π multiplicando r² é a fórmula da área.", expressao: "Alternativa B — πr²", foco: "πr²", final: true, answer: "πr²"},
      ],
    },
    // Item 17 — Cálculos — comprimento da circunferência e área do círculo
    "geo-92": {
      guiaRevisado: "item17AreaCirculo",
      passosResolucao: [
        {titulo: "Identificar a grandeza pedida", explicacao: "A questão pede a área, isto é, a superfície do círculo.", expressao: "área do círculo", foco: "área"},
        {titulo: "Registrar os dados conhecidos", explicacao: "O enunciado informa π = 3,14 e raio de 2 cm.", expressao: "π = 3,14; r = 2 cm", foco: "2 cm"},
        {titulo: "Escolher a relação de área", explicacao: "A área de um círculo é o produto de π pelo quadrado do raio.", expressao: "A = πr²", foco: "πr²"},
        {titulo: "Interpretar os símbolos", explicacao: "A representa área, r representa raio e π usa o valor fornecido.", expressao: "A = área; r = raio; π = 3,14", foco: "r = raio"},
        {titulo: "Substituir os dados na relação", explicacao: "Coloque π = 3,14 e r = 2 cm na fórmula.", expressao: "A = 3,14 × 2²", foco: "2²"},
        {titulo: "Calcular o quadrado do raio", explicacao: "Eleve 2 ao quadrado antes de fazer a multiplicação.", expressao: "2² = 4", foco: "2² = 4"},
        {titulo: "Multiplicar pelo valor de π", explicacao: "Multiplique 3,14 por 4 e mantenha a unidade de área.", expressao: "3,14 × 4 = 12,56 cm²", foco: "12,56"},
        {titulo: "Verificar a unidade da resposta", explicacao: "Centímetros quadrados são apropriados para uma área; não se trata do comprimento do contorno.", expressao: "cm² indica superfície", foco: "cm²"},
        {titulo: "Indicar a alternativa correspondente", explicacao: "A alternativa B coincide com a área calculada.", expressao: "Alternativa B — 12,56 cm²", foco: "12,56 cm²", final: true, answer: "12,56 cm²"},
      ],
    },
    "geo-calc-87": {
      guiaRevisado: "item17AreaCirculo",
      passosResolucao: [
        {titulo: "Identificar a grandeza pedida", explicacao: "É necessário determinar a área da superfície circular.", expressao: "área do círculo", foco: "área"},
        {titulo: "Ler o raio indicado", explicacao: "O raio da circunferência mede 3 cm; o valor fornecido para π é 3,14.", expressao: "π = 3,14; r = 3 cm", foco: "3 cm"},
        {titulo: "Escolher a relação de área", explicacao: "Para um círculo, multiplica-se π pelo quadrado do raio.", expressao: "A = πr²", foco: "πr²"},
        {titulo: "Interpretar os símbolos", explicacao: "A representa área, r é o raio e π tem o valor fornecido.", expressao: "A = área; r = raio; π = 3,14", foco: "r = raio"},
        {titulo: "Substituir os dados na relação", explicacao: "Use o valor de π e o raio indicado.", expressao: "A = 3,14 × 3²", foco: "3²"},
        {titulo: "Calcular o quadrado do raio", explicacao: "Eleve 3 ao quadrado.", expressao: "3² = 9", foco: "3² = 9"},
        {titulo: "Multiplicar pelo valor de π", explicacao: "Multiplique 3,14 por 9 e expresse o resultado em unidade quadrada.", expressao: "3,14 × 9 = 28,26 cm²", foco: "28,26"},
        {titulo: "Verificar a unidade da resposta", explicacao: "A unidade cm² confirma que o resultado é área.", expressao: "cm² indica superfície", foco: "cm²"},
        {titulo: "Indicar a alternativa correspondente", explicacao: "A alternativa C contém o valor da área calculada.", expressao: "Alternativa C — 28,26 cm²", foco: "28,26 cm²", final: true, answer: "28,26 cm²"},
      ],
    },
    "geo-calc-88": {
      guiaRevisado: "item17AreaCirculo",
      passosResolucao: [
        {titulo: "Identificar a grandeza pedida", explicacao: "A tarefa é obter a área do círculo.", expressao: "área do círculo", foco: "área"},
        {titulo: "Ler o raio indicado", explicacao: "O raio da circunferência mede 5 cm; o valor fornecido para π é 3,14.", expressao: "π = 3,14; r = 5 cm", foco: "5 cm"},
        {titulo: "Escolher a relação de área", explicacao: "A relação da área multiplica π pelo raio elevado ao quadrado.", expressao: "A = πr²", foco: "πr²"},
        {titulo: "Interpretar os símbolos", explicacao: "A é área, r é o raio e π vale 3,14 neste cálculo.", expressao: "A = área; r = raio; π = 3,14", foco: "r = raio"},
        {titulo: "Substituir os dados na relação", explicacao: "Insira 3,14 para π e 5 cm para r.", expressao: "A = 3,14 × 5²", foco: "5²"},
        {titulo: "Calcular o quadrado do raio", explicacao: "Eleve 5 ao quadrado.", expressao: "5² = 25", foco: "5² = 25"},
        {titulo: "Multiplicar pelo valor de π", explicacao: "Multiplique 3,14 por 25 e escreva o resultado em unidade quadrada.", expressao: "3,14 × 25 = 78,5 cm²", foco: "78,5"},
        {titulo: "Verificar a unidade da resposta", explicacao: "O uso de cm² é compatível com uma medida de área.", expressao: "cm² indica superfície", foco: "cm²"},
        {titulo: "Indicar a alternativa correspondente", explicacao: "A alternativa D corresponde à área calculada.", expressao: "Alternativa D — 78,5 cm²", foco: "78,5 cm²", final: true, answer: "78,5 cm²"},
      ],
    },
    "geo-calc-93": {
      guiaRevisado: "item17AreaCirculo",
      passosResolucao: [
        {titulo: "Identificar a grandeza pedida", explicacao: "A pergunta solicita a área da superfície circular.", expressao: "área do círculo", foco: "área"},
        {titulo: "Ler o raio indicado", explicacao: "O raio da circunferência mede 4 cm; o valor fornecido para π é 3,14.", expressao: "π = 3,14; r = 4 cm", foco: "4 cm"},
        {titulo: "Escolher a relação de área", explicacao: "A área de um círculo é calculada com o quadrado do raio multiplicado por π.", expressao: "A = πr²", foco: "πr²"},
        {titulo: "Interpretar os símbolos", explicacao: "A indica área, r indica raio e π assume o valor dado.", expressao: "A = área; r = raio; π = 3,14", foco: "r = raio"},
        {titulo: "Substituir os dados na relação", explicacao: "Insira o valor de π e o raio conhecido.", expressao: "A = 3,14 × 4²", foco: "4²"},
        {titulo: "Calcular o quadrado do raio", explicacao: "Eleve 4 ao quadrado.", expressao: "4² = 16", foco: "4² = 16"},
        {titulo: "Multiplicar pelo valor de π", explicacao: "Multiplique 3,14 por 16 e registre em unidade quadrada.", expressao: "3,14 × 16 = 50,24 cm²", foco: "50,24"},
        {titulo: "Verificar a unidade da resposta", explicacao: "A unidade ao quadrado é a unidade apropriada para área.", expressao: "cm² indica superfície", foco: "cm²"},
        {titulo: "Indicar a alternativa correspondente", explicacao: "A alternativa A apresenta o valor calculado.", expressao: "Alternativa A — 50,24 cm²", foco: "50,24 cm²", final: true, answer: "50,24 cm²"},
      ],
    },
    "geo-calc-94": {
      guiaRevisado: "item17AreaCirculo",
      passosResolucao: [
        {titulo: "Identificar a grandeza pedida", explicacao: "É preciso calcular a área do círculo.", expressao: "área do círculo", foco: "área"},
        {titulo: "Ler o raio indicado", explicacao: "O raio da circunferência mede 6 cm; o valor fornecido para π é 3,14.", expressao: "π = 3,14; r = 6 cm", foco: "6 cm"},
        {titulo: "Escolher a relação de área", explicacao: "A relação usa o quadrado do raio multiplicado por π.", expressao: "A = πr²", foco: "πr²"},
        {titulo: "Interpretar os símbolos", explicacao: "A significa área, r significa raio e π vale 3,14.", expressao: "A = área; r = raio; π = 3,14", foco: "r = raio"},
        {titulo: "Substituir os dados na relação", explicacao: "Substitua o raio e o valor indicado para π.", expressao: "A = 3,14 × 6²", foco: "6²"},
        {titulo: "Calcular o quadrado do raio", explicacao: "Eleve 6 ao quadrado.", expressao: "6² = 36", foco: "6² = 36"},
        {titulo: "Multiplicar pelo valor de π", explicacao: "Multiplique 3,14 por 36 e mantenha a unidade quadrada.", expressao: "3,14 × 36 = 113,04 cm²", foco: "113,04"},
        {titulo: "Verificar a unidade da resposta", explicacao: "A escrita em cm² confirma que o resultado expressa área.", expressao: "cm² indica superfície", foco: "cm²"},
        {titulo: "Indicar a alternativa correspondente", explicacao: "A alternativa B apresenta o valor calculado.", expressao: "Alternativa B — 113,04 cm²", foco: "113,04 cm²", final: true, answer: "113,04 cm²"},
      ],
    },
    "geo-calc-95": {
      guiaRevisado: "item17AreaCirculo",
      passosResolucao: [
        {titulo: "Identificar a grandeza pedida", explicacao: "A tarefa é calcular a área da superfície circular.", expressao: "área do círculo", foco: "área"},
        {titulo: "Ler o raio indicado", explicacao: "O raio da circunferência mede 8 cm; o valor fornecido para π é 3,14.", expressao: "π = 3,14; r = 8 cm", foco: "8 cm"},
        {titulo: "Escolher a relação de área", explicacao: "Para a área do círculo, multiplique π pelo quadrado do raio.", expressao: "A = πr²", foco: "πr²"},
        {titulo: "Interpretar os símbolos", explicacao: "A é área, r é raio e π assume o valor fornecido.", expressao: "A = área; r = raio; π = 3,14", foco: "r = raio"},
        {titulo: "Substituir os dados na relação", explicacao: "Substitua o raio e π na expressão da área.", expressao: "A = 3,14 × 8²", foco: "8²"},
        {titulo: "Calcular o quadrado do raio", explicacao: "Eleve 8 ao quadrado.", expressao: "8² = 64", foco: "8² = 64"},
        {titulo: "Multiplicar pelo valor de π", explicacao: "Multiplique 3,14 por 64 e escreva a unidade de área.", expressao: "3,14 × 64 = 200,96 cm²", foco: "200,96"},
        {titulo: "Verificar a unidade da resposta", explicacao: "A unidade cm² é adequada à grandeza área.", expressao: "cm² indica superfície", foco: "cm²"},
        {titulo: "Indicar a alternativa correspondente", explicacao: "A alternativa C coincide com o resultado calculado.", expressao: "Alternativa C — 200,96 cm²", foco: "200,96 cm²", final: true, answer: "200,96 cm²"},
      ],
    },
    "geo-calc-96": {
      guiaRevisado: "item17AreaCirculo",
      passosResolucao: [
        {titulo: "Identificar a grandeza pedida", explicacao: "A pergunta pede a medida da área do círculo.", expressao: "área do círculo", foco: "área"},
        {titulo: "Ler o raio indicado", explicacao: "O raio da circunferência mede 10 cm; o valor fornecido para π é 3,14.", expressao: "π = 3,14; r = 10 cm", foco: "10 cm"},
        {titulo: "Escolher a relação de área", explicacao: "A área é o produto de π pelo quadrado do raio.", expressao: "A = πr²", foco: "πr²"},
        {titulo: "Interpretar os símbolos", explicacao: "A representa área, r representa raio e π vale 3,14.", expressao: "A = área; r = raio; π = 3,14", foco: "r = raio"},
        {titulo: "Substituir os dados na relação", explicacao: "Insira o raio de 10 cm e o valor fornecido para π.", expressao: "A = 3,14 × 10²", foco: "10²"},
        {titulo: "Calcular o quadrado do raio", explicacao: "Eleve 10 ao quadrado.", expressao: "10² = 100", foco: "10² = 100"},
        {titulo: "Multiplicar pelo valor de π", explicacao: "Multiplique 3,14 por 100 e expresse o resultado em cm².", expressao: "3,14 × 100 = 314 cm²", foco: "314"},
        {titulo: "Verificar a unidade da resposta", explicacao: "A unidade quadrada confirma que o resultado é uma área.", expressao: "cm² indica superfície", foco: "cm²"},
        {titulo: "Indicar a alternativa correspondente", explicacao: "A alternativa D apresenta o valor calculado.", expressao: "Alternativa D — 314 cm²", foco: "314 cm²", final: true, answer: "314 cm²"},
      ],
    },
    // Item 18 — Conceitos — áreas de triângulos, quadriláteros e círculo
    "geo-6": {
      guiaRevisado: "item18AreaTriangulo",
      passosResolucao: [
        {titulo: "Identificar a grandeza pedida", explicacao: "A questão pede a expressão da área de um triângulo.", expressao: "área de um triângulo", foco: "área"},
        {titulo: "Construir o paralelogramo correspondente", explicacao: "Duas cópias congruentes do triângulo podem ser unidas para formar um paralelogramo.", expressao: "duas cópias congruentes → paralelogramo", foco: "paralelogramo"},
        {titulo: "Relacionar as áreas das figuras", explicacao: "Como o paralelogramo é composto por duas cópias iguais, cada triângulo ocupa metade de sua área.", expressao: "A_triângulo = A_paralelogramo ÷ 2", foco: "÷ 2"},
        {titulo: "Interpretar base e altura", explicacao: "A base é o lado escolhido e a altura correspondente é a distância perpendicular a essa base.", expressao: "altura ⟂ base", foco: "⟂"},
        {titulo: "Verificar a unidade resultante", explicacao: "Como a grandeza é área, a unidade deve estar ao quadrado.", expressao: "unidade²", foco: "unidade²"},
        {titulo: "Escrever a expressão da área", explicacao: "Como a área resulta do produto das dimensões perpendiculares, a expressão procurada é metade do produto base-altura.", expressao: "(base × altura) ÷ 2", foco: "(base × altura)"},
        {titulo: "Indicar a alternativa correspondente", explicacao: "A alternativa C expressa a relação demonstrada.", expressao: "Alternativa C — base × altura ÷ 2", foco: "base × altura ÷ 2", final: true, answer: "base × altura ÷ 2"},
      ],
    },
    "geo-46": {
      guiaRevisado: "item18AreaParalelogramo",
      passosResolucao: [
        {titulo: "Identificar a grandeza pedida", explicacao: "A questão pede a expressão da área do retângulo.", expressao: "área do retângulo", foco: "área"},
        {titulo: "Interpretar as dimensões nomeadas", explicacao: "b representa a base e h representa a altura do retângulo.", expressao: "b = base; h = altura", foco: "b = base"},
        {titulo: "Reconhecer a perpendicularidade", explicacao: "No retângulo, a altura forma 90° com a base.", expressao: "h ⟂ b", foco: "h ⟂ b"},
        {titulo: "Relacionar dimensões e superfície", explicacao: "A superfície pode ser organizada em fileiras e colunas de unidades quadradas, correspondentes às duas dimensões.", expressao: "fileiras e colunas de unidades quadradas", foco: "unidades quadradas"},
        {titulo: "Distinguir área de perímetro", explicacao: "A área conta a superfície coberta; somar os lados mediria o contorno.", expressao: "superfície ≠ contorno", foco: "contorno"},
        {titulo: "Escrever a relação da área", explicacao: "A área é o produto da base pela altura perpendicular.", expressao: "A = b × h", foco: "b × h"},
        {titulo: "Selecionar a expressão de área", explicacao: "Entre as opções, a expressão que multiplica b por h mede a superfície do retângulo.", expressao: "Alternativa C — b × h", foco: "b × h", final: true, answer: "b × h"},
      ],
    },
    "geo-47": {
      guiaRevisado: "item18AreaParalelogramo",
      passosResolucao: [
        {titulo: "Identificar a grandeza pedida", explicacao: "A pergunta solicita a expressão que calcula a área do paralelogramo.", expressao: "área do paralelogramo", foco: "área"},
        {titulo: "Identificar a base escolhida", explicacao: "A base é um dos lados paralelos que será usado na comparação.", expressao: "base do paralelogramo", foco: "base"},
        {titulo: "Identificar a altura correspondente", explicacao: "A altura é a distância perpendicular entre a base escolhida e o lado paralelo oposto.", expressao: "altura ⟂ base", foco: "altura"},
        {titulo: "Transformar a figura sem alterar a área", explicacao: "Um recorte pode ser deslocado para converter o paralelogramo num retângulo de mesma base e altura; esse retângulo equivalente tem dimensões base × altura.", expressao: "retângulo equivalente: base × altura", foco: "base × altura"},
        {titulo: "Aplicar a conservação da área", explicacao: "O recorte e o deslocamento conservam a superfície; como o retângulo equivalente tem área base × altura, o paralelogramo tem a mesma relação.", expressao: "A_paralelogramo = base × altura", foco: "A_paralelogramo"},
        {titulo: "Indicar a alternativa correspondente", explicacao: "A alternativa A apresenta a relação entre as dimensões perpendiculares que mede a área.", expressao: "Alternativa A — base × altura", foco: "base × altura", final: true, answer: "base × altura"},
      ],
    },
    // Item 19 — Cálculos — Áreas de triângulos, quadriláteros e círculo
    "geo-10": {
      guiaRevisado: "item19AreaTriangulo",
      passosResolucao: [
        {titulo: "Identifique o que se pede", explicacao: "A pergunta pede a medida da área do triângulo.", expressao: "A = ?", foco: "A"},
        {titulo: "Registre os dados da figura", explicacao: "O enunciado e a figura informam a medida da base e da altura perpendicular do triângulo.", expressao: "b = 12 cm,   h = 5 cm", foco: "12 cm"},
        {titulo: "Escreva a fórmula da área do triângulo", explicacao: "Como dois triângulos iguais formam um paralelogramo, a área do triângulo é metade do produto da base pela altura perpendicular.", expressao: "A = (b · h) ÷ 2", foco: "(b · h) ÷ 2"},
        {titulo: "Interprete os símbolos e as unidades", explicacao: "b representa a base e h a altura em centímetros, logo a área A sairá em centímetros quadrados (cm²).", expressao: "b, h em cm  →  A em cm²", foco: "cm²"},
        {titulo: "Substitua as medidas na fórmula", explicacao: "Troque b por 12 e h por 5 na expressão da área.", expressao: "A = (12 · 5) ÷ 2", foco: "5"},
        {titulo: "Multiplique a base pela altura", explicacao: "Efetue 12 · 5 para obter a área do paralelogramo equivalente a dois triângulos.", expressao: "A = 60 ÷ 2", foco: "60 ÷ 2"},
        {titulo: "Divida por 2 e verifique o resultado", explicacao: "Divida 60 por 2 para obter a área do triângulo; conferindo pelo inverso, o dobro de 30 dividido por 5 retorna a base 12 cm.", expressao: "A = 30 cm²", foco: "30 cm²"},
        {titulo: "Conclua com a alternativa", explicacao: "A área calculada corresponde exatamente à alternativa B.", expressao: "Alternativa B — 30 cm²", foco: "30 cm²", final: true, answer: "30 cm²"},
      ],
    },
    "geo-15": {
      guiaRevisado: "item19AreaTriangulo",
      passosResolucao: [
        {titulo: "Identifique o que se pede", explicacao: "A pergunta pede a altura h do triângulo.", expressao: "h = ?", foco: "h = ?"},
        {titulo: "Registre os dados da figura", explicacao: "O enunciado e a figura informam a área e a base do triângulo.", expressao: "A = 36 cm²,   b = 9 cm", foco: "A = 36 cm²"},
        {titulo: "Escreva a fórmula da área do triângulo", explicacao: "A área de um triângulo é metade do produto da base pela altura perpendicular.", expressao: "A = (b · h) ÷ 2", foco: "(b · h) ÷ 2"},
        {titulo: "Interprete os símbolos e as unidades", explicacao: "Como a área está em cm² e a base em cm, a altura h será obtida em centímetros (cm).", expressao: "A em cm², b em cm  →  h em cm", foco: "h em cm"},
        {titulo: "Substitua os valores conhecidos", explicacao: "Troque A por 36 e b por 9 para montar a equação.", expressao: "36 = (9 · h) ÷ 2", foco: "9"},
        {titulo: "Desfaça a divisão por 2", explicacao: "Multiplique os dois lados da igualdade por 2 para eliminar o divisor 2.", expressao: "9 · h = 2 · 36", foco: "2 · 36"},
        {titulo: "Multiplique a área por 2", explicacao: "Calcule 2 · 36 para obter o produto da base pela altura.", expressao: "9 · h = 72", foco: "72"},
        {titulo: "Isole a incógnita h", explicacao: "Divida os dois lados por 9 para isolar a altura.", expressao: "h = 72 ÷ 9", foco: "72 ÷ 9"},
        {titulo: "Efetue a divisão e verifique o resultado", explicacao: "Divida 72 por 9 para achar a altura; conferindo na fórmula, (9 · 8) ÷ 2 = 72 ÷ 2 = 36 cm².", expressao: "h = 8 cm", foco: "8 cm"},
        {titulo: "Conclua com a alternativa", explicacao: "A altura encontrada corresponde à alternativa C.", expressao: "Alternativa C — 8 cm", foco: "8 cm", final: true, answer: "8 cm"},
      ],
    },
    "geo-49": {
      guiaRevisado: "item19AreaRetanguloParalelogramo",
      passosResolucao: [
        {titulo: "Identifique o que se pede", explicacao: "A pergunta pede a medida da área do retângulo.", expressao: "A = ?", foco: "A"},
        {titulo: "Registre as dimensões da figura", explicacao: "O enunciado e a figura informam a base e a altura do retângulo.", expressao: "b = 8 cm,   h = 5 cm", foco: "8 cm"},
        {titulo: "Escreva a fórmula da área do retângulo", explicacao: "A área do retângulo é o produto da base pela altura perpendicular.", expressao: "A = b · h", foco: "b · h"},
        {titulo: "Interprete os símbolos e as unidades", explicacao: "Com b e h em centímetros, o produto fornece a área A em centímetros quadrados (cm²).", expressao: "b, h em cm  →  A em cm²", foco: "cm²"},
        {titulo: "Substitua as medidas na fórmula", explicacao: "Troque b por 8 e h por 5.", expressao: "A = 8 · 5", foco: "5"},
        {titulo: "Efetue a multiplicação e verifique", explicacao: "Multiplique 8 por 5 para achar a área; conferindo pelo caminho inverso, 40 ÷ 5 retorna a base 8 cm.", expressao: "A = 40 cm²", foco: "40 cm²"},
        {titulo: "Conclua com a alternativa", explicacao: "A área calculada corresponde à alternativa C.", expressao: "Alternativa C — 40 cm²", foco: "40 cm²", final: true, answer: "40 cm²"},
      ],
    },
    "geo-50": {
      guiaRevisado: "item19AreaQuadrado",
      passosResolucao: [
        {titulo: "Identifique o que se pede", explicacao: "A pergunta pede a medida da área do quadrado.", expressao: "A = ?", foco: "A"},
        {titulo: "Registre a medida do lado", explicacao: "O enunciado e a figura informam que cada lado do quadrado mede 7 cm.", expressao: "ℓ = 7 cm", foco: "7 cm"},
        {titulo: "Escreva a fórmula da área do quadrado", explicacao: "Como base e altura têm a mesma medida ℓ, a área do quadrado é o lado elevado ao quadrado.", expressao: "A = ℓ² = ℓ · ℓ", foco: "ℓ · ℓ"},
        {titulo: "Interprete os símbolos e as unidades", explicacao: "ℓ é a medida do lado em centímetros, então a área A será dada em centímetros quadrados (cm²).", expressao: "ℓ em cm  →  A em cm²", foco: "cm²"},
        {titulo: "Substitua o lado na fórmula", explicacao: "Troque ℓ por 7 na multiplicação ℓ · ℓ.", expressao: "A = 7 · 7", foco: "7 · 7"},
        {titulo: "Efetue a multiplicação e verifique", explicacao: "Multiplique 7 por 7 para obter a área; conferindo, um quadrado de 7 colunas por 7 linhas contém 49 quadrados de 1 cm².", expressao: "A = 49 cm²", foco: "49 cm²"},
        {titulo: "Conclua com a alternativa", explicacao: "A área obtida corresponde à alternativa C.", expressao: "Alternativa C — 49 cm²", foco: "49 cm²", final: true, answer: "49 cm²"},
      ],
    },
    "geo-51": {
      guiaRevisado: "item19AreaLosango",
      passosResolucao: [
        {titulo: "Identifique o que se pede", explicacao: "A pergunta pede a medida da área do losango.", expressao: "A = ?", foco: "A"},
        {titulo: "Registre as diagonais da figura", explicacao: "O enunciado e a figura informam a diagonal maior e a diagonal menor do losango.", expressao: "D = 10 cm,   d = 6 cm", foco: "10 cm"},
        {titulo: "Escreva a fórmula da área do losango", explicacao: "O losango ocupa metade do retângulo formado por suas diagonais perpendiculares.", expressao: "A = (D · d) ÷ 2", foco: "(D · d) ÷ 2"},
        {titulo: "Interprete os símbolos e as unidades", explicacao: "D é a diagonal maior e d é a diagonal menor, ambas em centímetros; logo A sai em cm².", expressao: "D, d em cm  →  A em cm²", foco: "cm²"},
        {titulo: "Substitua as diagonais na fórmula", explicacao: "Troque D por 10 e d por 6 na expressão.", expressao: "A = (10 · 6) ÷ 2", foco: "6"},
        {titulo: "Multiplique as duas diagonais", explicacao: "Calcule 10 · 6 para encontrar a área do retângulo que envolve o losango.", expressao: "A = 60 ÷ 2", foco: "60 ÷ 2"},
        {titulo: "Divida por 2 e verifique o resultado", explicacao: "Divida 60 por 2 para obter a área do losango; conferindo pelo inverso, o dobro de 30 dividido por 10 retorna d = 6 cm.", expressao: "A = 30 cm²", foco: "30 cm²"},
        {titulo: "Conclua com a alternativa", explicacao: "A área calculada corresponde à alternativa B.", expressao: "Alternativa B — 30 cm²", foco: "30 cm²", final: true, answer: "30 cm²"},
      ],
    },
    "geo-52": {
      guiaRevisado: "item19AreaTrapezio",
      passosResolucao: [
        {titulo: "Identifique o que se pede", explicacao: "A pergunta pede a medida da área do trapézio.", expressao: "A = ?", foco: "A"},
        {titulo: "Registre as bases e a altura", explicacao: "O enunciado e a figura informam a base maior, a base menor e a altura perpendicular.", expressao: "B = 10 cm,   b = 6 cm,   h = 4 cm", foco: "10 cm"},
        {titulo: "Escreva a fórmula da área do trapézio", explicacao: "A área do trapézio é metade do produto da soma das bases paralelas pela altura.", expressao: "A = (B + b) · h ÷ 2", foco: "(B + b) · h ÷ 2"},
        {titulo: "Interprete os símbolos e as unidades", explicacao: "B, b e h estão em centímetros, então a área A será obtida em centímetros quadrados (cm²).", expressao: "B, b, h em cm  →  A em cm²", foco: "cm²"},
        {titulo: "Substitua os valores na fórmula", explicacao: "Troque B por 10, b por 6 e h por 4.", expressao: "A = (10 + 6) · 4 ÷ 2", foco: "6"},
        {titulo: "Some as duas bases nos parênteses", explicacao: "Calcule 10 + 6 antes de multiplicar pela altura.", expressao: "A = 16 · 4 ÷ 2", foco: "4"},
        {titulo: "Multiplique a soma das bases pela altura", explicacao: "Calcule 16 · 4 para achar a área do paralelogramo formado por dois trapézios.", expressao: "A = 64 ÷ 2", foco: "64 ÷ 2"},
        {titulo: "Divida por 2 e verifique o resultado", explicacao: "Divida 64 por 2 para achar a área do trapézio; conferindo pela base média, (10 + 6) ÷ 2 = 8 cm e 8 · 4 = 32 cm².", expressao: "A = 32 cm²", foco: "32 cm²"},
        {titulo: "Conclua com a alternativa", explicacao: "A área calculada corresponde à alternativa C.", expressao: "Alternativa C — 32 cm²", foco: "32 cm²", final: true, answer: "32 cm²"},
      ],
    },
    "geo-57": {
      guiaRevisado: "item19AreaTrapezio",
      passosResolucao: [
        {titulo: "Identifique o que se pede", explicacao: "A pergunta pede a medida da altura h do trapézio.", expressao: "h = ?", foco: "h = ?"},
        {titulo: "Registre os dados da figura", explicacao: "O enunciado e a figura informam a área e as duas bases paralelas do trapézio.", expressao: "A = 72 cm²,   B = 14 cm,   b = 10 cm", foco: "A = 72 cm²"},
        {titulo: "Escreva a fórmula da área do trapézio", explicacao: "Relacione a área às bases paralelas e à altura perpendicular.", expressao: "A = (B + b) · h ÷ 2", foco: "(B + b) · h ÷ 2"},
        {titulo: "Interprete os símbolos e as unidades", explicacao: "Como A está em cm² e as bases em cm, a altura h será obtida em centímetros (cm).", expressao: "A em cm², B e b em cm  →  h em cm", foco: "h em cm"},
        {titulo: "Substitua os valores conhecidos", explicacao: "Troque A por 72, B por 14 e b por 10 para montar a equação.", expressao: "72 = (14 + 10) · h ÷ 2", foco: "14"},
        {titulo: "Some as duas bases nos parênteses", explicacao: "Calcule 14 + 10 para reduzir a soma das bases.", expressao: "72 = 24 · h ÷ 2", foco: "24"},
        {titulo: "Desfaça a divisão por 2", explicacao: "Multiplique os dois lados por 2 para eliminar o divisor 2.", expressao: "24 · h = 2 · 72", foco: "2 · 72"},
        {titulo: "Multiplique a área por 2", explicacao: "Calcule 2 · 72 no lado direito da equação.", expressao: "24 · h = 144", foco: "144"},
        {titulo: "Isole a altura h", explicacao: "Divida os dois lados por 24.", expressao: "h = 144 ÷ 24", foco: "144 ÷ 24"},
        {titulo: "Efetue a divisão e verifique o resultado", explicacao: "Divida 144 por 24 para achar a altura; conferindo na fórmula, (14 + 10) · 6 ÷ 2 = 24 · 6 ÷ 2 = 72 cm².", expressao: "h = 6 cm", foco: "6 cm"},
        {titulo: "Conclua com a alternativa", explicacao: "A altura encontrada corresponde à alternativa B.", expressao: "Alternativa B — 6 cm", foco: "6 cm", final: true, answer: "6 cm"},
      ],
    },
    "geo-58": {
      guiaRevisado: "item19AreaParaPerimetroRetangulo",
      passosResolucao: [
        {titulo: "Identifique o que se pede", explicacao: "A pergunta pede o perímetro P do retângulo, ou seja, a soma das medidas dos quatro lados.", expressao: "P = ?", foco: "P"},
        {titulo: "Registre os dados da figura", explicacao: "O enunciado e a figura informam a área e a base, ficando desconhecida a altura h.", expressao: "A = 96 cm²,   b = 12 cm,   h = ?", foco: "A = 96 cm²"},
        {titulo: "Escreva a fórmula da área do retângulo", explicacao: "Para descobrir a altura h que falta, use primeiro a relação entre área, base e altura.", expressao: "A = b · h   ⇒   h = A ÷ b", foco: "A ÷ b"},
        {titulo: "Substitua área e base para achar a altura", explicacao: "Troque A por 96 e b por 12.", expressao: "h = 96 ÷ 12", foco: "12"},
        {titulo: "Efetue a divisão para encontrar a altura", explicacao: "Divida 96 por 12: como 12 · 8 = 96, a altura mede 8 cm.", expressao: "h = 8 cm", foco: "8 cm"},
        {titulo: "Escreva a fórmula do perímetro do retângulo", explicacao: "O perímetro soma as duas bases e as duas alturas congruentes em centímetros.", expressao: "P = 2 · (b + h)", foco: "2 · (b + h)"},
        {titulo: "Substitua base e altura no perímetro", explicacao: "Troque b por 12 cm e h por 8 cm.", expressao: "P = 2 · (12 + 8)", foco: "12 + 8"},
        {titulo: "Some a base e a altura nos parênteses", explicacao: "Calcule 12 + 8 para obter o semiperímetro.", expressao: "P = 2 · 20", foco: "2 · 20"},
        {titulo: "Dobre o semiperímetro e verifique", explicacao: "Multiplique 2 por 20 para obter o perímetro completo; conferindo, 12 + 8 + 12 + 8 = 40 cm e 12 · 8 = 96 cm².", expressao: "P = 40 cm", foco: "40 cm"},
        {titulo: "Conclua com a alternativa", explicacao: "O perímetro encontrado corresponde à alternativa C.", expressao: "Alternativa C — 40 cm", foco: "40 cm", final: true, answer: "40 cm"},
      ],
    },
    "geo-60": {
      guiaRevisado: "item19AreaRetanguloParalelogramo",
      passosResolucao: [
        {titulo: "Identifique o que se pede", explicacao: "A pergunta pede para comparar as áreas de um paralelogramo e de um retângulo com mesmas dimensões.", expressao: "Comparar A_par e A_ret", foco: "A_par"},
        {titulo: "Registre a base e a altura dadas", explicacao: "Ambas as figuras têm a mesma base e a mesma altura perpendicular.", expressao: "b = 9 cm,   h = 4 cm", foco: "9 cm"},
        {titulo: "Escreva a fórmula da área para ambas as figuras", explicacao: "Tanto o retângulo quanto o paralelogramo têm área igual ao produto da base pela altura perpendicular.", expressao: "A = b · h", foco: "b · h"},
        {titulo: "Interprete os símbolos e as unidades", explicacao: "Com b e h em centímetros, as duas áreas são obtidas em centímetros quadrados (cm²).", expressao: "b, h em cm  →  A em cm²", foco: "cm²"},
        {titulo: "Substitua base e altura nas duas figuras", explicacao: "Troque b por 9 e h por 4 tanto no paralelogramo quanto no retângulo.", expressao: "A_par = 9 · 4   e   A_ret = 9 · 4", foco: "4"},
        {titulo: "Efetue a multiplicação e compare os valores", explicacao: "Multiplique 9 por 4 nas duas expressões: ambas valem 36 cm², pois têm exatamente a mesma base e a mesma altura.", expressao: "A_par = 36 cm²   e   A_ret = 36 cm²", foco: "36 cm²"},
        {titulo: "Conclua com a alternativa", explicacao: "A comparação obtida corresponde exatamente à alternativa C.", expressao: "Alternativa C — São iguais: 36 cm²", foco: "São iguais: 36 cm²", final: true, answer: "São iguais: 36 cm²"},
      ],
    },
    "geo-100": {
      guiaRevisado: "item19ComparacaoCirculoQuadrado",
      passosResolucao: [
        {titulo: "Identifique o que se pede", explicacao: "A pergunta pede qual figura tem maior área e o valor aproximado dessa área.", expressao: "Comparar A_c e A_q", foco: "A_c"},
        {titulo: "Registre as medidas da figura e de π", explicacao: "O enunciado e a figura informam o raio do círculo, o lado do quadrado e a aproximação para π.", expressao: "r = 4 m,   lado = 7 m,   π = 3", foco: "r = 4 m"},
        {titulo: "Escreva as fórmulas de cada área", explicacao: "Use a área do círculo com π e o raio, e a área do quadrado com o lado ao quadrado, ambos em m².", expressao: "A_c = π · r²   e   A_q = ℓ²", foco: "π · r²"},
        {titulo: "Substitua os dados na área do círculo", explicacao: "Troque π por 3 e r por 4 na fórmula do círculo.", expressao: "A_c = 3 · 4²", foco: "4²"},
        {titulo: "Calcule a potência do raio", explicacao: "Resolva primeiro a potência: 4² = 4 · 4 = 16.", expressao: "A_c = 3 · 16", foco: "16"},
        {titulo: "Multiplique por π para achar a área do círculo", explicacao: "Multiplique 3 por 16 para obter a área aproximada do círculo.", expressao: "A_c = 48 m²", foco: "48 m²"},
        {titulo: "Substitua o lado na área do quadrado", explicacao: "Troque ℓ por 7 na fórmula da área do quadrado.", expressao: "A_q = 7² = 7 · 7", foco: "7 · 7"},
        {titulo: "Calcule a área do quadrado e compare", explicacao: "Multiplique 7 por 7 para achar a área do quadrado e compare com 48 m²: 49 m² supera 48 m² por 1 m².", expressao: "A_q = 49 m²  >  48 m²", foco: "49 m²"},
        {titulo: "Conclua com a alternativa", explicacao: "A comparação mostra que a maior área pertence ao quadrado, como indica a alternativa B.", expressao: "Alternativa B — O quadrado, com 49 m²", foco: "O quadrado, com 49 m²", final: true, answer: "O quadrado, com 49 m²"},
      ],
    },
    "geo-calc-7": {
      guiaRevisado: "item19AreaTriangulo",
      passosResolucao: [
        {titulo: "Identifique o que se pede", explicacao: "A pergunta pede a medida da área do triângulo representado na figura.", expressao: "A = ?", foco: "A"},
        {titulo: "Registre os dados da figura", explicacao: "A figura indica o comprimento da base e a altura perpendicular correspondente.", expressao: "b = 12 cm,   h = 5 cm", foco: "12 cm"},
        {titulo: "Escreva a fórmula da área do triângulo", explicacao: "A área do triângulo equivale à metade do produto da base pela altura perpendicular.", expressao: "A = (b · h) ÷ 2", foco: "(b · h) ÷ 2"},
        {titulo: "Interprete os símbolos e as unidades", explicacao: "Com b e h em centímetros, a área A é expressa em centímetros quadrados (cm²).", expressao: "b, h em cm  →  A em cm²", foco: "cm²"},
        {titulo: "Substitua os valores na fórmula", explicacao: "Troque b por 12 e h por 5.", expressao: "A = (12 · 5) ÷ 2", foco: "5"},
        {titulo: "Multiplique a base pela altura", explicacao: "Efetue 12 · 5 antes de dividir por 2.", expressao: "A = 60 ÷ 2", foco: "60 ÷ 2"},
        {titulo: "Divida por 2 e verifique o resultado", explicacao: "Divida 60 por 2 para obter a área; conferindo, metade de 12 é 6 e 6 · 5 = 30 cm².", expressao: "A = 30 cm²", foco: "30 cm²"},
        {titulo: "Conclua com a alternativa", explicacao: "A área encontrada corresponde à alternativa C.", expressao: "Alternativa C — 30 cm²", foco: "30 cm²", final: true, answer: "30 cm²"},
      ],
    },
    "geo-calc-8": {
      guiaRevisado: "item19AreaTriangulo",
      passosResolucao: [
        {titulo: "Identifique o que se pede", explicacao: "A pergunta pede a medida da área do triângulo representado na figura.", expressao: "A = ?", foco: "A"},
        {titulo: "Registre os dados da figura", explicacao: "A figura indica a medida da base e da altura perpendicular do triângulo.", expressao: "b = 9 cm,   h = 8 cm", foco: "9 cm"},
        {titulo: "Escreva a fórmula da área do triângulo", explicacao: "Um triângulo ocupa metade do produto da base pela altura perpendicular.", expressao: "A = (b · h) ÷ 2", foco: "(b · h) ÷ 2"},
        {titulo: "Interprete os símbolos e as unidades", explicacao: "Com b e h em centímetros, o resultado da área A sai em centímetros quadrados (cm²).", expressao: "b, h em cm  →  A em cm²", foco: "cm²"},
        {titulo: "Substitua as medidas na fórmula", explicacao: "Troque b por 9 e h por 8.", expressao: "A = (9 · 8) ÷ 2", foco: "8"},
        {titulo: "Multiplique a base pela altura", explicacao: "Calcule 9 · 8 para obter o produto antes de dividir por 2.", expressao: "A = 72 ÷ 2", foco: "72 ÷ 2"},
        {titulo: "Divida por 2 e verifique o resultado", explicacao: "Divida 72 por 2 para encontrar a área; conferindo, metade de 8 é 4 e 9 · 4 = 36 cm².", expressao: "A = 36 cm²", foco: "36 cm²"},
        {titulo: "Conclua com a alternativa", explicacao: "A área calculada corresponde à alternativa D.", expressao: "Alternativa D — 36 cm²", foco: "36 cm²", final: true, answer: "36 cm²"},
      ],
    },
    "geo-calc-11": {
      guiaRevisado: "item19AreaTriangulo",
      passosResolucao: [
        {titulo: "Identifique o que se pede", explicacao: "A pergunta pede a área da região triangular mostrada na figura.", expressao: "A = ?", foco: "A"},
        {titulo: "Registre os dados da figura", explicacao: "A figura mostra a medida da base e da altura perpendicular.", expressao: "b = 15 cm,   h = 6 cm", foco: "15 cm"},
        {titulo: "Escreva a fórmula da área do triângulo", explicacao: "A área do triângulo é metade do produto da base pela altura perpendicular.", expressao: "A = (b · h) ÷ 2", foco: "(b · h) ÷ 2"},
        {titulo: "Interprete os símbolos e as unidades", explicacao: "b e h estão em centímetros, portanto a área A será expressa em centímetros quadrados (cm²).", expressao: "b, h em cm  →  A em cm²", foco: "cm²"},
        {titulo: "Substitua as medidas na fórmula", explicacao: "Troque b por 15 e h por 6.", expressao: "A = (15 · 6) ÷ 2", foco: "6"},
        {titulo: "Multiplique a base pela altura", explicacao: "Efetue 15 · 6 antes de tomar a metade.", expressao: "A = 90 ÷ 2", foco: "90 ÷ 2"},
        {titulo: "Divida por 2 e verifique o resultado", explicacao: "Divida 90 por 2 para obter a área; conferindo, 15 · (6 ÷ 2) = 15 · 3 = 45 cm².", expressao: "A = 45 cm²", foco: "45 cm²"},
        {titulo: "Conclua com a alternativa", explicacao: "A área encontrada corresponde à alternativa C.", expressao: "Alternativa C — 45 cm²", foco: "45 cm²", final: true, answer: "45 cm²"},
      ],
    },
    "geo-calc-12": {
      guiaRevisado: "item19AreaTriangulo",
      passosResolucao: [
        {titulo: "Identifique o que se pede", explicacao: "A pergunta pede a área da região triangular representada na figura.", expressao: "A = ?", foco: "A"},
        {titulo: "Registre os dados da figura", explicacao: "A figura indica a base e a altura perpendicular do triângulo.", expressao: "b = 18 cm,   h = 7 cm", foco: "18 cm"},
        {titulo: "Escreva a fórmula da área do triângulo", explicacao: "A área do triângulo é metade do produto da base pela altura perpendicular.", expressao: "A = (b · h) ÷ 2", foco: "(b · h) ÷ 2"},
        {titulo: "Interprete os símbolos e as unidades", explicacao: "b e h estão em centímetros, logo a área A sairá em centímetros quadrados (cm²).", expressao: "b, h em cm  →  A em cm²", foco: "cm²"},
        {titulo: "Substitua os valores na fórmula", explicacao: "Troque b por 18 e h por 7.", expressao: "A = (18 · 7) ÷ 2", foco: "7"},
        {titulo: "Multiplique a base pela altura", explicacao: "Calcule 18 · 7 antes de dividir por 2.", expressao: "A = 126 ÷ 2", foco: "126 ÷ 2"},
        {titulo: "Divida por 2 e verifique o resultado", explicacao: "Divida 126 por 2 para obter a área; conferindo, metade de 18 é 9 e 9 · 7 = 63 cm².", expressao: "A = 63 cm²", foco: "63 cm²"},
        {titulo: "Conclua com a alternativa", explicacao: "A área obtida corresponde à alternativa D.", expressao: "Alternativa D — 63 cm²", foco: "63 cm²", final: true, answer: "63 cm²"},
      ],
    },
    "geo-calc-13": {
      guiaRevisado: "item19AreaTriangulo",
      passosResolucao: [
        {titulo: "Identifique o que se pede", explicacao: "A pergunta pede a medida da altura x do triângulo.", expressao: "x = ?", foco: "x"},
        {titulo: "Registre a área e a base conhecidas", explicacao: "O enunciado informa a área e a figura mostra a medida da base.", expressao: "A = 48 cm²,   b = 12 cm", foco: "12 cm"},
        {titulo: "Escreva a fórmula da área do triângulo", explicacao: "Relacione a área à base b e à altura x.", expressao: "A = (b · x) ÷ 2", foco: "(b · x) ÷ 2"},
        {titulo: "Interprete os símbolos e as unidades", explicacao: "Como A está em cm² e a base em cm, a altura x será encontrada em centímetros (cm).", expressao: "A em cm², b em cm  →  x em cm", foco: "x em cm"},
        {titulo: "Substitua os valores na fórmula", explicacao: "Troque A por 48 e b por 12 para montar a equação.", expressao: "48 = (12 · x) ÷ 2", foco: "48"},
        {titulo: "Desfaça a divisão por 2", explicacao: "Multiplique os dois lados por 2 para eliminar o divisor 2.", expressao: "12 · x = 2 · 48", foco: "2 · 48"},
        {titulo: "Multiplique a área por 2", explicacao: "Calcule 2 · 48 no segundo membro da equação.", expressao: "12 · x = 96", foco: "96"},
        {titulo: "Isole a altura x", explicacao: "Divida os dois lados por 12.", expressao: "x = 96 ÷ 12", foco: "96 ÷ 12"},
        {titulo: "Efetue a divisão e verifique o resultado", explicacao: "Divida 96 por 12 para obter a altura; conferindo, (12 · 8) ÷ 2 = 96 ÷ 2 = 48 cm².", expressao: "x = 8 cm", foco: "8 cm"},
        {titulo: "Conclua com a alternativa", explicacao: "A medida da altura encontrada corresponde à alternativa A.", expressao: "Alternativa A — 8 cm", foco: "8 cm", final: true, answer: "8 cm"},
      ],
    },
    "geo-calc-14": {
      guiaRevisado: "item19AreaTriangulo",
      passosResolucao: [
        {titulo: "Identifique o que se pede", explicacao: "A pergunta pede a medida da altura x do triângulo.", expressao: "x = ?", foco: "x"},
        {titulo: "Registre a área e a base conhecidas", explicacao: "O enunciado informa a área e a figura indica a base do triângulo.", expressao: "A = 70 cm²,   b = 14 cm", foco: "14 cm"},
        {titulo: "Escreva a fórmula da área do triângulo", explicacao: "Relacione a área à base b e à altura x.", expressao: "A = (b · x) ÷ 2", foco: "(b · x) ÷ 2"},
        {titulo: "Interprete os símbolos e as unidades", explicacao: "Com a área em cm² e a base em cm, a altura x sairá em centímetros (cm).", expressao: "A em cm², b em cm  →  x em cm", foco: "x em cm"},
        {titulo: "Substitua os valores na fórmula", explicacao: "Troque A por 70 e b por 14 para montar a equação.", expressao: "70 = (14 · x) ÷ 2", foco: "70"},
        {titulo: "Desfaça a divisão por 2", explicacao: "Multiplique os dois lados por 2 para eliminar o divisor 2.", expressao: "14 · x = 2 · 70", foco: "2 · 70"},
        {titulo: "Multiplique a área por 2", explicacao: "Calcule 2 · 70 no segundo membro.", expressao: "14 · x = 140", foco: "140"},
        {titulo: "Isole a altura x", explicacao: "Divida os dois lados por 14.", expressao: "x = 140 ÷ 14", foco: "140 ÷ 14"},
        {titulo: "Efetue a divisão e verifique o resultado", explicacao: "Divida 140 por 14 para achar a altura; conferindo, (14 · 10) ÷ 2 = 140 ÷ 2 = 70 cm².", expressao: "x = 10 cm", foco: "10 cm"},
        {titulo: "Conclua com a alternativa", explicacao: "A altura encontrada corresponde à alternativa B.", expressao: "Alternativa B — 10 cm", foco: "10 cm", final: true, answer: "10 cm"},
      ],
    },
    "geo-calc-41": {
      guiaRevisado: "item19AreaRetanguloParalelogramo",
      passosResolucao: [
        {titulo: "Identifique o que se pede", explicacao: "A pergunta pede a medida da área do retângulo representado.", expressao: "A = ?", foco: "A"},
        {titulo: "Registre as dimensões da figura", explicacao: "A figura indica a base e a altura do retângulo.", expressao: "b = 8 cm,   h = 5 cm", foco: "8 cm"},
        {titulo: "Escreva a fórmula da área do retângulo", explicacao: "A área de um retângulo é o produto da base pela altura perpendicular.", expressao: "A = b · h", foco: "b · h"},
        {titulo: "Interprete os símbolos e as unidades", explicacao: "Com b e h em centímetros, a área A é dada em centímetros quadrados (cm²).", expressao: "b, h em cm  →  A em cm²", foco: "cm²"},
        {titulo: "Substitua os valores na fórmula", explicacao: "Troque b por 8 e h por 5.", expressao: "A = 8 · 5", foco: "5"},
        {titulo: "Efetue a multiplicação e verifique", explicacao: "Multiplique 8 por 5 para achar a área; conferindo pelo caminho inverso, 40 ÷ 8 = 5 cm.", expressao: "A = 40 cm²", foco: "40 cm²"},
        {titulo: "Conclua com a alternativa", explicacao: "A área encontrada corresponde à alternativa A.", expressao: "Alternativa A — 40 cm²", foco: "40 cm²", final: true, answer: "40 cm²"},
      ],
    },
    "geo-calc-42": {
      guiaRevisado: "item19AreaRetanguloParalelogramo",
      passosResolucao: [
        {titulo: "Identifique o que se pede", explicacao: "A pergunta pede a medida da área do retângulo.", expressao: "A = ?", foco: "A"},
        {titulo: "Registre as dimensões da figura", explicacao: "A figura indica a base e a altura do retângulo.", expressao: "b = 12 cm,   h = 4 cm", foco: "12 cm"},
        {titulo: "Escreva a fórmula da área do retângulo", explicacao: "A área do retângulo é o produto da base pela altura.", expressao: "A = b · h", foco: "b · h"},
        {titulo: "Interprete os símbolos e as unidades", explicacao: "b e h estão em centímetros, portanto a área A sai em centímetros quadrados (cm²).", expressao: "b, h em cm  →  A em cm²", foco: "cm²"},
        {titulo: "Substitua os valores na fórmula", explicacao: "Troque b por 12 e h por 4.", expressao: "A = 12 · 4", foco: "4"},
        {titulo: "Efetue a multiplicação e verifique", explicacao: "Multiplique 12 por 4 para obter a área; conferindo, 12 · 2 = 24 e 24 · 2 = 48 cm².", expressao: "A = 48 cm²", foco: "48 cm²"},
        {titulo: "Conclua com a alternativa", explicacao: "A área encontrada corresponde à alternativa B.", expressao: "Alternativa B — 48 cm²", foco: "48 cm²", final: true, answer: "48 cm²"},
      ],
    },
    "geo-calc-43": {
      guiaRevisado: "item19AreaRetanguloParalelogramo",
      passosResolucao: [
        {titulo: "Identifique o que se pede", explicacao: "A pergunta pede a medida da área do retângulo.", expressao: "A = ?", foco: "A"},
        {titulo: "Registre as dimensões da figura", explicacao: "A figura mostra a medida da base e da altura do retângulo.", expressao: "b = 9 cm,   h = 7 cm", foco: "9 cm"},
        {titulo: "Escreva a fórmula da área do retângulo", explicacao: "A área do retângulo é dada pelo produto da base pela altura.", expressao: "A = b · h", foco: "b · h"},
        {titulo: "Interprete os símbolos e as unidades", explicacao: "b e h estão em centímetros, logo a área A é dada em centímetros quadrados (cm²).", expressao: "b, h em cm  →  A em cm²", foco: "cm²"},
        {titulo: "Substitua os valores na fórmula", explicacao: "Troque b por 9 e h por 7.", expressao: "A = 9 · 7", foco: "7"},
        {titulo: "Efetue a multiplicação e verifique", explicacao: "Multiplique 9 por 7 para obter a área; conferindo pelo inverso, 63 ÷ 9 retorna a altura 7 cm.", expressao: "A = 63 cm²", foco: "63 cm²"},
        {titulo: "Conclua com a alternativa", explicacao: "A área calculada corresponde à alternativa C.", expressao: "Alternativa C — 63 cm²", foco: "63 cm²", final: true, answer: "63 cm²"},
      ],
    },
    "geo-calc-44": {
      guiaRevisado: "item19AreaRetanguloParalelogramo",
      passosResolucao: [
        {titulo: "Identifique o que se pede", explicacao: "A pergunta pede a medida da área do retângulo.", expressao: "A = ?", foco: "A"},
        {titulo: "Registre as dimensões da figura", explicacao: "A figura indica a base e a altura do retângulo.", expressao: "b = 15 cm,   h = 6 cm", foco: "15 cm"},
        {titulo: "Escreva a fórmula da área do retângulo", explicacao: "Multiplica-se a base pela altura perpendicular para obter a área.", expressao: "A = b · h", foco: "b · h"},
        {titulo: "Interprete os símbolos e as unidades", explicacao: "Com b e h em centímetros, a área A é expressa em centímetros quadrados (cm²).", expressao: "b, h em cm  →  A em cm²", foco: "cm²"},
        {titulo: "Substitua os valores na fórmula", explicacao: "Troque b por 15 e h por 6.", expressao: "A = 15 · 6", foco: "6"},
        {titulo: "Efetue a multiplicação e verifique", explicacao: "Multiplique 15 por 6 para obter a área; conferindo, 15 · 2 = 30 e 30 · 3 = 90 cm².", expressao: "A = 90 cm²", foco: "90 cm²"},
        {titulo: "Conclua com a alternativa", explicacao: "A área calculada corresponde à alternativa D.", expressao: "Alternativa D — 90 cm²", foco: "90 cm²", final: true, answer: "90 cm²"},
      ],
    },
    "geo-calc-45": {
      guiaRevisado: "item19AreaQuadrado",
      passosResolucao: [
        {titulo: "Identifique o que se pede", explicacao: "A pergunta pede a medida da área do quadrado.", expressao: "A = ?", foco: "A"},
        {titulo: "Registre a medida do lado", explicacao: "A figura indica que o lado do quadrado mede 6 cm.", expressao: "ℓ = 6 cm", foco: "6 cm"},
        {titulo: "Escreva a fórmula da área do quadrado", explicacao: "A área do quadrado é o lado multiplicado por ele mesmo.", expressao: "A = ℓ² = ℓ · ℓ", foco: "ℓ · ℓ"},
        {titulo: "Interprete os símbolos e as unidades", explicacao: "Com o lado ℓ em centímetros, a área A sai em centímetros quadrados (cm²).", expressao: "ℓ em cm  →  A em cm²", foco: "cm²"},
        {titulo: "Substitua o lado na fórmula", explicacao: "Troque ℓ por 6 em ℓ · ℓ.", expressao: "A = 6 · 6", foco: "6 · 6"},
        {titulo: "Efetue a multiplicação e verifique", explicacao: "Multiplique 6 por 6 para obter a área; conferindo, 6 linhas de 6 quadrados de 1 cm² totalizam 36 cm².", expressao: "A = 36 cm²", foco: "36 cm²"},
        {titulo: "Conclua com a alternativa", explicacao: "A área calculada corresponde à alternativa A.", expressao: "Alternativa A — 36 cm²", foco: "36 cm²", final: true, answer: "36 cm²"},
      ],
    },
    "geo-calc-46": {
      guiaRevisado: "item19AreaQuadrado",
      passosResolucao: [
        {titulo: "Identifique o que se pede", explicacao: "A pergunta pede a medida da área do quadrado.", expressao: "A = ?", foco: "A"},
        {titulo: "Registre a medida do lado", explicacao: "A figura indica que cada lado do quadrado mede 9 cm.", expressao: "ℓ = 9 cm", foco: "9 cm"},
        {titulo: "Escreva a fórmula da área do quadrado", explicacao: "A área do quadrado é obtida multiplicando o lado por ele mesmo.", expressao: "A = ℓ² = ℓ · ℓ", foco: "ℓ · ℓ"},
        {titulo: "Interprete os símbolos e as unidades", explicacao: "Com ℓ em centímetros, a área A será expressa em centímetros quadrados (cm²).", expressao: "ℓ em cm  →  A em cm²", foco: "cm²"},
        {titulo: "Substitua o lado na fórmula", explicacao: "Troque ℓ por 9 em ℓ · ℓ.", expressao: "A = 9 · 9", foco: "9 · 9"},
        {titulo: "Efetue a multiplicação e verifique", explicacao: "Multiplique 9 por 9 para achar a área; conferindo, 9 linhas de 9 unidades formam 81 cm².", expressao: "A = 81 cm²", foco: "81 cm²"},
        {titulo: "Conclua com a alternativa", explicacao: "A área calculada corresponde à alternativa B.", expressao: "Alternativa B — 81 cm²", foco: "81 cm²", final: true, answer: "81 cm²"},
      ],
    },
    "geo-calc-49": {
      guiaRevisado: "item19AreaTrapezio",
      passosResolucao: [
        {titulo: "Identifique o que se pede", explicacao: "A pergunta pede a medida da área do trapézio representado.", expressao: "A = ?", foco: "A"},
        {titulo: "Registre as bases e a altura da figura", explicacao: "A figura indica a base maior, a base menor e a altura perpendicular.", expressao: "B = 14 cm,   b = 8 cm,   h = 5 cm", foco: "14 cm"},
        {titulo: "Escreva a fórmula da área do trapézio", explicacao: "A área do trapézio é metade do produto da soma das bases pela altura.", expressao: "A = (B + b) · h ÷ 2", foco: "(B + b) · h ÷ 2"},
        {titulo: "Interprete os símbolos e as unidades", explicacao: "B, b e h estão em centímetros, logo a área A é dada em centímetros quadrados (cm²).", expressao: "B, b, h em cm  →  A em cm²", foco: "cm²"},
        {titulo: "Substitua as medidas na fórmula", explicacao: "Troque B por 14, b por 8 e h por 5.", expressao: "A = (14 + 8) · 5 ÷ 2", foco: "8"},
        {titulo: "Some as duas bases nos parênteses", explicacao: "Calcule 14 + 8 antes de multiplicar pela altura.", expressao: "A = 22 · 5 ÷ 2", foco: "5"},
        {titulo: "Multiplique a soma das bases pela altura", explicacao: "Calcule 22 · 5 antes de dividir por 2.", expressao: "A = 110 ÷ 2", foco: "110 ÷ 2"},
        {titulo: "Divida por 2 e verifique o resultado", explicacao: "Divida 110 por 2 para obter a área; conferindo pela base média, (14 + 8) ÷ 2 = 11 cm e 11 · 5 = 55 cm².", expressao: "A = 55 cm²", foco: "55 cm²"},
        {titulo: "Conclua com a alternativa", explicacao: "A área encontrada corresponde à alternativa A.", expressao: "Alternativa A — 55 cm²", foco: "55 cm²", final: true, answer: "55 cm²"},
      ],
    },
    "geo-calc-50": {
      guiaRevisado: "item19AreaTrapezio",
      passosResolucao: [
        {titulo: "Identifique o que se pede", explicacao: "A pergunta pede a medida da área do trapézio representado.", expressao: "A = ?", foco: "A"},
        {titulo: "Registre as bases e a altura da figura", explicacao: "A figura indica a base maior, a base menor e a altura perpendicular.", expressao: "B = 18 cm,   b = 10 cm,   h = 6 cm", foco: "18 cm"},
        {titulo: "Escreva a fórmula da área do trapézio", explicacao: "A área do trapézio é metade do produto da soma das bases paralelas pela altura.", expressao: "A = (B + b) · h ÷ 2", foco: "(B + b) · h ÷ 2"},
        {titulo: "Interprete os símbolos e as unidades", explicacao: "Com B, b e h em centímetros, a área A sai em centímetros quadrados (cm²).", expressao: "B, b, h em cm  →  A em cm²", foco: "cm²"},
        {titulo: "Substitua os valores na fórmula", explicacao: "Troque B por 18, b por 10 e h por 6.", expressao: "A = (18 + 10) · 6 ÷ 2", foco: "10"},
        {titulo: "Some as duas bases nos parênteses", explicacao: "Calcule 18 + 10 antes de multiplicar por 6.", expressao: "A = 28 · 6 ÷ 2", foco: "6"},
        {titulo: "Multiplique a soma das bases pela altura", explicacao: "Calcule 28 · 6 antes de tomar a metade.", expressao: "A = 168 ÷ 2", foco: "168 ÷ 2"},
        {titulo: "Divida por 2 e verifique o resultado", explicacao: "Divida 168 por 2 para encontrar a área; conferindo pela base média, (18 + 10) ÷ 2 = 14 cm e 14 · 6 = 84 cm².", expressao: "A = 84 cm²", foco: "84 cm²"},
        {titulo: "Conclua com a alternativa", explicacao: "A área calculada corresponde à alternativa B.", expressao: "Alternativa B — 84 cm²", foco: "84 cm²", final: true, answer: "84 cm²"},
      ],
    },
    "geo-calc-51": {
      guiaRevisado: "item19AreaTrapezio",
      passosResolucao: [
        {titulo: "Identifique o que se pede", explicacao: "A pergunta pede a medida da área do trapézio representado.", expressao: "A = ?", foco: "A"},
        {titulo: "Registre as bases e a altura da figura", explicacao: "A figura indica a base maior, a base menor e a altura perpendicular.", expressao: "B = 20 cm,   b = 12 cm,   h = 7 cm", foco: "20 cm"},
        {titulo: "Escreva a fórmula da área do trapézio", explicacao: "A área do trapézio é metade do produto da soma das bases pela altura.", expressao: "A = (B + b) · h ÷ 2", foco: "(B + b) · h ÷ 2"},
        {titulo: "Interprete os símbolos e as unidades", explicacao: "B, b e h estão em centímetros, portanto a área A será expressa em cm².", expressao: "B, b, h em cm  →  A em cm²", foco: "cm²"},
        {titulo: "Substitua os valores na fórmula", explicacao: "Troque B por 20, b por 12 e h por 7.", expressao: "A = (20 + 12) · 7 ÷ 2", foco: "12"},
        {titulo: "Some as duas bases nos parênteses", explicacao: "Calcule 20 + 12 antes de multiplicar pela altura.", expressao: "A = 32 · 7 ÷ 2", foco: "7"},
        {titulo: "Multiplique a soma das bases pela altura", explicacao: "Efetue 32 · 7 antes de dividir por 2.", expressao: "A = 224 ÷ 2", foco: "224 ÷ 2"},
        {titulo: "Divida por 2 e verifique o resultado", explicacao: "Divida 224 por 2 para achar a área; conferindo pela base média, (20 + 12) ÷ 2 = 16 cm e 16 · 7 = 112 cm².", expressao: "A = 112 cm²", foco: "112 cm²"},
        {titulo: "Conclua com a alternativa", explicacao: "A área encontrada corresponde à alternativa C.", expressao: "Alternativa C — 112 cm²", foco: "112 cm²", final: true, answer: "112 cm²"},
      ],
    },
    "geo-calc-52": {
      guiaRevisado: "item19AreaTrapezio",
      passosResolucao: [
        {titulo: "Identifique o que se pede", explicacao: "A pergunta pede a medida da área do trapézio representado.", expressao: "A = ?", foco: "A"},
        {titulo: "Registre as bases e a altura da figura", explicacao: "A figura indica a base maior, a base menor e a altura perpendicular.", expressao: "B = 16 cm,   b = 6 cm,   h = 8 cm", foco: "16 cm"},
        {titulo: "Escreva a fórmula da área do trapézio", explicacao: "A área do trapézio é metade do produto da soma das bases pela altura.", expressao: "A = (B + b) · h ÷ 2", foco: "(B + b) · h ÷ 2"},
        {titulo: "Interprete os símbolos e as unidades", explicacao: "Com B, b e h em centímetros, a área A é dada em centímetros quadrados (cm²).", expressao: "B, b, h em cm  →  A em cm²", foco: "cm²"},
        {titulo: "Substitua os valores na fórmula", explicacao: "Troque B por 16, b por 6 e h por 8.", expressao: "A = (16 + 6) · 8 ÷ 2", foco: "6"},
        {titulo: "Some as duas bases nos parênteses", explicacao: "Calcule 16 + 6 antes de multiplicar por 8.", expressao: "A = 22 · 8 ÷ 2", foco: "8"},
        {titulo: "Multiplique a soma das bases pela altura", explicacao: "Efetue 22 · 8 antes de dividir por 2.", expressao: "A = 176 ÷ 2", foco: "176 ÷ 2"},
        {titulo: "Divida por 2 e verifique o resultado", explicacao: "Divida 176 por 2 para obter a área; conferindo pela base média, (16 + 6) ÷ 2 = 11 cm e 11 · 8 = 88 cm².", expressao: "A = 88 cm²", foco: "88 cm²"},
        {titulo: "Conclua com a alternativa", explicacao: "A área calculada corresponde à alternativa D.", expressao: "Alternativa D — 88 cm²", foco: "88 cm²", final: true, answer: "88 cm²"},
      ],
    },
    "geo-calc-53": {
      guiaRevisado: "item19AreaLosango",
      passosResolucao: [
        {titulo: "Identifique o que se pede", explicacao: "A pergunta pede a área do losango a partir das medidas das diagonais.", expressao: "A = ?", foco: "A"},
        {titulo: "Registre as diagonais da figura", explicacao: "A figura indica o comprimento da diagonal maior e da diagonal menor.", expressao: "D = 12 cm,   d = 8 cm", foco: "12 cm"},
        {titulo: "Escreva a fórmula da área do losango", explicacao: "A área do losango é metade do produto de suas duas diagonais.", expressao: "A = (D · d) ÷ 2", foco: "(D · d) ÷ 2"},
        {titulo: "Interprete os símbolos e as unidades", explicacao: "Com D e d em centímetros, a área A é expressa em centímetros quadrados (cm²).", expressao: "D, d em cm  →  A em cm²", foco: "cm²"},
        {titulo: "Substitua as diagonais na fórmula", explicacao: "Troque D por 12 e d por 8.", expressao: "A = (12 · 8) ÷ 2", foco: "8"},
        {titulo: "Multiplique as duas diagonais", explicacao: "Calcule 12 · 8 antes de dividir por 2.", expressao: "A = 96 ÷ 2", foco: "96 ÷ 2"},
        {titulo: "Divida por 2 e verifique o resultado", explicacao: "Divida 96 por 2 para obter a área; conferindo, 12 · (8 ÷ 2) = 12 · 4 = 48 cm².", expressao: "A = 48 cm²", foco: "48 cm²"},
        {titulo: "Conclua com a alternativa", explicacao: "A área calculada corresponde à alternativa A.", expressao: "Alternativa A — 48 cm²", foco: "48 cm²", final: true, answer: "48 cm²"},
      ],
    },
    "geo-calc-54": {
      guiaRevisado: "item19AreaLosango",
      passosResolucao: [
        {titulo: "Identifique o que se pede", explicacao: "A pergunta pede a área do losango pelas suas diagonais.", expressao: "A = ?", foco: "A"},
        {titulo: "Registre as diagonais da figura", explicacao: "A figura mostra os comprimentos da diagonal maior e da diagonal menor.", expressao: "D = 16 cm,   d = 10 cm", foco: "16 cm"},
        {titulo: "Escreva a fórmula da área do losango", explicacao: "A área do losango é metade do produto das diagonais.", expressao: "A = (D · d) ÷ 2", foco: "(D · d) ÷ 2"},
        {titulo: "Interprete os símbolos e as unidades", explicacao: "Com D e d em centímetros, a área A é dada em cm².", expressao: "D, d em cm  →  A em cm²", foco: "cm²"},
        {titulo: "Substitua as diagonais na fórmula", explicacao: "Troque D por 16 e d por 10.", expressao: "A = (16 · 10) ÷ 2", foco: "10"},
        {titulo: "Multiplique as duas diagonais", explicacao: "Efetue 16 · 10 antes de tomar a metade.", expressao: "A = 160 ÷ 2", foco: "160 ÷ 2"},
        {titulo: "Divida por 2 e verifique o resultado", explicacao: "Divida 160 por 2 para encontrar a área; conferindo, (16 ÷ 2) · 10 = 8 · 10 = 80 cm².", expressao: "A = 80 cm²", foco: "80 cm²"},
        {titulo: "Conclua com a alternativa", explicacao: "A área calculada corresponde à alternativa B.", expressao: "Alternativa B — 80 cm²", foco: "80 cm²", final: true, answer: "80 cm²"},
      ],
    },
    "geo-calc-55": {
      guiaRevisado: "item19AreaLosango",
      passosResolucao: [
        {titulo: "Identifique o que se pede", explicacao: "A pergunta pede a medida da área do losango pelas diagonais.", expressao: "A = ?", foco: "A"},
        {titulo: "Registre as diagonais da figura", explicacao: "A figura informa os comprimentos da diagonal maior e da diagonal menor.", expressao: "D = 18 cm,   d = 12 cm", foco: "18 cm"},
        {titulo: "Escreva a fórmula da área do losango", explicacao: "A área do losango é metade do produto das duas diagonais.", expressao: "A = (D · d) ÷ 2", foco: "(D · d) ÷ 2"},
        {titulo: "Interprete os símbolos e as unidades", explicacao: "D e d estão em centímetros, logo a área A será dada em cm².", expressao: "D, d em cm  →  A em cm²", foco: "cm²"},
        {titulo: "Substitua as diagonais na fórmula", explicacao: "Troque D por 18 e d por 12.", expressao: "A = (18 · 12) ÷ 2", foco: "12"},
        {titulo: "Multiplique as duas diagonais", explicacao: "Calcule 18 · 12 antes de dividir por 2.", expressao: "A = 216 ÷ 2", foco: "216 ÷ 2"},
        {titulo: "Divida por 2 e verifique o resultado", explicacao: "Divida 216 por 2 para obter a área; conferindo, (18 ÷ 2) · 12 = 9 · 12 = 108 cm².", expressao: "A = 108 cm²", foco: "108 cm²"},
        {titulo: "Conclua com a alternativa", explicacao: "A área encontrada corresponde à alternativa C.", expressao: "Alternativa C — 108 cm²", foco: "108 cm²", final: true, answer: "108 cm²"},
      ],
    },
    "geo-calc-56": {
      guiaRevisado: "item19AreaLosango",
      passosResolucao: [
        {titulo: "Identifique o que se pede", explicacao: "A pergunta pede a medida da área do losango pelas diagonais.", expressao: "A = ?", foco: "A"},
        {titulo: "Registre as diagonais da figura", explicacao: "A figura mostra os comprimentos da diagonal maior e da diagonal menor.", expressao: "D = 20 cm,   d = 14 cm", foco: "20 cm"},
        {titulo: "Escreva a fórmula da área do losango", explicacao: "A área do losango é metade do produto de suas diagonais perpendiculares.", expressao: "A = (D · d) ÷ 2", foco: "(D · d) ÷ 2"},
        {titulo: "Interprete os símbolos e as unidades", explicacao: "Com D e d em centímetros, a área A é obtida em centímetros quadrados (cm²).", expressao: "D, d em cm  →  A em cm²", foco: "cm²"},
        {titulo: "Substitua as diagonais na fórmula", explicacao: "Troque D por 20 e d por 14.", expressao: "A = (20 · 14) ÷ 2", foco: "14"},
        {titulo: "Multiplique as duas diagonais", explicacao: "Efetue 20 · 14 antes de dividir por 2.", expressao: "A = 280 ÷ 2", foco: "280 ÷ 2"},
        {titulo: "Divida por 2 e verifique o resultado", explicacao: "Divida 280 por 2 para obter a área; conferindo, (20 ÷ 2) · 14 = 10 · 14 = 140 cm².", expressao: "A = 140 cm²", foco: "140 cm²"},
        {titulo: "Conclua com a alternativa", explicacao: "A área encontrada corresponde à alternativa D.", expressao: "Alternativa D — 140 cm²", foco: "140 cm²", final: true, answer: "140 cm²"},
      ],
    },
    "geo-calc-57": {
      guiaRevisado: "item19AreaRetanguloParalelogramo",
      passosResolucao: [
        {titulo: "Identifique o que se pede", explicacao: "A pergunta pede a medida da altura x do retângulo.", expressao: "x = ?", foco: "x"},
        {titulo: "Registre os dados da figura", explicacao: "O enunciado e a figura informam a área e a base do retângulo.", expressao: "A = 108 cm²,   b = 12 cm", foco: "A = 108 cm²"},
        {titulo: "Escreva a fórmula da área do retângulo", explicacao: "Relacione a área ao produto da base pela altura x.", expressao: "A = b · x", foco: "b · x"},
        {titulo: "Interprete os símbolos e as unidades", explicacao: "Com a área em cm² e a base em cm, a altura x será obtida em centímetros (cm).", expressao: "A em cm², b em cm  →  x em cm", foco: "x em cm"},
        {titulo: "Substitua os valores conhecidos", explicacao: "Troque A por 108 e b por 12 para montar a equação.", expressao: "108 = 12 · x", foco: "12"},
        {titulo: "Isole a incógnita x", explicacao: "Divida os dois lados da igualdade por 12.", expressao: "x = 108 ÷ 12", foco: "108 ÷ 12"},
        {titulo: "Efetue a divisão e verifique o resultado", explicacao: "Divida 108 por 12 para achar a altura; conferindo, 12 · 9 = 108 cm².", expressao: "x = 9 cm", foco: "9 cm"},
        {titulo: "Conclua com a alternativa", explicacao: "A altura encontrada corresponde à alternativa A.", expressao: "Alternativa A — 9 cm", foco: "9 cm", final: true, answer: "9 cm"},
      ],
    },
    "geo-calc-58": {
      guiaRevisado: "item19AreaTrapezio",
      passosResolucao: [
        {titulo: "Identifique o que se pede", explicacao: "A pergunta pede a medida da altura x do trapézio.", expressao: "x = ?", foco: "x"},
        {titulo: "Registre os dados conhecidos", explicacao: "O enunciado informa a área e a figura mostra as duas bases paralelas em centímetros: base maior 16 e base menor 8.", expressao: "A = 96 cm²,   B = 16,   b = 8 (em cm)", foco: "16"},
        {titulo: "Escreva a fórmula da área do trapézio", explicacao: "Relacione a área às bases paralelas B e b e à altura x.", expressao: "A = (B + b) · x ÷ 2", foco: "(B + b) · x ÷ 2"},
        {titulo: "Interprete os símbolos e as unidades", explicacao: "Com a área em cm² e as bases em cm, a altura x será dada em centímetros (cm).", expressao: "A em cm², B e b em cm  →  x em cm", foco: "x em cm"},
        {titulo: "Substitua os valores na fórmula", explicacao: "Troque A por 96, B por 16 e b por 8.", expressao: "96 = (16 + 8) · x ÷ 2", foco: "8"},
        {titulo: "Some as duas bases nos parênteses", explicacao: "Calcule 16 + 8 para simplificar a soma das bases.", expressao: "96 = 24 · x ÷ 2", foco: "24"},
        {titulo: "Desfaça a divisão por 2", explicacao: "Multiplique os dois lados por 2 para eliminar o divisor 2.", expressao: "24 · x = 2 · 96", foco: "2 · 96"},
        {titulo: "Multiplique a área por 2", explicacao: "Calcule 2 · 96 no segundo membro.", expressao: "24 · x = 192", foco: "192"},
        {titulo: "Isole a altura x", explicacao: "Divida os dois lados por 24.", expressao: "x = 192 ÷ 24", foco: "192 ÷ 24"},
        {titulo: "Efetue a divisão e verifique o resultado", explicacao: "Divida 192 por 24 para obter a altura; conferindo, (16 + 8) · 8 ÷ 2 = 24 · 8 ÷ 2 = 96 cm².", expressao: "x = 8 cm", foco: "8 cm"},
        {titulo: "Conclua com a alternativa", explicacao: "A altura encontrada corresponde à alternativa B.", expressao: "Alternativa B — 8 cm", foco: "8 cm", final: true, answer: "8 cm"},
      ],
    },
    "geo-calc-59": {
      guiaRevisado: "item19AreaLosango",
      passosResolucao: [
        {titulo: "Identifique o que se pede", explicacao: "A pergunta pede a medida da diagonal x do losango.", expressao: "x = ?", foco: "x"},
        {titulo: "Registre a área e a diagonal conhecida", explicacao: "O enunciado informa a área e a diagonal maior, também indicada na figura.", expressao: "A = 120 cm²,   D = 20 cm", foco: "20 cm"},
        {titulo: "Escreva a fórmula da área do losango", explicacao: "Relacione a área às diagonais D e x.", expressao: "A = (D · x) ÷ 2", foco: "(D · x) ÷ 2"},
        {titulo: "Interprete os símbolos e as unidades", explicacao: "Como A está em cm² e D em cm, a diagonal x será obtida em centímetros (cm).", expressao: "A em cm², D em cm  →  x em cm", foco: "x em cm"},
        {titulo: "Substitua os valores na fórmula", explicacao: "Troque A por 120 e D por 20 para montar a equação.", expressao: "120 = (20 · x) ÷ 2", foco: "120"},
        {titulo: "Desfaça a divisão por 2", explicacao: "Multiplique os dois lados por 2 para eliminar o divisor 2.", expressao: "20 · x = 2 · 120", foco: "2 · 120"},
        {titulo: "Multiplique a área por 2", explicacao: "Calcule 2 · 120 no lado direito.", expressao: "20 · x = 240", foco: "240"},
        {titulo: "Isole a diagonal x", explicacao: "Divida os dois lados por 20.", expressao: "x = 240 ÷ 20", foco: "240 ÷ 20"},
        {titulo: "Efetue a divisão e verifique o resultado", explicacao: "Divida 240 por 20 para achar a diagonal; conferindo, (20 · 12) ÷ 2 = 240 ÷ 2 = 120 cm².", expressao: "x = 12 cm", foco: "12 cm"},
        {titulo: "Conclua com a alternativa", explicacao: "A diagonal encontrada corresponde à alternativa C.", expressao: "Alternativa C — 12 cm", foco: "12 cm", final: true, answer: "12 cm"},
      ],
    },
    "geo-calc-60": {
      guiaRevisado: "item19AreaRetanguloParalelogramo",
      passosResolucao: [
        {titulo: "Identifique o que se pede", explicacao: "A pergunta pede o comprimento da base x do paralelogramo.", expressao: "x = ?", foco: "x"},
        {titulo: "Registre a área e a altura conhecidas", explicacao: "O enunciado informa a área e a figura indica a altura perpendicular à base x.", expressao: "A = 126 cm²,   h = 7 cm", foco: "7 cm"},
        {titulo: "Escreva a fórmula da área do paralelogramo", explicacao: "A área do paralelogramo é o produto da base x pela altura perpendicular h.", expressao: "A = x · h", foco: "x · h"},
        {titulo: "Interprete os símbolos e as unidades", explicacao: "Com a área em cm² e a altura em cm, a base x será obtida em centímetros (cm).", expressao: "A em cm², h em cm  →  x em cm", foco: "x em cm"},
        {titulo: "Substitua os valores na fórmula", explicacao: "Troque A por 126 e h por 7 para montar a equação.", expressao: "126 = x · 7", foco: "126"},
        {titulo: "Isole a base x", explicacao: "Divida os dois lados da igualdade por 7.", expressao: "x = 126 ÷ 7", foco: "126 ÷ 7"},
        {titulo: "Efetue a divisão e verifique o resultado", explicacao: "Divida 126 por 7 para obter a base; conferindo, 18 · 7 = 70 + 56 = 126 cm².", expressao: "x = 18 cm", foco: "18 cm"},
        {titulo: "Conclua com a alternativa", explicacao: "A medida da base encontrada corresponde à alternativa D.", expressao: "Alternativa D — 18 cm", foco: "18 cm", final: true, answer: "18 cm"},
      ],
    },
    // Item 30 — Conceitos — Prismas e cubo: área total e volume
    "geo-85": {
      guiaRevisado: "item30VolumeBlocoRetangular",
      passosResolucao: [
        {
          titulo: "Identifique o que a pergunta pede",
          explicacao:
            "Queremos reconhecer a expressão matemática que calcula o volume de um bloco retangular.",
          expressao: "volume = ?",
          foco: "volume = ?",
        },
        {
          titulo: "Leia as três dimensões na figura",
          explicacao:
            "O diagrama destaca as três arestas perpendiculares do bloco retangular; vamos representá-las pelos símbolos c, ℓ e h.",
          expressao: "c = comprimento ; ℓ = largura ; h = altura",
          foco: "comprimento",
        },
        {
          titulo: "Retome o conceito de volume",
          explicacao:
            "Volume mede quanto espaço tridimensional há dentro do sólido, contando quantos cubos unitários (1 × 1 × 1) o preenchem completamente.",
          expressao: "V = total de cubos unitários no bloco",
          foco: "V",
        },
        {
          titulo: "Conte os cubos da primeira camada",
          explicacao:
            "Na face retangular da base, cabem c fileiras com ℓ cubos unitários em cada uma; logo, uma camada de altura 1 contém o produto c · ℓ cubos.",
          expressao: "cubos na base = c · ℓ",
          foco: "c · ℓ",
        },
        {
          titulo: "Multiplique pelo número de camadas",
          explicacao:
            "Para preencher toda a elevação vertical h do bloco, empilham-se h camadas iguais à base, multiplicando o total da base por h.",
          expressao: "V = (c · ℓ) · h = c · ℓ · h",
          foco: "c · ℓ · h",
        },
        {
          titulo: "Confira a unidade do volume",
          explicacao:
            "Com c, ℓ e h em uma mesma unidade linear (como cm ou m), multiplicar as três medidas gera unidade cúbica (cm³ ou m³), própria de volume.",
          expressao: "cm · cm · cm = cm³",
          foco: "cm³",
        },
        {
          titulo: "Teste a alternativa A (soma)",
          explicacao:
            "Somar c + ℓ + h apenas junta comprimentos em linha reta e produz unidade linear (cm), não a contagem tridimensional em camadas (cm³).",
          expressao: "A ✗ (c + ℓ + h dá unidade linear)",
          foco: "A ✗",
        },
        {
          titulo: "Teste a alternativa C (área de triângulo)",
          explicacao:
            "Multiplicar só base e altura e dividir por 2 usa apenas duas dimensões e mede a área de um triângulo, em unidade quadrada.",
          expressao: "C ✗ (base × altura ÷ 2 é área)",
          foco: "C ✗",
        },
        {
          titulo: "Teste a alternativa D (duas dimensões)",
          explicacao:
            "A expressão 2 × c × ℓ envolve apenas duas dimensões (como dobrar a área de uma face), ignorando a terceira dimensão h do bloco.",
          expressao: "D ✗ (faltou a terceira dimensão h)",
          foco: "D ✗",
        },
        {
          titulo: "Substitua os símbolos pelos nomes da figura",
          explicacao:
            "Trocando c, ℓ e h pelos nomes das três dimensões marcados no diagrama, obtemos a fórmula do volume do bloco retangular.",
          expressao: "V = comprimento × largura × altura",
          foco: "largura",
        },
        {
          titulo: "Conclua com a alternativa",
          explicacao:
            "A única expressão que multiplica as três dimensões perpendiculares do bloco retangular está na alternativa B.",
          expressao: "Alternativa B — comprimento × largura × altura",
          foco: "comprimento × largura × altura",
          final: true,
          answer: "comprimento × largura × altura",
        },
      ],
    },
    // Item 31 — Cálculos — Prismas e cubo: área total e volume (cobre também Item 32 — Problemas)
    "geo-87": {
      guiaRevisado: "item31VolumeCubo",
      passosResolucao: [
        { titulo: "Identifique o que se pede", explicacao: "A pergunta pede o volume do cubo.", expressao: "V = ?", foco: "V" },
        { titulo: "Registre a medida da aresta", explicacao: "O enunciado e a figura informam a medida de cada aresta do cubo.", expressao: "a = 2 cm", foco: "2 cm" },
        { titulo: "Escreva a fórmula do volume do cubo", explicacao: "O volume do cubo é o produto da aresta por ela mesma três vezes.", expressao: "V = a³ = a · a · a", foco: "a · a · a" },
        { titulo: "Interprete o símbolo e a unidade", explicacao: "Como a aresta a está em centímetros, o volume V será dado em centímetros cúbicos (cm³).", expressao: "a em cm  →  V em cm³", foco: "cm³" },
        { titulo: "Substitua a aresta na fórmula", explicacao: "Troque a por 2 no produto dos três fatores.", expressao: "V = 2 · 2 · 2", foco: "2 · 2 · 2" },
        { titulo: "Multiplique os dois primeiros fatores", explicacao: "Calcule primeiro 2 · 2 = 4.", expressao: "V = 4 · 2", foco: "4 · 2" },
        { titulo: "Multiplique pelo terceiro fator e verifique", explicacao: "Efetue 4 · 2 para obter o volume; conferindo, 2³ = 8.", expressao: "V = 8 cm³", foco: "8 cm³" },
        { titulo: "Conclua com a alternativa", explicacao: "O volume calculado corresponde à alternativa C.", expressao: "Alternativa C — 8 cm³", foco: "8 cm³", final: true, answer: "8 cm³" },
      ],
    },
    "geo-89": {
      guiaRevisado: "item31VolumeBlocoRetangular",
      passosResolucao: [
        { titulo: "Identifique o que se pede", explicacao: "A pergunta pede o volume da caixa em formato de bloco retangular.", expressao: "V = ?", foco: "V" },
        { titulo: "Registre as dimensões da caixa", explicacao: "O enunciado e a figura informam comprimento, largura e altura em centímetros.", expressao: "c = 5 cm,   ℓ = 4 cm,   h = 3 cm", foco: "5 cm" },
        { titulo: "Escreva a fórmula do volume do bloco", explicacao: "O volume do bloco retangular é o produto das três dimensões.", expressao: "V = c · ℓ · h", foco: "c · ℓ · h" },
        { titulo: "Interprete os símbolos e as unidades", explicacao: "Como c, ℓ e h estão em centímetros, o volume V será obtido em cm³.", expressao: "c, ℓ, h em cm  →  V em cm³", foco: "cm³" },
        { titulo: "Substitua as medidas na fórmula", explicacao: "Troque c por 5, ℓ por 4 e h por 3.", expressao: "V = 5 · 4 · 3", foco: "4" },
        { titulo: "Multiplique comprimento por largura", explicacao: "Calcule primeiro 5 · 4 = 20, que representa a área da base.", expressao: "V = 20 · 3", foco: "20 · 3" },
        { titulo: "Multiplique pela altura e verifique", explicacao: "Efetue 20 · 3 para obter o volume; conferindo, 4 · 3 = 12 e 5 · 12 = 60 cm³.", expressao: "V = 60 cm³", foco: "60 cm³" },
        { titulo: "Conclua com a alternativa", explicacao: "O volume calculado corresponde à alternativa C.", expressao: "Alternativa C — 60 cm³", foco: "60 cm³", final: true, answer: "60 cm³" },
      ],
    },
    "geo-95": {
      guiaRevisado: "item31VolumeBlocoRetangular",
      passosResolucao: [
        { titulo: "Identifique o que se pede", explicacao: "A pergunta pede o volume do aquário em centímetros cúbicos.", expressao: "V = ?", foco: "V" },
        { titulo: "Registre as dimensões do aquário", explicacao: "O enunciado e a figura informam comprimento, largura e altura em centímetros.", expressao: "c = 50 cm,   ℓ = 30 cm,   h = 40 cm", foco: "50 cm" },
        { titulo: "Escreva a fórmula do volume do bloco", explicacao: "O volume de um bloco retangular é o produto do comprimento, da largura e da altura.", expressao: "V = c · ℓ · h", foco: "c · ℓ · h" },
        { titulo: "Interprete os símbolos e as unidades", explicacao: "Como c, ℓ e h estão em centímetros, o volume V será obtido em cm³.", expressao: "c, ℓ, h em cm  →  V em cm³", foco: "cm³" },
        { titulo: "Substitua as medidas na fórmula", explicacao: "Troque c por 50, ℓ por 30 e h por 40.", expressao: "V = 50 · 30 · 40", foco: "30" },
        { titulo: "Multiplique comprimento por largura", explicacao: "Calcule primeiro 50 · 30 = 1.500.", expressao: "V = 1.500 · 40", foco: "1.500 · 40" },
        { titulo: "Multiplique pela altura e verifique", explicacao: "Efetue 1.500 · 40 para obter o volume; conferindo, 30 · 40 = 1.200 e 50 · 1.200 = 60.000 cm³.", expressao: "V = 60.000 cm³", foco: "60.000 cm³" },
        { titulo: "Conclua com a alternativa", explicacao: "O volume calculado corresponde à alternativa C.", expressao: "Alternativa C — 60.000 cm³", foco: "60.000 cm³", final: true, answer: "60.000 cm³" },
      ],
    },
    "geo-97": {
      guiaRevisado: "item31VolumeCapacidadeLitros",
      passosResolucao: [
        { titulo: "Identifique o que se pede", explicacao: "A pergunta pede quantos litros cabem na piscina, isto é, sua capacidade em litros.", expressao: "C = ? (em litros)", foco: "litros" },
        { titulo: "Registre as dimensões da piscina", explicacao: "O enunciado e a figura informam comprimento, largura e altura em metros.", expressao: "c = 5 m,   ℓ = 3 m,   h = 1,5 m", foco: "1,5 m" },
        { titulo: "Escreva a fórmula do volume do bloco", explicacao: "Calcule primeiro o volume da piscina multiplicando as três dimensões.", expressao: "V = c · ℓ · h", foco: "c · ℓ · h" },
        { titulo: "Interprete as unidades e a equivalência", explicacao: "Com c, ℓ e h em metros, o volume V sai em m³; depois, usa-se que 1 m³ equivale a 1.000 L.", expressao: "c, ℓ, h em m  →  V em m³  →  1 m³ = 1.000 L", foco: "1.000 L" },
        { titulo: "Substitua as dimensões na fórmula", explicacao: "Troque c por 5, ℓ por 3 e h por 1,5.", expressao: "V = 5 · 3 · 1,5", foco: "5" },
        { titulo: "Multiplique comprimento por largura", explicacao: "Efetue primeiro 5 · 3 = 15.", expressao: "V = 15 · 1,5", foco: "15" },
        { titulo: "Multiplique pela altura em metros cúbicos", explicacao: "Calcule 15 · 1,5 (15 + 7,5) para obter o volume em m³.", expressao: "V = 22,5 m³", foco: "22,5 m³" },
        { titulo: "Monte a conversão de m³ para litros", explicacao: "Como cada 1 m³ comporta 1.000 L, multiplique o volume em m³ por 1.000.", expressao: "C = 22,5 · 1.000", foco: "1.000" },
        { titulo: "Efetue a conversão e verifique", explicacao: "Multiplique 22,5 por 1.000 para achar a capacidade em litros; conferindo, 22.500 ÷ 1.000 = 22,5 m³.", expressao: "C = 22.500 L", foco: "22.500 L" },
        { titulo: "Conclua com a alternativa", explicacao: "A capacidade calculada corresponde à alternativa D.", expressao: "Alternativa D — 22.500 L", foco: "22.500 L", final: true, answer: "22.500 L" },
      ],
    },
    "geo-calc-81": {
      guiaRevisado: "item31VolumeBlocoRetangular",
      passosResolucao: [
        { titulo: "Identifique o que se pede", explicacao: "A pergunta pede o volume do bloco retangular.", expressao: "V = ?", foco: "V" },
        { titulo: "Registre as dimensões da figura", explicacao: "A figura mostra comprimento, largura e altura em centímetros.", expressao: "c = 5 cm,   ℓ = 4 cm,   h = 3 cm", foco: "5 cm" },
        { titulo: "Escreva a fórmula do volume do bloco", explicacao: "O volume do bloco retangular é o produto das três dimensões.", expressao: "V = c · ℓ · h", foco: "c · ℓ · h" },
        { titulo: "Interprete os símbolos e as unidades", explicacao: "Com c, ℓ e h em centímetros, o volume V será dado em cm³.", expressao: "c, ℓ, h em cm  →  V em cm³", foco: "cm³" },
        { titulo: "Substitua as medidas na fórmula", explicacao: "Troque c por 5, ℓ por 4 e h por 3.", expressao: "V = 5 · 4 · 3", foco: "4" },
        { titulo: "Multiplique comprimento por largura", explicacao: "Efetue primeiro 5 · 4 = 20.", expressao: "V = 20 · 3", foco: "20 · 3" },
        { titulo: "Multiplique pela altura e verifique", explicacao: "Calcule 20 · 3 para obter o volume; conferindo, 4 · 3 = 12 e 5 · 12 = 60 cm³.", expressao: "V = 60 cm³", foco: "60 cm³" },
        { titulo: "Conclua com a alternativa", explicacao: "O volume encontrado corresponde à alternativa A.", expressao: "Alternativa A — 60 cm³", foco: "60 cm³", final: true, answer: "60 cm³" },
      ],
    },
    "geo-calc-82": {
      guiaRevisado: "item31VolumeBlocoRetangular",
      passosResolucao: [
        { titulo: "Identifique o que se pede", explicacao: "A pergunta pede o volume do bloco retangular.", expressao: "V = ?", foco: "V" },
        { titulo: "Registre as dimensões da figura", explicacao: "A figura indica comprimento, largura e altura em centímetros.", expressao: "c = 8 cm,   ℓ = 3 cm,   h = 2 cm", foco: "8 cm" },
        { titulo: "Escreva a fórmula do volume do bloco", explicacao: "O volume do bloco retangular é o produto das três dimensões.", expressao: "V = c · ℓ · h", foco: "c · ℓ · h" },
        { titulo: "Interprete os símbolos e as unidades", explicacao: "Com c, ℓ e h em centímetros, o volume V será obtido em cm³.", expressao: "c, ℓ, h em cm  →  V em cm³", foco: "cm³" },
        { titulo: "Substitua as medidas na fórmula", explicacao: "Troque c por 8, ℓ por 3 e h por 2.", expressao: "V = 8 · 3 · 2", foco: "3" },
        { titulo: "Multiplique comprimento por largura", explicacao: "Calcule primeiro 8 · 3 = 24.", expressao: "V = 24 · 2", foco: "24 · 2" },
        { titulo: "Multiplique pela altura e verifique", explicacao: "Efetue 24 · 2 para achar o volume; conferindo, 3 · 2 = 6 e 8 · 6 = 48 cm³.", expressao: "V = 48 cm³", foco: "48 cm³" },
        { titulo: "Conclua com a alternativa", explicacao: "O volume encontrado corresponde à alternativa B.", expressao: "Alternativa B — 48 cm³", foco: "48 cm³", final: true, answer: "48 cm³" },
      ],
    },
    "geo-calc-83": {
      guiaRevisado: "item31VolumeBlocoRetangular",
      passosResolucao: [
        { titulo: "Identifique o que se pede", explicacao: "A pergunta pede o volume do bloco retangular.", expressao: "V = ?", foco: "V" },
        { titulo: "Registre as dimensões da figura", explicacao: "A figura informa comprimento, largura e altura em centímetros.", expressao: "c = 6 cm,   ℓ = 5 cm,   h = 4 cm", foco: "6 cm" },
        { titulo: "Escreva a fórmula do volume do bloco", explicacao: "O volume do bloco retangular é o produto das três dimensões.", expressao: "V = c · ℓ · h", foco: "c · ℓ · h" },
        { titulo: "Interprete os símbolos e as unidades", explicacao: "Com c, ℓ e h em centímetros, o volume V será obtido em cm³.", expressao: "c, ℓ, h em cm  →  V em cm³", foco: "cm³" },
        { titulo: "Substitua as medidas na fórmula", explicacao: "Troque c por 6, ℓ por 5 e h por 4.", expressao: "V = 6 · 5 · 4", foco: "5" },
        { titulo: "Multiplique comprimento por largura", explicacao: "Calcule primeiro 6 · 5 = 30.", expressao: "V = 30 · 4", foco: "30 · 4" },
        { titulo: "Multiplique pela altura e verifique", explicacao: "Efetue 30 · 4 para achar o volume; conferindo, 5 · 4 = 20 e 6 · 20 = 120 cm³.", expressao: "V = 120 cm³", foco: "120 cm³" },
        { titulo: "Conclua com a alternativa", explicacao: "O volume encontrado corresponde à alternativa C.", expressao: "Alternativa C — 120 cm³", foco: "120 cm³", final: true, answer: "120 cm³" },
      ],
    },
    "geo-calc-84": {
      guiaRevisado: "item31VolumeBlocoRetangular",
      passosResolucao: [
        { titulo: "Identifique o que se pede", explicacao: "A pergunta pede o volume do bloco retangular.", expressao: "V = ?", foco: "V" },
        { titulo: "Registre as dimensões da figura", explicacao: "A figura apresenta comprimento, largura e altura em centímetros.", expressao: "c = 10 cm,   ℓ = 4 cm,   h = 2 cm", foco: "10 cm" },
        { titulo: "Escreva a fórmula do volume do bloco", explicacao: "O volume do bloco retangular é o produto das três dimensões.", expressao: "V = c · ℓ · h", foco: "c · ℓ · h" },
        { titulo: "Interprete os símbolos e as unidades", explicacao: "Com c, ℓ e h em centímetros, o volume V será obtido em cm³.", expressao: "c, ℓ, h em cm  →  V em cm³", foco: "cm³" },
        { titulo: "Substitua as medidas na fórmula", explicacao: "Troque c por 10, ℓ por 4 e h por 2.", expressao: "V = 10 · 4 · 2", foco: "4" },
        { titulo: "Multiplique comprimento por largura", explicacao: "Calcule primeiro 10 · 4 = 40.", expressao: "V = 40 · 2", foco: "40 · 2" },
        { titulo: "Multiplique pela altura e verifique", explicacao: "Efetue 40 · 2 para achar o volume; conferindo, 4 · 2 = 8 e 10 · 8 = 80 cm³.", expressao: "V = 80 cm³", foco: "80 cm³" },
        { titulo: "Conclua com a alternativa", explicacao: "O volume encontrado corresponde à alternativa D.", expressao: "Alternativa D — 80 cm³", foco: "80 cm³", final: true, answer: "80 cm³" },
      ],
    },
    "geo-calc-85": {
      guiaRevisado: "item31VolumeCubo",
      passosResolucao: [
        { titulo: "Identifique o que se pede", explicacao: "A pergunta pede o volume do cubo.", expressao: "V = ?", foco: "V" },
        { titulo: "Registre a aresta da figura", explicacao: "A figura indica que a aresta do cubo mede 3 cm.", expressao: "a = 3 cm", foco: "3 cm" },
        { titulo: "Escreva a fórmula do volume do cubo", explicacao: "O volume do cubo é a medida da aresta elevada ao cubo.", expressao: "V = a³ = a · a · a", foco: "a · a · a" },
        { titulo: "Interprete o símbolo e a unidade", explicacao: "Com a aresta a em centímetros, o volume V será obtido em cm³.", expressao: "a em cm  →  V em cm³", foco: "cm³" },
        { titulo: "Substitua a aresta na fórmula", explicacao: "Troque a por 3 nos três fatores.", expressao: "V = 3 · 3 · 3", foco: "3 · 3 · 3" },
        { titulo: "Multiplique os dois primeiros fatores", explicacao: "Calcule primeiro 3 · 3 = 9.", expressao: "V = 9 · 3", foco: "9 · 3" },
        { titulo: "Multiplique pelo terceiro fator e verifique", explicacao: "Efetue 9 · 3 para obter o volume; conferindo, 3³ = 27.", expressao: "V = 27 cm³", foco: "27 cm³" },
        { titulo: "Conclua com a alternativa", explicacao: "O volume calculado corresponde à alternativa A.", expressao: "Alternativa A — 27 cm³", foco: "27 cm³", final: true, answer: "27 cm³" },
      ],
    },
    "geo-calc-86": {
      guiaRevisado: "item31VolumeCubo",
      passosResolucao: [
        { titulo: "Identifique o que se pede", explicacao: "A pergunta pede o volume do cubo.", expressao: "V = ?", foco: "V" },
        { titulo: "Registre a aresta da figura", explicacao: "A figura indica que a aresta do cubo mede 4 cm.", expressao: "a = 4 cm", foco: "4 cm" },
        { titulo: "Escreva a fórmula do volume do cubo", explicacao: "O volume do cubo é a medida da aresta elevada ao cubo.", expressao: "V = a³ = a · a · a", foco: "a · a · a" },
        { titulo: "Interprete o símbolo e a unidade", explicacao: "Com a aresta a em centímetros, o volume V será dado em cm³.", expressao: "a em cm  →  V em cm³", foco: "cm³" },
        { titulo: "Substitua a aresta na fórmula", explicacao: "Troque a por 4 nos três fatores.", expressao: "V = 4 · 4 · 4", foco: "4 · 4 · 4" },
        { titulo: "Multiplique os dois primeiros fatores", explicacao: "Calcule primeiro 4 · 4 = 16.", expressao: "V = 16 · 4", foco: "16 · 4" },
        { titulo: "Multiplique pelo terceiro fator e verifique", explicacao: "Efetue 16 · 4 para obter o volume; conferindo, 4³ = 64.", expressao: "V = 64 cm³", foco: "64 cm³" },
        { titulo: "Conclua com a alternativa", explicacao: "O volume calculado corresponde à alternativa B.", expressao: "Alternativa B — 64 cm³", foco: "64 cm³", final: true, answer: "64 cm³" },
      ],
    },
    "geo-calc-89": {
      guiaRevisado: "item31VolumeCapacidadeLitros",
      passosResolucao: [
        { titulo: "Identifique o que se pede", explicacao: "A pergunta pede a capacidade da caixa em litros.", expressao: "C = ? (em litros)", foco: "litros" },
        { titulo: "Registre as dimensões da caixa", explicacao: "A figura mostra comprimento, largura e altura em centímetros.", expressao: "c = 50 cm,   ℓ = 30 cm,   h = 20 cm", foco: "50 cm" },
        { titulo: "Escreva a fórmula do volume do bloco", explicacao: "Calcule primeiro o volume geométrico multiplicando as três dimensões.", expressao: "V = c · ℓ · h", foco: "c · ℓ · h" },
        { titulo: "Interprete as unidades e a equivalência", explicacao: "Com medidas em cm, o volume V sai em cm³; depois, usa-se que 1 L equivale a 1.000 cm³.", expressao: "c, ℓ, h em cm  →  V em cm³  →  1 L = 1.000 cm³", foco: "1.000 cm³" },
        { titulo: "Substitua as dimensões na fórmula", explicacao: "Troque c por 50, ℓ por 30 e h por 20.", expressao: "V = 50 · 30 · 20", foco: "20" },
        { titulo: "Multiplique comprimento por largura", explicacao: "Calcule primeiro 50 · 30 = 1.500.", expressao: "V = 1.500 · 20", foco: "1.500" },
        { titulo: "Multiplique pela altura em cm³", explicacao: "Efetue 1.500 · 20 para obter o volume em centímetros cúbicos.", expressao: "V = 30.000 cm³", foco: "30.000 cm³" },
        { titulo: "Monte a conversão de cm³ para litros", explicacao: "Como cada 1 L corresponde a 1.000 cm³, divida o volume em cm³ por 1.000.", expressao: "C = 30.000 ÷ 1.000", foco: "1.000" },
        { titulo: "Efetue a divisão e verifique", explicacao: "Divida 30.000 por 1.000 para obter a capacidade em litros; conferindo, 30 · 1.000 = 30.000 cm³.", expressao: "C = 30 L", foco: "30 L" },
        { titulo: "Conclua com a alternativa", explicacao: "A capacidade encontrada corresponde à alternativa A.", expressao: "Alternativa A — 30 L", foco: "30 L", final: true, answer: "30 L" },
      ],
    },
    "geo-calc-90": {
      guiaRevisado: "item31VolumeCapacidadeLitros",
      passosResolucao: [
        { titulo: "Identifique o que se pede", explicacao: "A pergunta pede a capacidade da caixa em litros.", expressao: "C = ? (em litros)", foco: "litros" },
        { titulo: "Registre as dimensões da caixa", explicacao: "A figura mostra comprimento, largura e altura em centímetros.", expressao: "c = 40 cm,   ℓ = 25 cm,   h = 20 cm", foco: "40 cm" },
        { titulo: "Escreva a fórmula do volume do bloco", explicacao: "Calcule primeiro o volume geométrico multiplicando as três dimensões.", expressao: "V = c · ℓ · h", foco: "c · ℓ · h" },
        { titulo: "Interprete as unidades e a equivalência", explicacao: "Com medidas em cm, o volume V sai em cm³; depois, usa-se que 1 L equivale a 1.000 cm³.", expressao: "c, ℓ, h em cm  →  V em cm³  →  1 L = 1.000 cm³", foco: "1.000 cm³" },
        { titulo: "Substitua as dimensões na fórmula", explicacao: "Troque c por 40, ℓ por 25 e h por 20.", expressao: "V = 40 · 25 · 20", foco: "25" },
        { titulo: "Multiplique comprimento por largura", explicacao: "Calcule primeiro 40 · 25 = 1.000.", expressao: "V = 1.000 · 20", foco: "1.000" },
        { titulo: "Multiplique pela altura em cm³", explicacao: "Efetue 1.000 · 20 para obter o volume em centímetros cúbicos.", expressao: "V = 20.000 cm³", foco: "20.000 cm³" },
        { titulo: "Monte a conversão de cm³ para litros", explicacao: "Como cada 1 L corresponde a 1.000 cm³, divida o volume em cm³ por 1.000.", expressao: "C = 20.000 ÷ 1.000", foco: "1.000" },
        { titulo: "Efetue a divisão e verifique", explicacao: "Divida 20.000 por 1.000 para obter a capacidade em litros; conferindo, 20 · 1.000 = 20.000 cm³.", expressao: "C = 20 L", foco: "20 L" },
        { titulo: "Conclua com a alternativa", explicacao: "A capacidade encontrada corresponde à alternativa B.", expressao: "Alternativa B — 20 L", foco: "20 L", final: true, answer: "20 L" },
      ],
    },
    "geo-calc-91": {
      guiaRevisado: "item31VolumeCapacidadeLitros",
      passosResolucao: [
        { titulo: "Identifique o que se pede", explicacao: "A pergunta pede a capacidade da caixa em litros.", expressao: "C = ? (em litros)", foco: "litros" },
        { titulo: "Registre as dimensões da caixa", explicacao: "A figura mostra comprimento, largura e altura em centímetros.", expressao: "c = 60 cm,   ℓ = 40 cm,   h = 25 cm", foco: "60 cm" },
        { titulo: "Escreva a fórmula do volume do bloco", explicacao: "Calcule primeiro o volume geométrico multiplicando as três dimensões.", expressao: "V = c · ℓ · h", foco: "c · ℓ · h" },
        { titulo: "Interprete as unidades e a equivalência", explicacao: "Com medidas em cm, o volume V sai em cm³; depois, usa-se que 1 L equivale a 1.000 cm³.", expressao: "c, ℓ, h em cm  →  V em cm³  →  1 L = 1.000 cm³", foco: "1.000 cm³" },
        { titulo: "Substitua as dimensões na fórmula", explicacao: "Troque c por 60, ℓ por 40 e h por 25.", expressao: "V = 60 · 40 · 25", foco: "25" },
        { titulo: "Multiplique comprimento por largura", explicacao: "Calcule primeiro 60 · 40 = 2.400.", expressao: "V = 2.400 · 25", foco: "2.400" },
        { titulo: "Multiplique pela altura em cm³", explicacao: "Efetue 2.400 · 25 (2.400 · 100 ÷ 4) para obter o volume em centímetros cúbicos.", expressao: "V = 60.000 cm³", foco: "60.000 cm³" },
        { titulo: "Monte a conversão de cm³ para litros", explicacao: "Como cada 1 L corresponde a 1.000 cm³, divida o volume em cm³ por 1.000.", expressao: "C = 60.000 ÷ 1.000", foco: "1.000" },
        { titulo: "Efetue a divisão e verifique", explicacao: "Divida 60.000 por 1.000 para obter a capacidade em litros; conferindo, 60 · 1.000 = 60.000 cm³.", expressao: "C = 60 L", foco: "60 L" },
        { titulo: "Conclua com a alternativa", explicacao: "A capacidade encontrada corresponde à alternativa C.", expressao: "Alternativa C — 60 L", foco: "60 L", final: true, answer: "60 L" },
      ],
    },
    "geo-calc-92": {
      guiaRevisado: "item31VolumeCapacidadeLitros",
      passosResolucao: [
        { titulo: "Identifique o que se pede", explicacao: "A pergunta pede a capacidade da caixa em litros.", expressao: "C = ? (em litros)", foco: "litros" },
        { titulo: "Registre as dimensões da caixa", explicacao: "A figura mostra comprimento, largura e altura em centímetros.", expressao: "c = 80 cm,   ℓ = 50 cm,   h = 25 cm", foco: "80 cm" },
        { titulo: "Escreva a fórmula do volume do bloco", explicacao: "Calcule primeiro o volume geométrico multiplicando as três dimensões.", expressao: "V = c · ℓ · h", foco: "c · ℓ · h" },
        { titulo: "Interprete as unidades e a equivalência", explicacao: "Com medidas em cm, o volume V sai em cm³; depois, usa-se que 1 L equivale a 1.000 cm³.", expressao: "c, ℓ, h em cm  →  V em cm³  →  1 L = 1.000 cm³", foco: "1.000 cm³" },
        { titulo: "Substitua as dimensões na fórmula", explicacao: "Troque c por 80, ℓ por 50 e h por 25.", expressao: "V = 80 · 50 · 25", foco: "25" },
        { titulo: "Multiplique comprimento por largura", explicacao: "Calcule primeiro 80 · 50 = 4.000.", expressao: "V = 4.000 · 25", foco: "4.000" },
        { titulo: "Multiplique pela altura em cm³", explicacao: "Efetue 4.000 · 25 (4 · 25 = 100, com três zeros) para obter o volume em centímetros cúbicos.", expressao: "V = 100.000 cm³", foco: "100.000 cm³" },
        { titulo: "Monte a conversão de cm³ para litros", explicacao: "Como cada 1 L corresponde a 1.000 cm³, divida o volume em cm³ por 1.000.", expressao: "C = 100.000 ÷ 1.000", foco: "1.000" },
        { titulo: "Efetue a divisão e verifique", explicacao: "Divida 100.000 por 1.000 para obter a capacidade em litros; conferindo, 100 · 1.000 = 100.000 cm³.", expressao: "C = 100 L", foco: "100 L" },
        { titulo: "Conclua com a alternativa", explicacao: "A capacidade encontrada corresponde à alternativa D.", expressao: "Alternativa D — 100 L", foco: "100 L", final: true, answer: "100 L" },
      ],
    },
    // Item 20 — Cálculos — Figuras compostas e regiões sombreadas
    "geo-98": {
      guiaRevisado: "item20SomaDeAreas",
      passosResolucao: [
        {titulo: "Identifique a área procurada", explicacao: "A pergunta pede a superfície de todo o terreno, formado por um retângulo e um triângulo.", expressao: "Área total = ?", foco: "Área total"},
        {titulo: "Relacione o total às partes", explicacao: "As duas partes formam todo o terreno e não se sobrepõem; por isso, cada região é contada uma vez e as áreas se somam.", expressao: "Área total = A do retângulo + A do triângulo", foco: "A do retângulo + A do triângulo"},
        {titulo: "Registre a base do retângulo", explicacao: "Dado do enunciado, marcado sob o retângulo na figura.", expressao: "B = 10 m", foco: "10 m"},
        {titulo: "Registre a altura do retângulo", explicacao: "Dado do enunciado, marcado à esquerda do retângulo na figura.", expressao: "H = 6 m", foco: "H"},
        {titulo: "Registre a base do triângulo", explicacao: "Dado do enunciado, marcado sob o triângulo na figura. Não é a altura do retângulo: são segmentos diferentes com o mesmo comprimento.", expressao: "b = 6 m", foco: "b"},
        {titulo: "Registre a altura do triângulo", explicacao: "O ângulo reto na figura mostra que esse segmento é perpendicular à base do triângulo.", expressao: "h = 4 m", foco: "4 m"},
        {titulo: "Escreva a fórmula do retângulo", explicacao: "Base × altura conta os quadrados de 1 m² que cobrem o retângulo. Com B e H em metros, a área fica em m².", expressao: "A do retângulo = B × H", foco: "B × H"},
        {titulo: "Substitua as medidas do retângulo", explicacao: "Troque B por 10 m e H por 6 m.", expressao: "A do retângulo = 10 m × 6 m", foco: "10 m"},
        {titulo: "Multiplique os lados do retângulo", explicacao: "10 vezes 6 é 60, e m × m = m².", expressao: "A do retângulo = 60 m²", foco: "60 m²"},
        {titulo: "Escreva a fórmula do triângulo", explicacao: "O triângulo é metade de um paralelogramo de mesma base b e mesma altura perpendicular h. Com b e h em metros, a área fica em m².", expressao: "A do triângulo = (b × h) ÷ 2", foco: "b × h"},
        {titulo: "Substitua as medidas do triângulo", explicacao: "Troque b por 6 m e h por 4 m.", expressao: "A do triângulo = (6 m × 4 m) ÷ 2", foco: "4 m"},
        {titulo: "Multiplique a base pela altura do triângulo", explicacao: "6 vezes 4 é 24, e m × m = m². Falta a divisão por 2.", expressao: "A do triângulo = 24 m² ÷ 2", foco: "24 m²"},
        {titulo: "Divida por 2 o produto do triângulo", explicacao: "Metade de 24 é 12.", expressao: "A do triângulo = 12 m²", foco: "12 m²"},
        {titulo: "Substitua as áreas na soma", explicacao: "As duas áreas estão em m² e podem ser somadas.", expressao: "Área total = 60 m² + 12 m²", foco: "60 m² + 12 m²"},
        {titulo: "Some as áreas das partes", explicacao: "60 mais 12 é 72; a unidade continua m².", expressao: "Área total = 72 m²", foco: "72 m²"},
        {titulo: "Verifique retirando o triângulo", explicacao: "Retirar a área do triângulo do total deve deixar exatamente a área do retângulo, que é 60 m².", expressao: "72 m² − 12 m² = 60 m²", foco: "60 m²"},
        {titulo: "Conclua com a alternativa", explicacao: "A alternativa que corresponde ao resultado verificado é a correta.", expressao: "Alternativa B — 72 m²", foco: "72 m²", final: true, answer: "72 m²"},
      ],
    },
    "geo-calc-97": {
      guiaRevisado: "item20AreaComRecorte",
      passosResolucao: [
        {titulo: "Identifique a área procurada", explicacao: "A pergunta pede a superfície da placa que sobra depois da retirada do recorte tracejado.", expressao: "Área restante = ?", foco: "Área restante"},
        {titulo: "Relacione a sobra à placa inteira", explicacao: "A placa inteira é formada pela parte que sobra e pelo recorte. Retirando a área do recorte, fica a área restante.", expressao: "Área restante = A da placa inteira − A do recorte", foco: "A da placa inteira − A do recorte"},
        {titulo: "Leia a base da placa inteira", explicacao: "Essa medida está marcada sob a figura e vale para a base completa, incluindo o trecho do recorte.", expressao: "B = 14 cm", foco: "14 cm"},
        {titulo: "Leia a altura da placa inteira", explicacao: "Essa medida está marcada à esquerda da figura.", expressao: "H = 8 cm", foco: "8 cm"},
        {titulo: "Leia o primeiro lado do recorte", explicacao: "O rótulo do retângulo tracejado traz dois lados; o primeiro número é 4. A unidade cm vale para os dois.", expressao: "Rótulo 4 × 2 cm: b = 4 cm", foco: "2 cm"},
        {titulo: "Leia o segundo lado do recorte", explicacao: "O segundo número do mesmo rótulo é o outro lado do recorte.", expressao: "h = 2 cm", foco: "2 cm"},
        {titulo: "Escreva a fórmula da placa inteira", explicacao: "A placa inteira é um retângulo: base × altura conta os quadrados de 1 cm² que a cobrem. Com B e H em centímetros, a área fica em cm².", expressao: "A da placa inteira = B × H", foco: "B × H"},
        {titulo: "Substitua as medidas da placa inteira", explicacao: "Troque B por 14 cm e H por 8 cm.", expressao: "A da placa inteira = 14 cm × 8 cm", foco: "14 cm × 8 cm"},
        {titulo: "Multiplique os lados da placa inteira", explicacao: "14 vezes 8 é 112, e cm × cm = cm². Essa área ainda inclui o recorte.", expressao: "A da placa inteira = 112 cm²", foco: "112 cm²"},
        {titulo: "Escreva a fórmula do recorte", explicacao: "O recorte também é um retângulo; sua área é o produto dos lados b e h. Com b e h em centímetros, a área fica em cm².", expressao: "A do recorte = b × h", foco: "b × h"},
        {titulo: "Substitua as medidas do recorte", explicacao: "Troque b por 4 cm e h por 2 cm.", expressao: "A do recorte = 4 cm × 2 cm", foco: "2 cm"},
        {titulo: "Multiplique os lados do recorte", explicacao: "4 vezes 2 é 8, e cm × cm = cm².", expressao: "A do recorte = 8 cm²", foco: "8 cm²"},
        {titulo: "Substitua as áreas na subtração", explicacao: "As duas áreas estão em cm². Retire a do recorte da área inteira.", expressao: "Área restante = 112 cm² − 8 cm²", foco: "112 cm² − 8 cm²"},
        {titulo: "Subtraia a área do recorte", explicacao: "112 menos 8 é 104; a unidade continua cm².", expressao: "Área restante = 104 cm²", foco: "104 cm²"},
        {titulo: "Verifique recolocando o recorte", explicacao: "A sobra mais o recorte deve formar a placa inteira, cuja área é 112 cm².", expressao: "104 cm² + 8 cm² = 112 cm²", foco: "112 cm²"},
        {titulo: "Conclua com a alternativa", explicacao: "A alternativa que corresponde ao resultado verificado é a correta.", expressao: "Alternativa A — 104 cm²", foco: "104 cm²", final: true, answer: "104 cm²"},
      ],
    },
    // Item 22 — Cálculos — Problemas do cotidiano: pisos, terrenos, pintura, custo por m²
    "geo-18": {
      guiaRevisado: "item22BaseDoTriangulo",
      passosResolucao: [
        {titulo: "Identifique a medida procurada", explicacao: "A pergunta pede o comprimento da base do terreno, marcada com b na figura.", expressao: "b = ?", foco: "b = ?"},
        {titulo: "Registre a área do terreno", explicacao: "Dado do enunciado, marcado na figura.", expressao: "A = 84 m²", foco: "84 m²"},
        {titulo: "Registre a altura do terreno", explicacao: "O segmento tracejado forma 90° com a base; portanto, é a altura relativa à base procurada.", expressao: "h = 12 m", foco: "12 m"},
        {titulo: "Escreva a fórmula da área do triângulo", explicacao: "Dois triângulos iguais formam um paralelogramo de área b × h; um triângulo ocupa metade dessa área.", expressao: "A = (b × h) ÷ 2", foco: "b × h"},
        {titulo: "Interprete os símbolos", explicacao: "A é a área, b é a base e h é a altura perpendicular à base. Com b e h em metros, A fica em metros quadrados.", expressao: "b, h em m → A em m²", foco: "A em m²"},
        {titulo: "Substitua os dados na fórmula", explicacao: "Troque A por 84 m² e h por 12 m; b continua desconhecida.", expressao: "84 m² = (b × 12 m) ÷ 2", foco: "84 m² = (b × 12 m)"},
        {titulo: "Desfaça a divisão por 2", explicacao: "Multiplique os dois lados por 2. No lado direito, a multiplicação por 2 cancela a divisão por 2.", expressao: "84 m² × 2 = b × 12 m", foco: "84 m²"},
        {titulo: "Dobre a área", explicacao: "84 vezes 2 é 168; a unidade continua m².", expressao: "168 m² = b × 12 m", foco: "168 m²"},
        {titulo: "Isole a base", explicacao: "Divida os dois lados por 12 m, que não é zero. No lado direito, sobra apenas b.", expressao: "168 m² ÷ 12 m = b", foco: "12 m"},
        {titulo: "Escreva a base no lado esquerdo", explicacao: "Trocar os dois lados de posição não altera a igualdade.", expressao: "b = 168 m² ÷ 12 m", foco: "b ="},
        {titulo: "Divida o dobro da área pela altura", explicacao: "168 dividido por 12 é 14, e m² ÷ m = m. A base é um comprimento.", expressao: "b = 14 m", foco: "14 m"},
        {titulo: "Verifique o dobro da área", explicacao: "A área do triângulo é metade de base × altura. Por isso, esse produto deve ser igual ao dobro da área, que é 168 m².", expressao: "14 m × 12 m = 168 m²", foco: "12 m"},
        {titulo: "Conclua com a alternativa", explicacao: "A alternativa que corresponde ao resultado verificado é a correta.", expressao: "Alternativa C — 14 m", foco: "14 m", final: true, answer: "14 m"},
      ],
    },
    "geo-93": {
      guiaRevisado: "item22AreaDoRetangulo",
      passosResolucao: [
        {titulo: "Identifique a área procurada", explicacao: "A pergunta pede a medida da superfície do terreno, e não a medida do contorno.", expressao: "A = ?", foco: "A"},
        {titulo: "Registre a base do terreno", explicacao: "Dado do enunciado, marcado sob o retângulo na figura.", expressao: "b = 15 m", foco: "15 m"},
        {titulo: "Registre a altura do retângulo", explicacao: "Dado do enunciado, marcado junto ao lado vertical do retângulo. No terreno, essa medida é a largura.", expressao: "h = 8 m", foco: "8 m"},
        {titulo: "Escreva a fórmula da área do retângulo", explicacao: "Cada fileira tem b quadrados de 1 m², e há h fileiras; o produto conta todos os quadrados da superfície.", expressao: "A = b × h", foco: "b × h"},
        {titulo: "Interprete os símbolos", explicacao: "A é a área, e b e h são dois lados vizinhos do retângulo. Com os lados em metros, A fica em metros quadrados.", expressao: "b, h em m → A em m²", foco: "A em m²"},
        {titulo: "Substitua as medidas do terreno", explicacao: "Troque b por 15 m e h por 8 m. As duas medidas já estão em metros.", expressao: "A = 15 m × 8 m", foco: "15 m × 8 m"},
        {titulo: "Multiplique os lados do terreno", explicacao: "15 vezes 8 é 120, e m × m = m².", expressao: "A = 120 m²", foco: "120 m²"},
        {titulo: "Verifique recuperando a altura", explicacao: "Dividir a área pela base deve devolver a altura do retângulo, que é 8 m.", expressao: "120 m² ÷ 15 m = 8 m", foco: "8 m"},
        {titulo: "Conclua com a alternativa", explicacao: "A alternativa que corresponde ao resultado verificado é a correta.", expressao: "Alternativa C — 120 m²", foco: "120 m²", final: true, answer: "120 m²"},
      ],
    },
    "geo-94": {
      guiaRevisado: "item22AreaUtil",
      passosResolucao: [
        {titulo: "Identifique a área procurada", explicacao: "A pergunta pede a superfície da parede que receberá tinta; a porta não será pintada.", expressao: "Área pintada = ?", foco: "Área pintada"},
        {titulo: "Relacione a pintura à parede inteira", explicacao: "A parede inteira é formada pela parte pintada e pela porta, sem sobreposição. Retirando a porta, fica a parte pintada.", expressao: "Área pintada = A da parede inteira − A da porta", foco: "A da parede inteira − A da porta"},
        {titulo: "Registre a base da parede", explicacao: "Dado do enunciado, marcado sob a figura. Vale para a base completa, incluindo o trecho da porta.", expressao: "b = 6 m", foco: "6 m"},
        {titulo: "Registre a altura da parede", explicacao: "Dado do enunciado, marcado à esquerda da figura.", expressao: "h = 3 m", foco: "3 m"},
        {titulo: "Registre a área da porta", explicacao: "A unidade m² mostra que esse dado já é uma área; não é preciso conhecer os lados da porta.", expressao: "A da porta = 2 m²", foco: "2 m²"},
        {titulo: "Escreva a fórmula da parede inteira", explicacao: "A parede é um retângulo de lados vizinhos b e h. O produto conta os quadrados de 1 m² que a cobrem. Com b e h em metros, a área fica em m².", expressao: "A da parede inteira = b × h", foco: "b × h"},
        {titulo: "Substitua as medidas da parede", explicacao: "Troque b por 6 m e h por 3 m.", expressao: "A da parede inteira = 6 m × 3 m", foco: "6 m × 3 m"},
        {titulo: "Multiplique os lados da parede", explicacao: "6 vezes 3 é 18, e m × m = m². Essa área ainda inclui a porta.", expressao: "A da parede inteira = 18 m²", foco: "18 m²"},
        {titulo: "Substitua as áreas na subtração", explicacao: "As duas áreas estão em m². Retire a da porta da área inteira.", expressao: "Área pintada = 18 m² − 2 m²", foco: "18 m² − 2 m²"},
        {titulo: "Subtraia a área da porta", explicacao: "18 menos 2 é 16; a unidade continua m².", expressao: "Área pintada = 16 m²", foco: "16 m²"},
        {titulo: "Verifique recolocando a porta", explicacao: "A parte pintada mais a porta deve formar a parede inteira, cuja área é 18 m².", expressao: "16 m² + 2 m² = 18 m²", foco: "18 m²"},
        {titulo: "Conclua com a alternativa", explicacao: "A alternativa que corresponde ao resultado verificado é a correta.", expressao: "Alternativa B — 16 m²", foco: "16 m²", final: true, answer: "16 m²"},
      ],
    },
    "geo-calc-98": {
      guiaRevisado: "item22AreaUtil",
      passosResolucao: [
        {titulo: "Identifique a área procurada", explicacao: "A pergunta pede a superfície da parede que receberá tinta; a abertura tracejada não será pintada.", expressao: "Área pintada = ?", foco: "Área pintada"},
        {titulo: "Relacione a pintura à parede inteira", explicacao: "A parede inteira é formada pela parte pintada e pela abertura, sem sobreposição. Retirando a abertura, fica a parte pintada.", expressao: "Área pintada = A da parede inteira − A da abertura", foco: "A da parede inteira − A da abertura"},
        {titulo: "Leia a base da parede", explicacao: "Essa medida está marcada sob a figura e vale para a base completa, incluindo o trecho da abertura.", expressao: "B = 8 m", foco: "8 m"},
        {titulo: "Leia a altura da parede", explicacao: "Essa medida está marcada à esquerda da figura.", expressao: "H = 4 m", foco: "4 m"},
        {titulo: "Leia o primeiro lado da abertura", explicacao: "O rótulo do retângulo tracejado traz dois lados; o primeiro número é 2,5. A unidade m vale para os dois.", expressao: "Rótulo 2,5 × 2 m: b = 2,5 m", foco: "2 m"},
        {titulo: "Leia o segundo lado da abertura", explicacao: "O segundo número do mesmo rótulo é o outro lado da abertura.", expressao: "h = 2 m", foco: "2 m"},
        {titulo: "Escreva a fórmula da parede inteira", explicacao: "A parede inteira é um retângulo: base × altura conta os quadrados de 1 m² que a cobrem. Com B e H em metros, a área fica em m².", expressao: "A da parede inteira = B × H", foco: "B × H"},
        {titulo: "Substitua as medidas da parede", explicacao: "Troque B por 8 m e H por 4 m.", expressao: "A da parede inteira = 8 m × 4 m", foco: "8 m × 4 m"},
        {titulo: "Multiplique os lados da parede", explicacao: "8 vezes 4 é 32, e m × m = m². Essa área ainda inclui a abertura.", expressao: "A da parede inteira = 32 m²", foco: "32 m²"},
        {titulo: "Escreva a fórmula da abertura", explicacao: "A abertura também é um retângulo; sua área é o produto dos lados b e h. Com b e h em metros, a área fica em m².", expressao: "A da abertura = b × h", foco: "b × h"},
        {titulo: "Substitua as medidas da abertura", explicacao: "Troque b por 2,5 m e h por 2 m.", expressao: "A da abertura = 2,5 m × 2 m", foco: "2,5 m × 2 m"},
        {titulo: "Multiplique os lados da abertura", explicacao: "2,5 vezes 2 é 5, e m × m = m².", expressao: "A da abertura = 5 m²", foco: "5 m²"},
        {titulo: "Substitua as áreas na subtração", explicacao: "As duas áreas estão em m². Retire a da abertura da área inteira.", expressao: "Área pintada = 32 m² − 5 m²", foco: "32 m² − 5 m²"},
        {titulo: "Subtraia a área da abertura", explicacao: "32 menos 5 é 27; a unidade continua m².", expressao: "Área pintada = 27 m²", foco: "27 m²"},
        {titulo: "Verifique recolocando a abertura", explicacao: "A parte pintada mais a abertura deve formar a parede inteira, cuja área é 32 m².", expressao: "27 m² + 5 m² = 32 m²", foco: "32 m²"},
        {titulo: "Conclua com a alternativa", explicacao: "A alternativa que corresponde ao resultado verificado é a correta.", expressao: "Alternativa B — 27 m²", foco: "27 m²", final: true, answer: "27 m²"},
      ],
    },
    // Item 24 — Conceitos — Unidades de comprimento, área, volume e capacidade; conversões
    "geo-81": {
      guiaRevisado: "item24UnidadeSuperficie",
      passosResolucao: [
        {titulo: "Identifique a unidade pedida", explicacao: "A pergunta não pede o valor da área, e sim a unidade adequada para expressá-la.", expressao: "unidade da área = ?", foco: "unidade da área"},
        {titulo: "Relacione a área à superfície", explicacao: "Área é a medida de uma superfície. Aqui, é a medida do piso, representado pelo retângulo da figura.", expressao: "área → superfície da sala", foco: "superfície da sala"},
        {titulo: "Localize a primeira dimensão", explicacao: "Uma das direções da superfície está indicada na base do retângulo.", expressao: "1ª dimensão: comprimento", foco: "comprimento"},
        {titulo: "Localize a segunda dimensão", explicacao: "A outra direção está indicada na lateral do retângulo.", expressao: "2ª dimensão: largura", foco: "largura"},
        {titulo: "Conte as dimensões da superfície", explicacao: "A altura da sala não entra na medida do piso.", expressao: "comprimento e largura → 2 dimensões", foco: "2 dimensões"},
        {titulo: "Escolha a unidade linear da sala", explicacao: "O comprimento e a largura de uma sala costumam ser medidos em metros. O símbolo do metro é m.", expressao: "unidade linear: metro (m)", foco: "metro (m)"},
        {titulo: "Escreva a relação da área", explicacao: "No retângulo, o comprimento indica quantos quadrados de lado unitário cabem em uma fileira, e a largura indica quantas fileiras há. Por isso, as duas medidas são multiplicadas.", expressao: "área = comprimento × largura", foco: "comprimento × largura"},
        {titulo: "Leve a relação para as unidades", explicacao: "Em um produto de medidas, as unidades também são multiplicadas.", expressao: "unidade da área = unidade do comprimento × unidade da largura", foco: "unidade da largura"},
        {titulo: "Substitua as unidades das dimensões", explicacao: "Troque a unidade do comprimento e a unidade da largura por m.", expressao: "unidade da área = m × m", foco: "m × m"},
        {titulo: "Multiplique as unidades lineares", explicacao: "O fator m aparece duas vezes, o que dá m², lido como metro quadrado.", expressao: "m × m = m² (metro quadrado)", foco: "m²"},
        {titulo: "Compare o expoente com as dimensões", explicacao: "O expoente de m² é igual ao número de dimensões contadas no piso: comprimento e largura.", expressao: "expoente de m² = 2 = número de dimensões", foco: "m²"},
        {titulo: "Conclua com a unidade adequada", explicacao: "A área da sala é expressa em metros quadrados. As outras unidades não servem: metro mede comprimento, metro cúbico mede volume e litro mede capacidade.", expressao: "Alternativa B — Metro quadrado", foco: "Metro quadrado", final: true, answer: "Metro quadrado"},
      ],
    },
    "geo-82": {
      guiaRevisado: "item24UnidadeEspaco",
      passosResolucao: [
        {titulo: "Identifique a unidade pedida", explicacao: "A pergunta não pede o valor do volume, e sim a unidade adequada para expressá-lo.", expressao: "unidade do volume = ?", foco: "unidade do volume"},
        {titulo: "Relacione o volume ao espaço", explicacao: "Volume é a medida do espaço ocupado por um objeto. Na figura, a caixa é representada por um bloco.", expressao: "volume → espaço ocupado", foco: "espaço ocupado"},
        {titulo: "Localize a primeira dimensão", explicacao: "Uma das direções em que a caixa se estende é o comprimento.", expressao: "1ª dimensão: comprimento", foco: "comprimento"},
        {titulo: "Localize a segunda dimensão", explicacao: "Outra direção da base da caixa é a largura.", expressao: "2ª dimensão: largura", foco: "largura"},
        {titulo: "Localize a terceira dimensão", explicacao: "A altura indica quanto a caixa se estende a partir da base.", expressao: "3ª dimensão: altura", foco: "altura"},
        {titulo: "Conte as dimensões da caixa", explicacao: "As três direções são necessárias para descrever o espaço ocupado.", expressao: "comprimento, largura e altura → 3 dimensões", foco: "3 dimensões"},
        {titulo: "Escolha a unidade linear da caixa", explicacao: "As dimensões de uma caixa podem ser medidas em centímetros, e essa é a única unidade de comprimento usada nas alternativas. Seu símbolo é cm.", expressao: "unidade linear: centímetro (cm)", foco: "centímetro (cm)"},
        {titulo: "Escreva a relação do volume", explicacao: "No bloco, comprimento × largura conta os cubos unitários de uma camada, e a altura conta as camadas. Por isso, as três medidas são multiplicadas.", expressao: "volume = comprimento × largura × altura", foco: "comprimento × largura × altura"},
        {titulo: "Leve a relação para as unidades", explicacao: "Em um produto de medidas, as unidades também são multiplicadas.", expressao: "unidade do volume = unidade do comprimento × unidade da largura × unidade da altura", foco: "unidade da altura"},
        {titulo: "Substitua as unidades das dimensões", explicacao: "Troque a unidade de cada uma das três dimensões por cm.", expressao: "unidade do volume = cm × cm × cm", foco: "cm × cm × cm"},
        {titulo: "Multiplique as duas primeiras unidades", explicacao: "As unidades do comprimento e da largura formam a unidade da área da base. Ainda falta multiplicar pela unidade da altura.", expressao: "unidade do volume = cm² × cm", foco: "cm² × cm"},
        {titulo: "Multiplique pela unidade da altura", explicacao: "Agora o fator cm aparece três vezes, o que dá cm³, lido como centímetro cúbico.", expressao: "cm² × cm = cm³", foco: "cm³"},
        {titulo: "Compare o expoente com as dimensões", explicacao: "O expoente de cm³ é igual ao número de dimensões contadas na caixa: comprimento, largura e altura.", expressao: "expoente de cm³ = 3 = número de dimensões", foco: "cm³"},
        {titulo: "Conclua com a unidade adequada", explicacao: "A unidade adequada para o volume da caixa é o centímetro cúbico. As outras não servem: cm mede comprimento, cm² mede área e L² não é unidade de volume nem de capacidade.", expressao: "Alternativa C — cm³", foco: "cm³", final: true, answer: "cm³"},
      ],
    },
    "geo-84": {
      guiaRevisado: "item24FatorCapacidade",
      passosResolucao: [
        {titulo: "Identifique a capacidade pedida", explicacao: "É preciso descobrir quantos litros correspondem a um metro cúbico.", expressao: "capacidade = ? (em litros)", foco: "capacidade = ?"},
        {titulo: "Registre a aresta do cubo", explicacao: "Na figura, a aresta do cubo mede um metro. Todas as arestas de um cubo têm a mesma medida.", expressao: "aresta = 1 m", foco: "1 m"},
        {titulo: "Escreva a fórmula do volume do cubo", explicacao: "O volume V é o produto das três dimensões. No cubo, as três são iguais à aresta a. Com a em metros, V fica em metros cúbicos.", expressao: "V = a × a × a", foco: "a × a × a"},
        {titulo: "Substitua a medida da aresta", explicacao: "Troque cada a por 1 m.", expressao: "V = 1 m × 1 m × 1 m", foco: "1 m"},
        {titulo: "Multiplique as três dimensões", explicacao: "O resultado mostra que o cubo da figura representa exatamente o volume do enunciado.", expressao: "V = 1 m³", foco: "1 m³"},
        {titulo: "Relacione volume e capacidade", explicacao: "Um decímetro cúbico (dm³) é o volume de um cubinho de aresta 1 dm. Esse volume equivale a um litro (L).", expressao: "1 dm³ = 1 L", foco: "1 dm³ = 1 L"},
        {titulo: "Converta a aresta para decímetros", explicacao: "Um metro tem dez decímetros. Essa troca permite medir o cubo grande com cubinhos de aresta 1 dm.", expressao: "1 m = 10 dm", foco: "1 m"},
        {titulo: "Conte os cubinhos de uma fileira", explicacao: "Cada cubinho de 1 dm³ ocupa 1 dm da aresta de 10 dm.", expressao: "10 dm ÷ 1 dm = 10 → 10 cubinhos por fileira", foco: "10 cubinhos por fileira"},
        {titulo: "Conte as fileiras de uma camada", explicacao: "A outra dimensão da base também mede 10 dm, e cada fileira ocupa 1 dm.", expressao: "10 dm ÷ 1 dm = 10 → 10 fileiras por camada", foco: "10 fileiras por camada"},
        {titulo: "Conte os cubinhos de uma camada", explicacao: "Multiplique o número de fileiras pelo número de cubinhos em cada uma.", expressao: "10 × 10 = 100 → 100 cubinhos por camada", foco: "100 cubinhos por camada"},
        {titulo: "Converta uma camada para litros", explicacao: "Cada cubinho de 1 dm³ corresponde a 1 L. Esse resultado vale para uma só camada, não para o cubo inteiro.", expressao: "capacidade de uma camada = 100 × 1 L = 100 L", foco: "100 L"},
        {titulo: "Conte as camadas do cubo", explicacao: "A altura também mede 10 dm, e cada camada tem 1 dm de altura.", expressao: "10 dm ÷ 1 dm = 10 → 10 camadas", foco: "10 camadas"},
        {titulo: "Multiplique pelo número de camadas", explicacao: "As 10 camadas são iguais, e cada uma corresponde a 100 L.", expressao: "10 × 100 L = 1.000 L", foco: "1.000 L"},
        {titulo: "Confira pelo volume em decímetros", explicacao: "Calcule de outra forma, com a fórmula do volume e a aresta em decímetros. Como cada dm³ equivale a 1 L, o total de litros coincide com o da contagem por camadas.", expressao: "10 dm × 10 dm × 10 dm = 1.000 dm³", foco: "1.000 dm³"},
        {titulo: "Conclua com a equivalência em litros", explicacao: "A contagem por camadas e o cálculo do volume levam à mesma capacidade.", expressao: "Alternativa C — 1.000 L", foco: "1.000 L", final: true, answer: "1.000 L"},
      ],
    },
    // Item 25 — Cálculos — Unidades de comprimento, área, volume e capacidade; conversões
    "geo-90": {
      guiaRevisado: "item25MetroCubicoParaLitro",
      passosResolucao: [
        {titulo: "Identifique a capacidade pedida", explicacao: "É preciso descobrir quantos litros o reservatório comporta.", expressao: "capacidade = ? L", foco: "? L"},
        {titulo: "Registre o volume do reservatório", explicacao: "O volume interno, dado no enunciado e na figura, será chamado de V.", expressao: "V = 2 m³", foco: "2 m³"},
        {titulo: "Relacione decímetro cúbico e litro", explicacao: "Um decímetro cúbico é o volume de um cubo de aresta 1 dm e equivale a um litro.", expressao: "1 dm³ = 1 L", foco: "1 dm³ = 1 L"},
        {titulo: "Relacione metro e decímetro", explicacao: "Como o litro se relaciona com o dm³, escreva o metro em decímetros.", expressao: "1 m = 10 dm", foco: "10 dm"},
        {titulo: "Use a conversão nas três dimensões", explicacao: "Um metro cúbico é o volume de um cubo de aresta 1 m. Troque cada uma das três dimensões de 1 m por 10 dm.", expressao: "1 m³ = 10 dm × 10 dm × 10 dm", foco: "10 dm × 10 dm × 10 dm"},
        {titulo: "Multiplique as duas primeiras dimensões", explicacao: "10 dm × 10 dm = 100 dm². Ainda falta multiplicar pela terceira dimensão.", expressao: "1 m³ = 100 dm² × 10 dm", foco: "100 dm²"},
        {titulo: "Multiplique pela terceira dimensão", explicacao: "100 × 10 = 1.000, e dm² × dm = dm³.", expressao: "1 m³ = 1.000 dm³", foco: "1.000 dm³"},
        {titulo: "Troque decímetros cúbicos por litros", explicacao: "Cada dm³ equivale a 1 L. Portanto, o número não muda, só a unidade.", expressao: "1 m³ = 1.000 L", foco: "1.000 L"},
        {titulo: "Escreva a relação da capacidade", explicacao: "Cada metro cúbico corresponde a 1.000 L. Por isso, multiplicamos o volume por esse fator.", expressao: "C = V × 1.000 L/m³", foco: "1.000 L/m³"},
        {titulo: "Interprete os símbolos e as unidades", explicacao: "V é o volume em m³, e C é a capacidade em litros. No produto, m³ se cancela e sobra L.", expressao: "m³ × L/m³ = L", foco: "L/m³"},
        {titulo: "Substitua o volume", explicacao: "Troque V pelo volume do reservatório.", expressao: "C = 2 m³ × 1.000 L/m³", foco: "2 m³"},
        {titulo: "Multiplique pelo fator de conversão", explicacao: "2 × 1.000 = 2.000, com a unidade litro.", expressao: "C = 2.000 L", foco: "2.000 L"},
        {titulo: "Confira com a operação inversa", explicacao: "Divida a capacidade pelo número de litros de cada metro cúbico. O resultado é o volume do enunciado.", expressao: "2.000 L ÷ (1.000 L/m³) = 2 m³", foco: "2 m³"},
        {titulo: "Conclua com a capacidade", explicacao: "A conferência confirma quantos litros o reservatório comporta.", expressao: "Alternativa C — 2.000 L", foco: "2.000 L", final: true, answer: "2.000 L"},
      ],
    },
    "geo-96": {
      guiaRevisado: "item25CentimetroCubicoParaLitro",
      passosResolucao: [
        {titulo: "Identifique a capacidade pedida", explicacao: "É preciso descobrir a quantos litros corresponde o volume dado.", expressao: "capacidade = ? L", foco: "? L"},
        {titulo: "Registre o volume dado", explicacao: "O volume, dado no enunciado e na figura, será chamado de V.", expressao: "V = 60.000 cm³", foco: "60.000 cm³"},
        {titulo: "Relacione litro e decímetro cúbico", explicacao: "Um litro equivale a um decímetro cúbico, o volume de um cubo de aresta 1 dm.", expressao: "1 L = 1 dm³", foco: "1 L = 1 dm³"},
        {titulo: "Relacione decímetro e centímetro", explicacao: "Como o volume está em cm³, escreva o decímetro em centímetros.", expressao: "1 dm = 10 cm", foco: "10 cm"},
        {titulo: "Use a conversão nas três dimensões", explicacao: "Troque cada uma das três dimensões de 1 dm por 10 cm.", expressao: "1 dm³ = 10 cm × 10 cm × 10 cm", foco: "10 cm × 10 cm × 10 cm"},
        {titulo: "Multiplique as duas primeiras dimensões", explicacao: "10 cm × 10 cm = 100 cm². Ainda falta multiplicar pela terceira dimensão.", expressao: "1 dm³ = 100 cm² × 10 cm", foco: "100 cm²"},
        {titulo: "Multiplique pela terceira dimensão", explicacao: "100 × 10 = 1.000, e cm² × cm = cm³.", expressao: "1 dm³ = 1.000 cm³", foco: "1.000 cm³"},
        {titulo: "Troque o decímetro cúbico por litro", explicacao: "Como 1 dm³ equivale a 1 L, um litro também equivale a 1.000 cm³.", expressao: "1 L = 1.000 cm³", foco: "1.000 cm³"},
        {titulo: "Escreva a relação da capacidade", explicacao: "Cada grupo de 1.000 cm³ forma 1 L. A divisão conta quantos grupos há no volume.", expressao: "C = V ÷ (1.000 cm³/L)", foco: "1.000 cm³/L"},
        {titulo: "Interprete os símbolos e as unidades", explicacao: "V é o volume em cm³, e C é a capacidade em litros. Na divisão, cm³ se cancela e sobra L.", expressao: "cm³ ÷ (cm³/L) = L", foco: "cm³/L"},
        {titulo: "Substitua o volume", explicacao: "Troque V pelo volume dado.", expressao: "C = 60.000 cm³ ÷ (1.000 cm³/L)", foco: "60.000 cm³"},
        {titulo: "Divida pelo volume de um litro", explicacao: "60.000 ÷ 1.000 = 60, com a unidade litro.", expressao: "C = 60 L", foco: "60 L"},
        {titulo: "Confira com a operação inversa", explicacao: "Multiplique a capacidade pelo número de centímetros cúbicos de cada litro. O resultado é o volume do enunciado.", expressao: "60 L × 1.000 cm³/L = 60.000 cm³", foco: "60.000 cm³"},
        {titulo: "Conclua com a capacidade", explicacao: "A conferência confirma quantos litros correspondem ao volume dado.", expressao: "Alternativa B — 60 L", foco: "60 L", final: true, answer: "60 L"},
      ],
    },
    // Item 27 — Conceitos — Litro e dm³; massa, tempo e velocidade
    "geo-83": {
      guiaRevisado: "item27CubinhosCapacidade",
      passosResolucao: [
        {titulo: "Identifique a equivalência pedida", explicacao: "O litro (L) mede capacidade. A pergunta é qual volume, entre as alternativas, comporta exatamente 1 L. Para descobrir, vamos achar a capacidade do cubo da figura.", expressao: "capacidade = ?", foco: "capacidade = ?"},
        {titulo: "Registre a aresta do cubo", explicacao: "A figura mostra um cubo com esta medida em cada aresta.", expressao: "a = 1 dm", foco: "1 dm"},
        {titulo: "Escreva a aresta em centímetros", explicacao: "O decímetro é a décima parte do metro: 100 cm ÷ 10 = 10 cm. Em centímetros, será possível contar cubinhos de 1 cm³.", expressao: "1 dm = 10 cm", foco: "1 dm"},
        {titulo: "Escreva a fórmula do volume do cubo", explicacao: "O volume é o produto de comprimento, largura e altura. No cubo, as três medidas são iguais à aresta.", expressao: "V = a × a × a", foco: "a × a × a"},
        {titulo: "Interprete os símbolos", explicacao: "a é a aresta, em cm; V é o volume, em cm³, porque cm × cm × cm = cm³.", expressao: "a em cm → V em cm³", foco: "cm³"},
        {titulo: "Substitua a aresta na fórmula", explicacao: "Troque cada a por 10 cm.", expressao: "V = 10 cm × 10 cm × 10 cm", foco: "10 cm"},
        {titulo: "Multiplique as medidas da base", explicacao: "10 × 10 = 100; a área da base fica em cm².", expressao: "V = 100 cm² × 10 cm", foco: "100 cm²"},
        {titulo: "Multiplique pela altura", explicacao: "100 × 10 = 1.000; o volume fica em cm³.", expressao: "V = 1.000 cm³", foco: "1.000 cm³"},
        {titulo: "Relembre quanto cabe em um cubinho", explicacao: "Em um cubinho com 1 cm de aresta cabe exatamente 1 mililitro (mL).", expressao: "1 cm³ = 1 mL", foco: "1 mL"},
        {titulo: "Troque centímetros cúbicos por mililitros", explicacao: "Cada um dos 1.000 cubinhos comporta 1 mL.", expressao: "1.000 cm³ = 1.000 mL", foco: "1.000 mL"},
        {titulo: "Escreva a capacidade do cubo em litros", explicacao: "Mili é a milésima parte: 1.000 mL formam 1 litro. Então, o cubo da figura comporta exatamente 1 L.", expressao: "capacidade = 1.000 mL = 1 L", foco: "1 L"},
        {titulo: "Substitua a aresta em decímetros", explicacao: "Volte à fórmula V = a × a × a para escrever o volume do mesmo cubo em outra unidade. Agora, troque cada a pela medida da figura.", expressao: "V = 1 dm × 1 dm × 1 dm", foco: "1 dm"},
        {titulo: "Multiplique as arestas em decímetros", explicacao: "1 × 1 × 1 = 1; o volume fica em dm³, porque dm × dm × dm = dm³.", expressao: "V = 1 dm³", foco: "1 dm³"},
        {titulo: "Verifique comparando os quatro volumes", explicacao: "Na alternativa C, o volume é o do cubo da figura: 1.000 cm³, onde cabe 1 L. A e B são menores que 1.000 cm³. D é maior, porque um cubo de aresta 1 m é maior que um cubo de aresta 1 dm. Só C corresponde a 1 L.", expressao: "A: 1 cm³ < B: 10 cm³ < C: 1.000 cm³ < D: 1 m³", foco: "C: 1.000 cm³"},
        {titulo: "Conclua com a alternativa", explicacao: "O cubo da figura comporta 1 L e tem volume de 1 dm³. Portanto, um litro corresponde a esse volume.", expressao: "Alternativa C — 1 dm³", foco: "1 dm³", final: true, answer: "1 dm³"},
      ],
    },
    // Item 28 — Cálculos — Litro e dm³; massa, tempo e velocidade
    "geo-88": {
      guiaRevisado: "item28LitroDecimetroCubico",
      passosResolucao: [
        {titulo: "Identifique a capacidade pedida", explicacao: "A pergunta pede quantos litros cabem na caixa, isto é, a capacidade C.", expressao: "C = ? L", foco: "? L"},
        {titulo: "Registre o volume da caixa", explicacao: "Dado do enunciado, marcado na figura. V é o volume interno.", expressao: "V = 5 dm³", foco: "5 dm³"},
        {titulo: "Conte os cubinhos em 1 dm³", explicacao: "Um cubo de aresta 1 dm = 10 cm é preenchido por 10 × 10 × 10 = 1.000 cubinhos de 1 cm³.", expressao: "1 dm³ = 1.000 cm³", foco: "1.000 cm³"},
        {titulo: "Troque centímetros cúbicos por mililitros", explicacao: "Em cada cm³ cabe 1 mL.", expressao: "1.000 cm³ = 1.000 mL", foco: "1.000 mL"},
        {titulo: "Escreva a equivalência com o litro", explicacao: "Como 1.000 mL formam 1 L, em cada dm³ cabe 1 litro.", expressao: "1 dm³ = 1 L", foco: "1 L"},
        {titulo: "Escreva a relação para a capacidade", explicacao: "Cada dm³ comporta 1 L; por isso, a capacidade é o volume multiplicado por 1 L por dm³.", expressao: "C = V × (1 L por dm³)", foco: "1 L por dm³"},
        {titulo: "Interprete os símbolos", explicacao: "V é o volume interno, em dm³, e C é a capacidade, em L. O fator 1 L por dm³ indica que cabe 1 litro em cada dm³.", expressao: "V em dm³ → C em L", foco: "C em L"},
        {titulo: "Substitua o volume na relação", explicacao: "Troque V por 5 dm³.", expressao: "C = 5 dm³ × (1 L por dm³)", foco: "5 dm³"},
        {titulo: "Multiplique para obter os litros", explicacao: "5 × 1 = 5. São 5 grupos de 1 L; portanto, a unidade é o litro.", expressao: "C = 5 L", foco: "5 L"},
        {titulo: "Verifique convertendo de volta", explicacao: "Divida a capacidade por 1 L por dm³: 5 ÷ 1 = 5. O volume dado no enunciado reaparece.", expressao: "5 L ÷ (1 L por dm³) = 5 dm³", foco: "5 dm³"},
        {titulo: "Conclua com a alternativa", explicacao: "A caixa comporta a quantidade de litros encontrada e verificada.", expressao: "Alternativa B — 5 L", foco: "5 L", final: true, answer: "5 L"},
      ],
    },
    "geo-91": {
      guiaRevisado: "item28LitroDecimetroCubico",
      passosResolucao: [
        {titulo: "Identifique o volume pedido", explicacao: "A pergunta pede o volume interno V da caixa, em decímetros cúbicos.", expressao: "V = ? dm³", foco: "? dm³"},
        {titulo: "Registre a capacidade da caixa", explicacao: "Dado do enunciado, marcado na figura. C é a capacidade.", expressao: "C = 12 L", foco: "12 L"},
        {titulo: "Escreva 1 litro em mililitros", explicacao: "Mili é a milésima parte; por isso, 1.000 mL formam 1 L.", expressao: "1 L = 1.000 mL", foco: "1.000 mL"},
        {titulo: "Troque mililitros por centímetros cúbicos", explicacao: "Cada mL ocupa 1 cm³.", expressao: "1.000 mL = 1.000 cm³", foco: "1.000 cm³"},
        {titulo: "Conte os cubinhos em 1 dm³", explicacao: "Um cubo de aresta 1 dm = 10 cm é preenchido por 10 × 10 × 10 = 1.000 cubinhos de 1 cm³.", expressao: "1 dm³ = 1.000 cm³", foco: "1 dm³"},
        {titulo: "Escreva a equivalência com o decímetro cúbico", explicacao: "Tanto 1 L quanto 1 dm³ correspondem a 1.000 cm³. Portanto, 1 L ocupa 1 dm³.", expressao: "1 L = 1 dm³", foco: "1 dm³"},
        {titulo: "Escreva a relação para o volume", explicacao: "Cada litro ocupa 1 dm³; por isso, o volume é a capacidade multiplicada por 1 dm³ por L.", expressao: "V = C × (1 dm³ por L)", foco: "1 dm³ por L"},
        {titulo: "Interprete os símbolos", explicacao: "C é a capacidade, em L, e V é o volume interno, em dm³. O fator 1 dm³ por L indica que cada litro ocupa 1 dm³.", expressao: "C em L → V em dm³", foco: "V em dm³"},
        {titulo: "Substitua a capacidade na relação", explicacao: "Troque C por 12 L.", expressao: "V = 12 L × (1 dm³ por L)", foco: "12 L"},
        {titulo: "Multiplique para obter o volume", explicacao: "12 × 1 = 12. São 12 grupos de 1 dm³; portanto, a unidade é o decímetro cúbico.", expressao: "V = 12 dm³", foco: "12 dm³"},
        {titulo: "Verifique convertendo de volta", explicacao: "Divida o volume por 1 dm³ por L: 12 ÷ 1 = 12. A capacidade dada no enunciado reaparece.", expressao: "12 dm³ ÷ (1 dm³ por L) = 12 L", foco: "12 L"},
        {titulo: "Conclua com a alternativa", explicacao: "O volume da caixa é o valor encontrado e verificado.", expressao: "Alternativa B — 12 dm³", foco: "12 dm³", final: true, answer: "12 dm³"},
      ],
    },
    "geo-99": {
      guiaRevisado: "item28BlocoParcialmenteCheio",
      passosResolucao: [
        {titulo: "Identifique a quantidade pedida", explicacao: "A pergunta pede quantos litros há na caixa, e não quanto cabe nela cheia. Chame essa quantidade de Q.", expressao: "Q = ? L", foco: "? L"},
        {titulo: "Registre o comprimento", explicacao: "Dado do enunciado, marcado na figura.", expressao: "a = 40 cm", foco: "40 cm"},
        {titulo: "Registre a largura", explicacao: "Dado do enunciado, marcado na figura.", expressao: "b = 25 cm", foco: "25 cm"},
        {titulo: "Registre a altura", explicacao: "Dado do enunciado, marcado na figura.", expressao: "h = 20 cm", foco: "20 cm"},
        {titulo: "Registre a porcentagem ocupada", explicacao: "Dado do enunciado, marcado na figura. A porcentagem se refere à capacidade total.", expressao: "parte ocupada = 75%", foco: "75%"},
        {titulo: "Escreva a fórmula do volume do bloco", explicacao: "Com as medidas em cm, a × b conta os cubinhos de 1 cm³ de uma camada, e h conta as camadas.", expressao: "V = a × b × h", foco: "a × b × h"},
        {titulo: "Interprete os símbolos do volume", explicacao: "a é o comprimento, b é a largura e h é a altura, em cm. V é o volume, em cm³, porque cm × cm × cm = cm³.", expressao: "a, b, h em cm → V em cm³", foco: "cm³"},
        {titulo: "Substitua as medidas do bloco", explicacao: "Troque a, b e h pelas medidas registradas.", expressao: "V = 40 cm × 25 cm × 20 cm", foco: "40 cm × 25 cm × 20 cm"},
        {titulo: "Multiplique comprimento e largura", explicacao: "40 × 25 = 1.000; a área da base fica em cm².", expressao: "V = 1.000 cm² × 20 cm", foco: "1.000 cm²"},
        {titulo: "Multiplique pela altura", explicacao: "1.000 × 20 = 20.000; o volume fica em cm³.", expressao: "V = 20.000 cm³", foco: "20.000 cm³"},
        {titulo: "Relembre quantos cm³ formam 1 litro", explicacao: "Em cada cm³ cabe 1 mL, e 1.000 mL formam 1 L.", expressao: "1.000 cm³ = 1 L", foco: "1 L"},
        {titulo: "Escreva a relação para a capacidade", explicacao: "C é a capacidade total. Para obtê-la em litros, divida o volume V, em cm³, pelos 1.000 cm³ que formam cada litro.", expressao: "C = V ÷ (1.000 cm³ por L)", foco: "1.000 cm³ por L"},
        {titulo: "Substitua o volume na conversão", explicacao: "Troque V por 20.000 cm³.", expressao: "C = 20.000 cm³ ÷ (1.000 cm³ por L)", foco: "20.000 cm³"},
        {titulo: "Divida para obter a capacidade em litros", explicacao: "20.000 ÷ 1.000 = 20. A caixa cheia comporta 20 litros.", expressao: "C = 20 L", foco: "20 L"},
        {titulo: "Escreva a relação para a parte ocupada", explicacao: "Como p% são p partes de 100, a quantidade na caixa é a fração p ÷ 100 da capacidade.", expressao: "Q = (p ÷ 100) × C", foco: "p ÷ 100"},
        {titulo: "Interprete os símbolos da parte ocupada", explicacao: "p é o número da porcentagem, e p ÷ 100 não tem unidade. C é a capacidade, e Q é a quantidade na caixa; com C em L, Q também fica em L.", expressao: "C em L → Q em L", foco: "Q em L"},
        {titulo: "Substitua a porcentagem e a capacidade", explicacao: "Troque p por 75 e C por 20 L.", expressao: "Q = (75 ÷ 100) × 20 L", foco: "75 ÷ 100"},
        {titulo: "Escreva a porcentagem como decimal", explicacao: "75 ÷ 100 = 0,75.", expressao: "Q = 0,75 × 20 L", foco: "0,75"},
        {titulo: "Multiplique para obter a parte ocupada", explicacao: "0,75 × 20 = 15; como a capacidade está em litros, o resultado também fica em litros.", expressao: "Q = 15 L", foco: "15 L"},
        {titulo: "Verifique a porcentagem ocupada", explicacao: "Divida a quantidade na caixa pela capacidade total. O resultado, 0,75, corresponde aos 75% do enunciado.", expressao: "15 L ÷ 20 L = 0,75", foco: "0,75"},
        {titulo: "Conclua com a alternativa", explicacao: "A quantidade de litros na caixa é o valor encontrado e verificado.", expressao: "Alternativa B — 15 L", foco: "15 L", final: true, answer: "15 L"},
      ],
    },
    "geo-calc-99": {
      guiaRevisado: "item28ParteOcupada",
      passosResolucao: [
        {titulo: "Identifique a quantidade pedida", explicacao: "A pergunta pede quantos litros há no reservatório. Chame essa quantidade de Q.", expressao: "Q = ? L", foco: "? L"},
        {titulo: "Registre a capacidade total", explicacao: "Dado do enunciado, marcado na figura. A capacidade C corresponde ao reservatório 100% cheio.", expressao: "C = 80 L", foco: "80 L"},
        {titulo: "Registre a porcentagem cheia", explicacao: "Dado do enunciado, marcado na figura. A porcentagem se refere à capacidade total.", expressao: "parte cheia = 75%", foco: "75%"},
        {titulo: "Escreva a relação para a parte cheia", explicacao: "Como p% são p partes de 100, a quantidade no reservatório é a fração p ÷ 100 da capacidade.", expressao: "Q = (p ÷ 100) × C", foco: "p ÷ 100"},
        {titulo: "Interprete os símbolos", explicacao: "p é o número da porcentagem, e p ÷ 100 não tem unidade. C é a capacidade, e Q é a quantidade no reservatório; com C em L, Q também fica em L.", expressao: "C em L → Q em L", foco: "Q em L"},
        {titulo: "Substitua a porcentagem e a capacidade", explicacao: "Troque p por 75 e C por 80 L.", expressao: "Q = (75 ÷ 100) × 80 L", foco: "80 L"},
        {titulo: "Escreva a porcentagem como decimal", explicacao: "75 ÷ 100 = 0,75.", expressao: "Q = 0,75 × 80 L", foco: "0,75"},
        {titulo: "Multiplique para obter a parte cheia", explicacao: "0,75 × 80 = 60; como a capacidade está em litros, o resultado também fica em litros.", expressao: "Q = 60 L", foco: "60 L"},
        {titulo: "Verifique a porcentagem cheia", explicacao: "Divida a quantidade no reservatório pela capacidade total. O resultado, 0,75, corresponde aos 75% do enunciado.", expressao: "60 L ÷ 80 L = 0,75", foco: "0,75"},
        {titulo: "Conclua com a alternativa", explicacao: "A quantidade de litros no reservatório é o valor encontrado e verificado.", expressao: "Alternativa C — 60 L", foco: "60 L", final: true, answer: "60 L"},
      ],
    },
    "geo-calc-100": {
      guiaRevisado: "item28ParteQueFalta",
      passosResolucao: [
        {titulo: "Identifique a quantidade que falta", explicacao: "A pergunta pede quantos litros faltam para completar o reservatório, e não quantos já há nele. Chame essa quantidade de F.", expressao: "F = ? L", foco: "? L"},
        {titulo: "Registre a capacidade total", explicacao: "Dado do enunciado, marcado na figura. A capacidade C corresponde ao reservatório 100% cheio.", expressao: "C = 120 L", foco: "120 L"},
        {titulo: "Registre a porcentagem cheia", explicacao: "Dado do enunciado, marcado na figura. A porcentagem se refere à capacidade total.", expressao: "parte cheia = 40%", foco: "40%"},
        {titulo: "Escreva a relação para a parte cheia", explicacao: "Como p% são p partes de 100, a quantidade no reservatório é a fração p ÷ 100 da capacidade.", expressao: "Q = (p ÷ 100) × C", foco: "p ÷ 100"},
        {titulo: "Interprete os símbolos da parte cheia", explicacao: "p é o número da porcentagem, e p ÷ 100 não tem unidade. C é a capacidade, e Q é a quantidade que já há no reservatório; com C em L, Q também fica em L.", expressao: "C em L → Q em L", foco: "Q em L"},
        {titulo: "Substitua a porcentagem e a capacidade", explicacao: "Troque p por 40 e C por 120 L.", expressao: "Q = (40 ÷ 100) × 120 L", foco: "120 L"},
        {titulo: "Escreva a porcentagem como decimal", explicacao: "40 ÷ 100 = 0,40.", expressao: "Q = 0,40 × 120 L", foco: "0,40"},
        {titulo: "Multiplique para obter a parte cheia", explicacao: "0,40 × 120 = 48. Essa é a quantidade, em litros, que já há no reservatório; ainda não é a resposta.", expressao: "Q = 48 L", foco: "48 L"},
        {titulo: "Escreva a relação para a parte que falta", explicacao: "As partes cheia e vazia formam a capacidade total: Q + F = C. Para obter F, retire Q de C; as três quantidades estão em litros.", expressao: "F = C − Q", foco: "C − Q"},
        {titulo: "Substitua a capacidade e a parte cheia", explicacao: "Troque C por 120 L e Q por 48 L.", expressao: "F = 120 L − 48 L", foco: "120 L"},
        {titulo: "Subtraia para obter o que falta", explicacao: "120 − 48 = 72; litros menos litros resulta em litros.", expressao: "F = 72 L", foco: "72 L"},
        {titulo: "Verifique a porcentagem que falta", explicacao: "Divida o que falta pela capacidade total. O resultado, 0,60, corresponde a 60%, que com os 40% cheios formam 100%.", expressao: "72 L ÷ 120 L = 0,60", foco: "0,60"},
        {titulo: "Conclua com a alternativa", explicacao: "A quantidade de litros que falta é o valor encontrado e verificado.", expressao: "Alternativa D — 72 L", foco: "72 L", final: true, answer: "72 L"},
      ],
    },
    // Item 12 — Conceitos — Polígonos regulares: ângulos internos e externos, diagonais
    "geo-61": {
      guiaRevisado: "item12PrefixosBasicos",
      passosResolucao: [
        {titulo: "Relacione o número 5 ao começo do nome", explicacao: "O nome de um polígono indica quantos lados ele tem, e essa informação está no começo da palavra. A figura traz um exemplo com outra quantidade: o polígono de 3 lados é o triângulo, e tri indica três. Para cinco lados, o começo usado é penta.", expressao: "5 lados → penta", foco: "penta"},
        {titulo: "Complete o nome do polígono", explicacao: "Juntando penta à terminação -gono, usada em muitos nomes de polígonos, temos pentágono. Os outros nomes indicam quantidades diferentes: quadri indica 4 lados, hexa indica 6 e hepta indica 7.", expressao: "Alternativa B — Pentágono", foco: "Pentágono", final: true, answer: "Pentágono"},
      ],
    },
    "geo-62": {
      guiaRevisado: "item12PrefixosBasicos",
      passosResolucao: [
        {titulo: "Relacione o número 6 ao começo do nome", explicacao: "Para dar nome a um polígono, conte os lados e procure o começo de palavra que indica essa quantidade. O triângulo da figura é só um exemplo: ele tem 3 lados, e tri indica três. O polígono do enunciado tem seis lados, e o começo que indica seis é hexa.", expressao: "6 lados → hexa", foco: "hexa"},
        {titulo: "Complete o nome do polígono", explicacao: "Com a terminação -gono, hexa forma a palavra hexágono. Nas outras alternativas, o começo da palavra indica outra quantidade: penta é usado para 5 lados, octo para 8 e deca para 10.", expressao: "Alternativa B — Hexágono", foco: "Hexágono", final: true, answer: "Hexágono"},
      ],
    },
    "geo-63": {
      guiaRevisado: "item12PoligonoRegular",
      passosResolucao: [
        {titulo: "Lembre o que a palavra regular exige", explicacao: "Um polígono é chamado de regular quando atende a duas condições ao mesmo tempo: todos os seus lados têm a mesma medida, e todos os seus ângulos internos, que são as aberturas dos cantos, também têm a mesma medida. O hexágono da figura traz escrita só a primeira condição: 6 lados iguais, de 4 cm.", expressao: "lados iguais e ângulos iguais", foco: "lados iguais e ângulos iguais"},
        {titulo: "Veja por que uma condição só não basta", explicacao: "Um losango pode ter quatro lados de 4 cm e ângulos de 60° e 120°: os lados são iguais, mas os ângulos não. Já um retângulo de 4 cm por 7 cm tem quatro ângulos de 90°, mas seus lados não são todos iguais. Nenhum dos dois é regular, porque em cada um falta uma das condições.", expressao: "só uma condição: não é regular", foco: "não é regular"},
        {titulo: "Reúna as duas condições", explicacao: "Em geometria, lados ou ângulos de mesma medida são chamados de congruentes. É isso que acontece com os lados e com os ângulos de um polígono regular. Os ângulos não precisam ser retos: no triângulo equilátero, que é regular, cada um mede 60°. E um polígono regular pode ter diagonais, como as duas do quadrado.", expressao: "Alternativa B — Lados e ângulos são congruentes", foco: "congruentes", final: true, answer: "Lados e ângulos são congruentes"},
      ],
    },
    "geo-64": {
      guiaRevisado: "item12DefinicaoDiagonal",
      passosResolucao: [
        {titulo: "Veja quais vértices os lados ligam", explicacao: "Vértices são os cantos do polígono, os pontos em que dois lados se encontram. Na figura, comece pelo vértice marcado com a bolinha verde. Os dois lados que saem dele terminam nos vértices vizinhos. Portanto, o segmento que liga dois vértices vizinhos é um lado, e não uma diagonal.", expressao: "vértices vizinhos → lado", foco: "lado"},
        {titulo: "Siga o segmento laranja", explicacao: "O segmento laranja também sai da bolinha verde e termina em um vértice, mas esse vértice não é vizinho do primeiro. Um segmento assim é uma diagonal. Vértices vizinhos também são chamados de consecutivos, porque um vem logo depois do outro no contorno; a diagonal liga dois vértices que não são consecutivos.", expressao: "Alternativa A — Dois vértices não consecutivos", foco: "não consecutivos", final: true, answer: "Dois vértices não consecutivos"},
      ],
    },
    "geo-65": {
      guiaRevisado: "item12SomaAngulosInternos",
      passosResolucao: [
        {titulo: "Divida o hexágono em triângulos", explicacao: "Sabemos quanto somam os ângulos de um triângulo; por isso, vale a pena dividir o polígono em triângulos. No hexágono da figura, escolha um vértice e imagine todas as diagonais que saem dele, pois elas não estão desenhadas. Dois dos 6 lados tocam o vértice escolhido. Cada um dos outros 4 lados forma um triângulo com esse vértice.", expressao: "hexágono: 6 − 2 = 4 triângulos", foco: "6"},
        {titulo: "Conte os triângulos para n lados", explicacao: "A contagem é a mesma em qualquer polígono convexo, aquele que não tem nenhum canto voltado para dentro. Sempre há 2 lados que tocam o vértice escolhido, e cada um dos outros forma um triângulo. Então, com n lados, são n − 2 triângulos. Um polígono não convexo também pode ser dividido em n − 2 triângulos, mas nem sempre com diagonais que saem todas do mesmo vértice.", expressao: "n lados → n − 2 triângulos", foco: "n lados"},
        {titulo: "Use a soma dos ângulos de cada triângulo", explicacao: "Os triângulos preenchem o polígono sem sobras e sem ficar um sobre o outro, e todos os cantos deles estão nos vértices do polígono. Por isso, os ângulos dos triângulos, juntos, formam os ângulos internos do polígono. Como cada triângulo soma 180°, basta multiplicar a quantidade de triângulos por 180°.", expressao: "soma = triângulos × 180°", foco: "180°"},
        {titulo: "Escreva a fórmula e confira", explicacao: "Troque a quantidade de triângulos por n − 2: a soma é (n − 2) × 180°. Para conferir, use n = 3: (3 − 2) × 180° = 180°, a soma de um triângulo. Para n = 6, temos 4 × 180° = 720°, como na figura. Multiplicar n por 180° contaria dois triângulos a mais.", expressao: "Alternativa B — (n − 2) × 180°", foco: "Alternativa B", final: true, answer: "(n − 2) × 180°"},
      ],
    },
    "geo-66": {
      guiaRevisado: "item12SomaExternos",
      passosResolucao: [
        {titulo: "Junte o ângulo interno e o externo", explicacao: "O ângulo externo aparece quando prolongamos um lado do polígono: ele fica entre esse prolongamento e o lado seguinte. A figura não mostra o prolongamento, mas você pode imaginá-lo em um vértice do polígono verde, que é convexo. O laranja não é convexo e não entra nesta questão. O ângulo interno e o externo ficam lado a lado sobre uma linha reta e, juntos, medem 180°. Como isso se repete nos n vértices, o total é n × 180°.", expressao: "internos + externos = n × 180°", foco: "internos + externos"},
        {titulo: "Descubra a parte dos ângulos internos", explicacao: "As diagonais que saem de um mesmo vértice dividem um polígono convexo de n lados em n − 2 triângulos: os 2 lados que tocam esse vértice não formam triângulo com ele, e cada um dos outros forma um. Como os ângulos de cada triângulo somam 180°, os ângulos internos do polígono somam (n − 2) × 180°.", expressao: "internos = (n − 2) × 180°", foco: "internos"},
        {titulo: "Retire os internos do total", explicacao: "O total é formado por n parcelas de 180°, e os ângulos internos usam n − 2 delas. Sobram 2 parcelas para os ângulos externos, seja qual for o valor de n.", expressao: "externos = 2 × 180°", foco: "externos"},
        {titulo: "Calcule a soma e confira", explicacao: "Fazendo a conta, 2 × 180° = 360°, uma volta completa. O n não aparece no resultado; por isso, a soma não depende do número de lados. Veja em dois casos: no quadrado, cada externo mede 180° − 90° = 90°, e 4 × 90° = 360°; no triângulo equilátero, cada um mede 180° − 60° = 120°, e 3 × 120° = 360°.", expressao: "Alternativa C — 360°", foco: "360°", final: true, answer: "360°"},
      ],
    },
    "geo-73": {
      guiaRevisado: "item12Convexidade",
      passosResolucao: [
        {titulo: "Observe os cantos do polígono convexo", explicacao: "No polígono verde da figura, todos os cantos apontam para fora. Em cada um deles, o ângulo interno, medido do lado de dentro, é menor que 180°, que é a medida de meia-volta. É assim em todo polígono convexo.", expressao: "convexo: todos < 180°", foco: "180°"},
        {titulo: "Procure o canto voltado para dentro", explicacao: "No polígono laranja, um dos cantos aponta para dentro da figura. Nesse canto, a abertura do lado de dentro passa de meia-volta: ela mede 270°. O valor pode ser outro em outras figuras, mas um canto voltado para dentro sempre tem ângulo interno maior que meia-volta.", expressao: "canto para dentro: 270° > 180°", foco: "270°"},
        {titulo: "Escreva a diferença entre os dois", explicacao: "A parte do contorno que entra na figura é chamada de reentrância. É ela, com seu ângulo interno maior que 180°, que torna o polígono não convexo. O número de lados não decide isso, e os lados são retos nos dois casos.", expressao: "Alternativa A — O não convexo tem uma reentrância e algum ângulo interno maior que 180°", foco: "reentrância", final: true, answer: "O não convexo tem uma reentrância e algum ângulo interno maior que 180°"},
      ],
    },
    "geo-material-54": {
      guiaRevisado: "item12NomesOnzeAVinte",
      passosResolucao: [
        {titulo: "Separe o 12 em 2 + 10", explicacao: "Nos nomes dos polígonos de 11 a 19 lados, aparece primeiro a parte que passa de dez e depois deca, que indica dez. Como 12 = 2 + 10, o nome começa com do, que indica dois, e continua com deca. O triângulo da figura é só um exemplo de contagem de lados; não é o polígono do enunciado.", expressao: "2 + 10 → do + deca", foco: "do + deca"},
        {titulo: "Complete o nome do polígono", explicacao: "Com a terminação -gono, as partes do e deca formam dodecágono. Compare com os nomes parecidos: decágono tem só deca, que indica 10 lados, e undecágono começa com un, que indica um, para 1 + 10 = 11 lados. Icoságono é o nome usado para 20 lados.", expressao: "Alternativa C — Dodecágono", foco: "Dodecágono", final: true, answer: "Dodecágono"},
      ],
    },
    "geo-material-55": {
      guiaRevisado: "item12NomesOnzeAVinte",
      passosResolucao: [
        {titulo: "Separe o 15 em 5 + 10", explicacao: "De 11 a 19 lados, o nome do polígono começa pela parte que passa de dez e continua com deca, que indica dez. Quinze são cinco mais dez. Cinco é indicado por penta, o mesmo começo do nome do polígono de 5 lados. O triângulo da figura serve só de exemplo de contagem de lados.", expressao: "5 + 10 → penta + deca", foco: "penta + deca"},
        {titulo: "Complete o nome do polígono", explicacao: "Unindo penta, deca e a terminação -gono, o nome fica pentadecágono. Duas das outras alternativas também têm deca, mas começam com outra quantidade: hexa indica 6, para 16 lados, e enea indica 9, para 19 lados. Icoságono é o nome usado para 20 lados.", expressao: "Alternativa A — Pentadecágono", foco: "Pentadecágono", final: true, answer: "Pentadecágono"},
      ],
    },
    "geo-material-56": {
      guiaRevisado: "item12NomesOnzeAVinte",
      passosResolucao: [
        {titulo: "Veja até onde vão os nomes com deca", explicacao: "Nos nomes dos polígonos de 11 a 19 lados, deca indica dez, e o começo diz quanto falta somar: dodeca é 2 + 10 = 12, octodeca é 8 + 10 = 18 e eneadeca é 9 + 10 = 19. O 19 é o último caso. Com 20 lados já são duas dezenas completas, e o nome usa outro começo, que não tem deca. O triângulo da figura é só um exemplo de contagem de lados.", expressao: "começo + deca: 11 a 19 lados", foco: "começo + deca"},
        {titulo: "Use o começo que indica vinte", explicacao: "O começo que indica vinte é icosa. Esse vale a pena memorizar, porque não é formado pelos nomes das quantidades menores. Com a terminação -gono, ele forma icoságono, o nome do polígono de 20 lados.", expressao: "Alternativa C — Icoságono", foco: "Icoságono", final: true, answer: "Icoságono"},
      ],
    },
    "geo-material-57": {
      guiaRevisado: "item12Convexidade",
      passosResolucao: [
        {titulo: "Prolongue um lado do polígono convexo", explicacao: "No polígono verde da figura, escolha um lado e imagine a reta que passa por ele. Como nenhum canto do polígono convexo é voltado para dentro, a figura inteira fica de um só lado dessa reta. Isso acontece com qualquer lado que você escolher.", expressao: "figura toda de um lado da reta", foco: "de um lado da reta"},
        {titulo: "Ligue dois pontos internos", explicacao: "Chame de P e Q dois pontos quaisquer do interior. Os dois estão do mesmo lado da reta que você imaginou. Um segmento é um caminho reto: para atravessar essa reta, ele precisaria ter uma ponta de cada lado dela. Então PQ não a atravessa. Como isso vale para as retas de todos os lados, PQ não cruza o contorno.", expressao: "PQ não cruza o contorno", foco: "PQ"},
        {titulo: "Conclua onde fica o segmento", explicacao: "Se começa dentro e não cruza o contorno, o segmento fica todo dentro do polígono. No polígono laranja, que não é convexo, isso pode falhar: um segmento que liga a parte da esquerda à parte de baixo pode passar por fora. PQ também não é uma diagonal, porque P e Q são pontos do interior, e não vértices.", expressao: "Alternativa A — Permanece totalmente dentro da figura", foco: "dentro da figura", final: true, answer: "Permanece totalmente dentro da figura"},
      ],
    },
    "geo-material-58": {
      guiaRevisado: "item12ContagemDiagonais",
      passosResolucao: [
        {titulo: "Entenda o que n(n − 3) conta", explicacao: "Escolha um dos n vértices. Uma diagonal que sai dele não pode chegar a ele mesmo nem aos dois vizinhos, porque os segmentos até os vizinhos são lados. Descontados esses 3 vértices, saem dele n − 3 diagonais. Repetindo a contagem em cada um dos n vértices, obtemos n × (n − 3).", expressao: "n vértices: n(n − 3) contagens", foco: "contagens"},
        {titulo: "Acompanhe a contagem de uma diagonal", explicacao: "Na figura, chame de P o vértice com a bolinha verde e de Q a outra ponta do segmento laranja. Ao contar as diagonais que saem de P, incluímos PQ. Ao contar as que saem de Q, incluímos QP. São duas contagens, mas o segmento é o mesmo. Isso acontece com toda diagonal, porque ela sempre tem um vértice em cada ponta.", expressao: "PQ e QP são a mesma diagonal", foco: "a mesma diagonal"},
        {titulo: "Explique a divisão por 2", explicacao: "Cada diagonal entrou duas vezes no total, uma por extremo, isto é, por ponta. Dividir por 2 faz cada uma valer uma vez só. No pentágono, são 5 × (5 − 3) = 10 contagens e 10 ÷ 2 = 5 diagonais; a figura mostra só uma delas.", expressao: "Alternativa B — Porque cada diagonal foi contada a partir de seus dois extremos", foco: "dois extremos", final: true, answer: "Porque cada diagonal foi contada a partir de seus dois extremos"},
      ],
    },
    "geo-material-59": {
      guiaRevisado: "item12CentralEExternoRegular",
      passosResolucao: [
        {titulo: "Imagine os ângulos no centro", explicacao: "O centro de um polígono regular é o ponto que está à mesma distância de todos os vértices. A figura não mostra esse ponto, mas você pode imaginá-lo no meio do hexágono, ligado a cada vértice por um segmento. O ângulo central é o que se forma no centro, entre os segmentos que vão até as duas pontas de um mesmo lado. Por isso, há um ângulo central para cada lado.", expressao: "n lados → n ângulos centrais", foco: "n ângulos centrais"},
        {titulo: "Compare os ângulos centrais", explicacao: "Os segmentos que você imaginou até os vértices dividem o polígono em n triângulos. Em cada um, dois lados vão do centro a um vértice, sempre com a mesma medida, e o terceiro é um lado do polígono, também de mesma medida em todos. Quando os três lados de um triângulo têm as mesmas medidas dos três lados de outro, os ângulos também são os mesmos; logo, todos os ângulos centrais são iguais.", expressao: "ângulos centrais iguais entre si", foco: "iguais entre si"},
        {titulo: "Some os ângulos em volta do centro", explicacao: "Um ao lado do outro, os n ângulos centrais dão uma volta completa em torno do centro, sem sobras. Uma volta completa mede 360°.", expressao: "n × central = 360°", foco: "360°"},
        {titulo: "Reparta a volta em n partes", explicacao: "Para achar um ângulo, divida a volta pelas n partes iguais: 360° ÷ n. No hexágono da figura, n = 6 e cada ângulo central mede 360° ÷ 6 = 60°; de fato, 6 × 60° = 360°. Com 180° ÷ n, os ângulos juntos completariam só meia-volta.", expressao: "Alternativa B — 360° ÷ n", foco: "360° ÷ n", final: true, answer: "360° ÷ n"},
      ],
    },
    "geo-material-60": {
      guiaRevisado: "item12CentralEExternoRegular",
      passosResolucao: [
        {titulo: "Calcule o ângulo central", explicacao: "Imagine segmentos ligando o centro do polígono regular a cada vértice; eles não estão desenhados na figura. O ângulo central se forma no centro, entre os segmentos que vão até as pontas de um mesmo lado. Os n triângulos formados têm lados de mesmas medidas; por isso, os n ângulos centrais são iguais. Juntos, eles completam uma volta de 360°.", expressao: "central = 360° ÷ n", foco: "central"},
        {titulo: "Encontre a soma dos ângulos externos", explicacao: "O ângulo externo fica entre um lado e o prolongamento do lado vizinho. Em cada vértice, o interno e o externo formam juntos meia-volta, 180°; nos n vértices, são n parcelas de 180°. As diagonais que saem de um só vértice dividem o polígono em n − 2 triângulos, e cada triângulo soma 180°. Assim, os internos usam n − 2 parcelas, e sobram 2 para os externos: 2 × 180° = 360°.", expressao: "soma dos externos = 360°", foco: "soma dos externos"},
        {titulo: "Calcule um ângulo externo", explicacao: "No polígono regular, todos os ângulos internos são iguais. Cada externo é o que falta ao interno para completar 180°; por isso, os n externos também são iguais. Divida a soma deles por n.", expressao: "externo = 360° ÷ n", foco: "externo"},
        {titulo: "Compare os dois ângulos", explicacao: "O central e o externo resultam da mesma divisão; portanto, são iguais. Confira no hexágono regular: o central mede 360° ÷ 6 = 60°. Cada interno mede 720° ÷ 6 = 120°, e o externo mede 180° − 120° = 60°. Nenhum é o dobro do outro, e a soma dos dois é 120°, não 360°.", expressao: "Alternativa C — Eles têm a mesma medida", foco: "mesma medida", final: true, answer: "Eles têm a mesma medida"},
      ],
    },
    // Item 11 — Cálculos — Paralelogramo, retângulo, losango, quadrado, trapézio
    "geo-53": {
      guiaRevisado: "item11SomaAngulosQuadrilatero",
      passosResolucao: [
        {titulo: "Descubra a soma dos quatro ângulos", explicacao: "Imagine uma diagonal ligando dois vértices opostos da figura. Ela separa o quadrilátero em dois triângulos, e os ângulos desses triângulos, juntos, formam os quatro ângulos do quadrilátero. Como os ângulos de cada triângulo somam 180°, o total é o dobro disso.", expressao: "soma = 2 · 180° = 360°", foco: "360°"},
        {titulo: "Some os três ângulos conhecidos", explicacao: "A figura mostra 80°, 90° e 100°. Primeiro, 80° + 90° = 170°; depois, 170° + 100° = 270°. Essa é a parte dos 360° que já conhecemos.", expressao: "80° + 90° + 100° = 270°", foco: "80° + 90° + 100°"},
        {titulo: "Calcule o ângulo que falta", explicacao: "O quarto ângulo, indicado por x, é o que falta para ir de 270° até 360°. Por isso, subtraia do total a soma dos três ângulos conhecidos.", expressao: "x = 360° − 270° = 90°", foco: "360° − 270°"},
        {titulo: "Confira a soma e conclua", explicacao: "Com os quatro ângulos, 80° + 90° + 100° + 90° = 360°, como deve ser. Então, o quarto ângulo mede 90°, a mesma medida de um dos ângulos dados.", expressao: "Alternativa B — 90°", foco: "Alternativa B", final: true, answer: "90°"},
      ],
    },
    "geo-material-61": {
      guiaRevisado: "item11ParalelogramoEquacoes",
      passosResolucao: [
        {titulo: "Relacione os dois ângulos consecutivos", explicacao: "Ângulos consecutivos são vizinhos: ficam nas duas pontas de um mesmo lado. Imagine esse lado prolongado para cima. Como os lados de cima e de baixo são paralelos, o ângulo que surge acima do lado de cima é igual ao ângulo de baixo, 3x + 10°. Ele e o ângulo 2x + 20° completam meia-volta; por isso, os dois ângulos dados somam 180°. Como tudo está em graus, escreva só os números.", expressao: "(3x + 10) + (2x + 20) = 180", foco: "(3x + 10) + (2x + 20)"},
        {titulo: "Junte os termos parecidos", explicacao: "Some os termos com x: 3x + 2x = 5x. Depois, some os números sem x: 10 + 20 = 30.", expressao: "5x + 30 = 180", foco: "5x"},
        {titulo: "Deixe 5x sozinho na igualdade", explicacao: "À esquerda, 30 está somado a 5x. Subtraia 30 dos dois lados: a igualdade continua verdadeira, e à esquerda sobra apenas 5x.", expressao: "5x = 180 − 30 = 150", foco: "180 − 30"},
        {titulo: "Encontre o valor de x", explicacao: "Cinco vezes x é igual a 150. Para encontrar x, divida os dois lados da igualdade por 5.", expressao: "x = 150 ÷ 5 = 30", foco: "150 ÷ 5"},
        {titulo: "Confira os ângulos e conclua", explicacao: "Com x = 30, um ângulo mede 3 · 30 + 10 = 100 graus e o outro mede 2 · 30 + 20 = 80 graus. A soma é 100° + 80° = 180°, como esperado. Logo, x vale 30.", expressao: "Alternativa C — 30", foco: "30", final: true, answer: "30"},
      ],
    },
    "geo-material-62": {
      guiaRevisado: "item11ParalelogramoEquacoes",
      passosResolucao: [
        {titulo: "Iguale os dois ângulos opostos", explicacao: "No paralelogramo, dois ângulos vizinhos somam 180°, porque ficam entre lados paralelos, nas pontas de um mesmo lado. Os dois ângulos dados estão em vértices opostos e têm um vizinho em comum. Cada um é o que falta a esse vizinho para completar 180°; por isso, os dois são iguais. Como as medidas estão em graus, escreva só os números.", expressao: "5x − 10 = 3x + 30", foco: "5x − 10 = 3x + 30"},
        {titulo: "Reúna os termos com x", explicacao: "Há termos com x dos dois lados. Subtraia 3x de cada lado: à esquerda, 5x − 3x = 2x; à direita, sobra apenas 30.", expressao: "2x − 10 = 30", foco: "2x − 10"},
        {titulo: "Desfaça a subtração de 10", explicacao: "Some 10 aos dois lados da igualdade. À esquerda, a subtração de 10 é desfeita e sobra 2x; à direita, 30 + 10 = 40.", expressao: "2x = 30 + 10 = 40", foco: "30 + 10"},
        {titulo: "Encontre o valor de x", explicacao: "O dobro de x é 40. Então, x é a metade: divida os dois lados da igualdade por 2.", expressao: "x = 40 ÷ 2 = 20", foco: "40"},
        {titulo: "Confira os ângulos e conclua", explicacao: "Com x = 20, os ângulos medem 5 · 20 − 10 = 90 graus e 3 · 20 + 30 = 90 graus, que são iguais. O desenho aparece inclinado porque é só um esboço; a conta é que define as medidas. Portanto, x vale 20.", expressao: "Alternativa B — 20", foco: "20", final: true, answer: "20"},
      ],
    },
    "geo-material-63": {
      guiaRevisado: "item11ParalelogramoEquacoes",
      passosResolucao: [
        {titulo: "Iguale os dois lados opostos", explicacao: "Imagine uma diagonal no paralelogramo. Ela forma dois triângulos que têm essa diagonal em comum. Como os lados opostos são paralelos, os ângulos nas pontas da diagonal também são iguais de um triângulo para o outro. Os triângulos têm, então, as mesmas medidas, e os lados opostos são iguais: AB = DC. Como os dois lados estão em centímetros, escreva só os números.", expressao: "3x + 2 = 20", foco: "3x + 2 = 20"},
        {titulo: "Deixe 3x sozinho na igualdade", explicacao: "À esquerda, 2 está somado a 3x. Subtraia 2 dos dois lados para manter a igualdade verdadeira e deixar apenas 3x à esquerda.", expressao: "3x = 20 − 2 = 18", foco: "20 − 2"},
        {titulo: "Encontre o valor de x", explicacao: "O triplo de x é 18. Para encontrar x, divida os dois lados da igualdade por 3.", expressao: "x = 18 ÷ 3 = 6", foco: "18"},
        {titulo: "Confira os lados e conclua", explicacao: "Trocando x por 6, o lado AB mede 3 · 6 + 2 = 18 + 2 = 20 cm, a mesma medida do lado oposto. Logo, x vale 6.", expressao: "Alternativa B — 6", foco: "6", final: true, answer: "6"},
      ],
    },
    "geo-material-64": {
      guiaRevisado: "item11ParalelogramoEquacoes",
      passosResolucao: [
        {titulo: "Iguale as duas partes da diagonal", explicacao: "As duas diagonais se encontram em M. Compare o triângulo formado por M e pelo lado de cima com o formado por M e pelo lado de baixo: esses lados são iguais e, como são paralelos, os ângulos nas pontas deles também são iguais. Os triângulos têm, então, as mesmas medidas; por isso, M fica no meio de cada diagonal, e 2x − 1 e x + 5 são iguais.", expressao: "2x − 1 = x + 5", foco: "2x − 1 = x + 5"},
        {titulo: "Reúna os termos com x", explicacao: "Subtraia x dos dois lados da igualdade. À esquerda, 2x − x = x; à direita, sobra apenas 5.", expressao: "x − 1 = 5", foco: "x − 1 = 5"},
        {titulo: "Encontre o valor de x", explicacao: "À esquerda, 1 está sendo subtraído de x. Some 1 aos dois lados para desfazer essa subtração.", expressao: "x = 5 + 1 = 6", foco: "5 + 1"},
        {titulo: "Confira as duas partes e conclua", explicacao: "Com x = 6, uma parte mede 2 · 6 − 1 = 11 e a outra mede 6 + 5 = 11. As medidas são iguais, como deve acontecer quando M é o meio da diagonal. Portanto, x vale 6.", expressao: "Alternativa C — 6", foco: "6", final: true, answer: "6"},
      ],
    },
    "geo-material-65": {
      guiaRevisado: "item11DiagonaisRetanguloQuadrado",
      passosResolucao: [
        {titulo: "Reconheça as duas metades iguais", explicacao: "Os lados de cima e de baixo do retângulo são iguais e paralelos. Cada um forma, com o ponto de encontro das diagonais, um triângulo. Como esses lados são paralelos, os ângulos nas pontas deles também são iguais. Os dois triângulos têm, então, as mesmas medidas; por isso, o ponto de encontro fica no meio de cada diagonal. Na figura, cada metade está indicada por x.", expressao: "partes da diagonal: x e x", foco: "x e x"},
        {titulo: "Reparta a diagonal ao meio", explicacao: "As duas metades juntas formam a diagonal de 18 cm: x + x = 18 cm, ou seja, 2x = 18 cm. Para encontrar uma delas, divida 18 cm por 2.", expressao: "x = 18 cm ÷ 2 = 9 cm", foco: "18 cm"},
        {titulo: "Confira a soma e conclua", explicacao: "Juntando as duas metades, 9 cm + 9 cm = 18 cm, que é a diagonal inteira. Portanto, cada metade mede 9 cm.", expressao: "Alternativa B — 9 cm", foco: "9 cm", final: true, answer: "9 cm", rotuloFigura: false},
      ],
    },
    "geo-material-66": {
      guiaRevisado: "item11DiagonaisRetanguloQuadrado",
      passosResolucao: [
        {titulo: "Reconheça as duas partes iguais", explicacao: "A diagonal separa o quadrado em dois triângulos. Cada triângulo tem como lados a diagonal e dois lados do quadrado. Como os quatro lados do quadrado são iguais, os dois triângulos têm os três lados com as mesmas medidas e, portanto, os mesmos ângulos. Por isso, a diagonal divide o ângulo do quadrado em duas partes iguais, indicadas por x.", expressao: "partes do ângulo: x e x", foco: "x e x"},
        {titulo: "Reparta o ângulo reto ao meio", explicacao: "Todo ângulo interno do quadrado é reto, ou seja, mede 90°. As duas partes formam esse ângulo: x + x = 90°, ou seja, 2x = 90°. Para encontrar uma delas, divida 90° por 2.", expressao: "x = 90° ÷ 2 = 45°", foco: "90°"},
        {titulo: "Confira a soma e conclua", explicacao: "As duas partes recompõem o ângulo reto: 45° + 45° = 90°. Portanto, cada parte mede 45°.", expressao: "Alternativa B — 45°", foco: "45°", final: true, answer: "45°", rotuloFigura: false},
      ],
    },
    "geo-material-67": {
      guiaRevisado: "item11DiagonaisLosango",
      passosResolucao: [
        {titulo: "Compare os triângulos do losango", explicacao: "As diagonais separam o losango em quatro triângulos. Cada um tem um lado do losango, e os quatro lados do losango são iguais. Os outros dois lados são uma metade de cada diagonal, porque o losango é um paralelogramo e, nele, as diagonais se cortam ao meio. Assim, os quatro triângulos têm os três lados com as mesmas medidas e, portanto, os mesmos ângulos.", expressao: "quatro triângulos iguais", foco: "quatro triângulos iguais"},
        {titulo: "Junte os ângulos em volta do cruzamento", explicacao: "Cada triângulo tem um ângulo no ponto em que as diagonais se cruzam. Esses quatro ângulos são iguais e, lado a lado, completam uma volta inteira, que mede 360°.", expressao: "soma dos 4 ângulos = 360°", foco: "360°"},
        {titulo: "Calcule um dos quatro ângulos", explicacao: "Como a volta de 360° está repartida em quatro ângulos iguais, divida 360° por 4.", expressao: "360° ÷ 4 = 90°", foco: "360° ÷ 4"},
        {titulo: "Confira a volta e conclua", explicacao: "Os quatro ângulos completam a volta: 4 · 90° = 360°. A conta não dependeu das medidas D e d das diagonais; então, em qualquer losango, elas se cruzam formando 90°, isto é, são perpendiculares.", expressao: "Alternativa D — 90°", foco: "90°", final: true, answer: "90°"},
      ],
    },
    "geo-material-68": {
      guiaRevisado: "item11AngulosTrapezio",
      passosResolucao: [
        {titulo: "Relacione os ângulos do mesmo lado", explicacao: "Os dois ângulos ficam nas pontas de um mesmo lado não base, isto é, de um lado que liga uma base à outra. Imagine esse lado prolongado para cima. Como as bases são paralelas, o ângulo que surge acima da base menor também mede 72°. Ele e o ângulo x completam meia-volta, que mede 180°.", expressao: "72° + x = 180°", foco: "72°"},
        {titulo: "Calcule o ângulo que falta", explicacao: "O ângulo x é o que falta a 72° para chegar a 180°. Por isso, subtraia 72° dos dois lados da igualdade.", expressao: "x = 180° − 72° = 108°", foco: "180° − 72°"},
        {titulo: "Confira a soma e conclua", explicacao: "Os dois ângulos juntos medem 72° + 108° = 180°, como deve ser entre bases paralelas. A alternativa 288° viria de subtrair 72° de 360°, que é a soma dos quatro ângulos, e não só desses dois. Portanto, o outro ângulo mede 108°.", expressao: "Alternativa B — 108°", foco: "108°", final: true, answer: "108°"},
      ],
    },
    "geo-material-69": {
      guiaRevisado: "item11AngulosTrapezio",
      passosResolucao: [
        {titulo: "Relacione os ângulos do mesmo lado", explicacao: "Na figura, os dois ângulos ficam nas pontas de um lado que liga as bases. Imagine esse lado prolongado para cima. Como as bases são paralelas, o ângulo que surge acima da base menor é igual ao de baixo, x. Ele e o ângulo x + 20° completam meia-volta; por isso, os dois ângulos dados somam 180°.", expressao: "x + (x + 20°) = 180°", foco: "x + (x + 20°)"},
        {titulo: "Junte os termos com x", explicacao: "À esquerda, x aparece duas vezes: x + x é o mesmo que 2x. Os 20° continuam somados.", expressao: "2x + 20° = 180°", foco: "2x + 20°"},
        {titulo: "Deixe 2x sozinho na igualdade", explicacao: "Subtraia 20° dos dois lados. A igualdade continua verdadeira, e à esquerda sobra apenas 2x.", expressao: "2x = 180° − 20° = 160°", foco: "180° − 20°"},
        {titulo: "Encontre o valor de x", explicacao: "Se o dobro de x é 160°, então x é a metade de 160°. Divida os dois lados da igualdade por 2.", expressao: "x = 160° ÷ 2 = 80°", foco: "160°"},
        {titulo: "Confira os ângulos e conclua", explicacao: "Um ângulo mede 80° e o outro mede 80° + 20° = 100°. Juntos, 80° + 100° = 180°. A alternativa 100° é a medida do outro ângulo; a pergunta é sobre x, que vale 80°.", expressao: "Alternativa B — 80°", foco: "80°", final: true, answer: "80°"},
      ],
    },
    "geo-material-70": {
      guiaRevisado: "item11AngulosTrapezio",
      passosResolucao: [
        {titulo: "Relacione os ângulos do mesmo lado", explicacao: "O ângulo adjacente é o vizinho: ele fica na outra ponta do mesmo lado que liga as bases. Na figura, é o ângulo x. Imagine esse lado prolongado para cima. Como as bases são paralelas, o ângulo que surge acima da base menor também mede 70°. Ele e x completam meia-volta, que mede 180°.", expressao: "70° + x = 180°", foco: "70°"},
        {titulo: "Calcule o ângulo da base menor", explicacao: "O ângulo x é o que falta a 70° para completar 180°. Subtraia 70° dos dois lados da igualdade.", expressao: "x = 180° − 70° = 110°", foco: "180° − 70°"},
        {titulo: "Confira a soma e conclua", explicacao: "Os dois ângulos somam 70° + 110° = 180°. No trapézio isósceles, os ângulos iguais são os de uma mesma base: o outro ângulo da base maior é que também mede 70°. O ângulo adjacente, na base menor, mede 110°.", expressao: "Alternativa D — 110°", foco: "110°", final: true, answer: "110°"},
      ],
    },
    "geo-material-71": {
      guiaRevisado: "item11SomaAngulosQuadrilatero",
      passosResolucao: [
        {titulo: "Descubra a soma dos quatro ângulos", explicacao: "Imagine uma diagonal ligando dois vértices opostos da figura. Ela separa o quadrilátero em dois triângulos, cujos ângulos, juntos, formam os quatro ângulos do quadrilátero. Cada triângulo tem ângulos que somam 180°; então, os dois reúnem 360°.", expressao: "soma = 2 · 180° = 360°", foco: "360°"},
        {titulo: "Escreva a soma com as medidas dadas", explicacao: "Os quatro ângulos medem x, x + 20°, 100° e 120°. Como sabemos que a soma deles é 360°, podemos escrever uma igualdade com x.", expressao: "x + (x + 20°) + 100° + 120° = 360°", foco: "20°) + 100° + 120°"},
        {titulo: "Junte os termos parecidos", explicacao: "Some os termos com x: x + x = 2x. Depois, some as medidas conhecidas: 20° + 100° + 120° = 240°.", expressao: "2x + 240° = 360°", foco: "240°"},
        {titulo: "Deixe 2x sozinho na igualdade", explicacao: "À esquerda, 240° está somado a 2x. Subtraia 240° dos dois lados para sobrar apenas 2x.", expressao: "2x = 360° − 240° = 120°", foco: "360° − 240°"},
        {titulo: "Encontre o valor de x", explicacao: "O dobro de x é 120°. Para encontrar x, divida os dois lados da igualdade por 2.", expressao: "x = 120° ÷ 2 = 60°", foco: "60°"},
        {titulo: "Confira e conclua", explicacao: "Com x = 60°, o segundo ângulo mede 60° + 20° = 80°. A soma fica 60° + 80° + 100° + 120° = 360°, como deve ser. A alternativa 80° é a medida de x + 20°; já x vale 60°.", expressao: "Alternativa B — 60°", foco: "60°", final: true, answer: "60°", rotuloFigura: false},
      ],
    },
    "geo-calc-47": {
      guiaRevisado: "item11SomaAngulosQuadrilatero",
      passosResolucao: [
        {titulo: "Entenda a soma de 360°", explicacao: "O enunciado informa que a soma dos ângulos internos é 360°. Para entender esse valor, imagine uma diagonal separando a figura em dois triângulos: os ângulos de cada um somam 180°, e os dois juntos reúnem os quatro ângulos do quadrilátero.", expressao: "soma = 2 · 180° = 360°", foco: "360°"},
        {titulo: "Some os três ângulos conhecidos", explicacao: "A figura mostra 75°, 110° e 80°. Primeiro, 75° + 110° = 185°; depois, 185° + 80° = 265°.", expressao: "75° + 110° + 80° = 265°", foco: "75° + 110° + 80°"},
        {titulo: "Calcule o ângulo que falta", explicacao: "Os três ângulos conhecidos ocupam 265° dos 360°. O restante é o ângulo x; por isso, subtraia 265° de 360°.", expressao: "x = 360° − 265° = 95°", foco: "360° − 265°"},
        {titulo: "Confira a soma e conclua", explicacao: "Somando os quatro ângulos, 75° + 110° + 80° + 95° = 360°. A alternativa 265° é só a soma dos três ângulos conhecidos; o ângulo x mede 95°.", expressao: "Alternativa C — 95°", foco: "95°", final: true, answer: "95°"},
      ],
    },
    "geo-calc-48": {
      guiaRevisado: "item11SomaAngulosQuadrilatero",
      passosResolucao: [
        {titulo: "Entenda a soma de 360°", explicacao: "A soma de 360°, dada no enunciado, vem dos triângulos. Uma diagonal imaginada entre dois vértices opostos divide o quadrilátero em dois triângulos. Cada um tem ângulos que somam 180°, e todos eles juntos formam os quatro ângulos da figura.", expressao: "soma = 2 · 180° = 360°", foco: "360°"},
        {titulo: "Some os três ângulos conhecidos", explicacao: "Os ângulos conhecidos medem 82°, 98° e 95°. Some os dois primeiros, 82° + 98° = 180°, e junte o terceiro: 180° + 95° = 275°.", expressao: "82° + 98° + 95° = 275°", foco: "82° + 98° + 95°"},
        {titulo: "Calcule o ângulo que falta", explicacao: "Dos 360°, já conhecemos 275°. O ângulo x é a diferença entre o total e essa soma.", expressao: "x = 360° − 275° = 85°", foco: "360° − 275°"},
        {titulo: "Confira a soma e conclua", explicacao: "Juntando o valor encontrado aos três ângulos dados, 82° + 98° + 95° + 85° = 360°. O total está completo; portanto, x mede 85°.", expressao: "Alternativa D — 85°", foco: "85°", final: true, answer: "85°"},
      ],
    },
  };
  perguntas.forEach((questao) => {
    const revisao = revisoes[questao.aprenderId];
    if (revisao) Object.assign(questao, revisao);
  });
})();

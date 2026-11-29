/* Decola ENEM — resolução e guia revisados de cada questão, por aprenderId, um bloco por item. */
(() => {
  const revisoes = {
    // Item 2 — Conceitos — construção de ângulo de 60° com régua e compasso
    "geo-material-80": {
      guiaRevisado: "item2ProximoArco60",
      diagrama: {"tipo":"construcao-60-neutra"},
      passosResolucao: [
        {titulo: "Identifique o objetivo da construção", explicacao: "Quer-se um ângulo de 60° com vértice O, sendo a semirreta já traçada um de seus lados.", expressao: "ângulo em O = 60°", foco: "60°", estadoVisual: "primeiro-arco"},
        {titulo: "Nomeie a primeira interseção", explicacao: "O primeiro arco, de centro O e abertura r, corta a semirreta em um ponto; chame-o de Q.", expressao: "Q = arco(O, r) ∩ semirreta", foco: "Q", estadoVisual: "primeiro-arco"},
        {titulo: "Leia a distância garantida pelo primeiro arco", explicacao: "Q pertence ao arco de centro O e raio r, logo está a r de O.", expressao: "OQ = r", foco: "OQ = r", estadoVisual: "primeiro-arco"},
        {titulo: "Escolha o triângulo-alvo", explicacao: "Chame de P o ponto, ainda não marcado, pelo qual passará o segundo lado do ângulo. Um triângulo de três lados iguais tem três ângulos iguais; por isso, basta que O, P e Q formem esse triângulo.", expressao: "OP = OQ = PQ", foco: "OP = OQ = PQ", estadoVisual: "primeiro-arco"},
        {titulo: "Confirme a medida de cada ângulo do triângulo-alvo", explicacao: "Os três ângulos iguais somam 180°; divida o total por 3.", expressao: "180° ÷ 3 = 60°", foco: "60°", estadoVisual: "primeiro-arco"},
        {titulo: "Traduza a condição OP = r", explicacao: "Como OQ = r, a igualdade OP = OQ exige OP = r. Pela relação do arco, estar a r de O é estar no arco de centro O e raio r, que já foi traçado.", expressao: "OP = r ⇔ P ∈ arco(O, r)", foco: "P ∈ arco(O, r)", estadoVisual: "primeiro-arco"},
        {titulo: "Traduza a condição PQ = r", explicacao: "Como OQ = r, a igualdade PQ = OQ exige PQ = r. Estar a r de Q é estar num arco de centro Q e raio r; esse arco ainda não existe.", expressao: "PQ = r ⇔ P ∈ arco(Q, r)", foco: "arco(Q, r)", estadoVisual: "primeiro-arco"},
        {titulo: "Trace o arco que garante PQ = r", explicacao: "Ponha a ponta seca em Q, a primeira interseção, mantenha a abertura r e trace o arco; ele corta o primeiro arco em P.", expressao: "P = arco(O, r) ∩ arco(Q, r)", foco: "P", estadoVisual: "segundo-arco"},
        {titulo: "Una O, P e Q", explicacao: "Ligue O a P e P a Q para ver os três segmentos da construção; OP é o segundo lado do ângulo.", expressao: "△OPQ", foco: "OPQ", estadoVisual: "triangulo"},
        {titulo: "Verifique o lado OP", explicacao: "P também está no arco de centro O e raio r.", expressao: "OP = r", foco: "OP = r", estadoVisual: "op-r"},
        {titulo: "Verifique o lado PQ", explicacao: "P está no arco de centro Q, traçado com a mesma abertura r.", expressao: "PQ = r", foco: "PQ = r", estadoVisual: "pq-r"},
        {titulo: "Combine as três igualdades", explicacao: "Os três segmentos medem r, então têm o mesmo comprimento.", expressao: "OP = OQ = PQ", foco: "OP = OQ = PQ", estadoVisual: "lados-congruentes"},
        {titulo: "Classifique o triângulo OPQ", explicacao: "Um triângulo com três lados congruentes é equilátero.", expressao: "△OPQ é equilátero", foco: "OPQ", estadoVisual: "classificacao"},
        {titulo: "Leia o ângulo em O", explicacao: "Cada ângulo interno do triângulo equilátero mede 60°, inclusive o ângulo de vértice O.", expressao: "m(∠POQ) = 60°", foco: "60°", estadoVisual: "angulo-60"},
        {titulo: "Teste a alternativa A", explicacao: "Com outra abertura s, o segundo arco garante PQ = s; como s ≠ r, os três lados deixam de ser iguais e os 60° não ficam garantidos.", expressao: "s ≠ r ⇒ PQ ≠ OQ", foco: "PQ ≠ OQ", estadoVisual: "angulo-60"},
        {titulo: "Teste as alternativas C e D", explicacao: "Uma perpendicular forma ângulo de 90°, não de 60°; dividir a semirreta só marca pontos alinhados com O. Nenhuma das duas ações marca um ponto P com PQ = r.", expressao: "C e D não garantem PQ = r", foco: "PQ = r", estadoVisual: "angulo-60"},
        {titulo: "Conclua com a alternativa", explicacao: "O único passo que garante PQ = r, completando o triângulo de três lados iguais, é traçar o segundo arco com centro na primeira interseção Q e a mesma abertura r.", expressao: "Alternativa B — Marcar, com a mesma abertura, um segundo arco a partir da primeira interseção", foco: "mesma abertura", estadoVisual: "angulo-60", final: true, answer: "Marcar, com a mesma abertura, um segundo arco a partir da primeira interseção"},
      ],
    },
    // Item 6 — Cálculos — congruência de triângulos
    "geo-material-29": {
      guiaRevisado: "item6MedidasCorrespondentes",
      passosResolucao: [
        {titulo: "Identifique a medida pedida", explicacao: "A pergunta pede o comprimento do lado EF do triângulo DEF.", expressao: "EF = ?", foco: "EF"},
        {titulo: "Registre a medida dada", explicacao: "O enunciado informa o comprimento do lado BC do triângulo ABC.", expressao: "BC = 9 cm", foco: "BC = 9 cm"},
        {titulo: "Registre a correspondência dos vértices", explicacao: "O enunciado diz qual vértice de um triângulo corresponde a qual vértice do outro.", expressao: "A↔D, B↔E, C↔F", foco: "B↔E"},
        {titulo: "Retome a propriedade da congruência", explicacao: "Triângulos congruentes podem ser sobrepostos sem esticar nem encolher; lados correspondentes têm a mesma medida.", expressao: "ΔABC ≅ ΔDEF ⇒ lado de ABC = lado correspondente de DEF", foco: "≅"},
        {titulo: "Ache o par do lado BC", explicacao: "O lado BC liga B e C; seus correspondentes são E e F, então o par de BC é o lado EF.", expressao: "BC ↔ EF", foco: "BC ↔ EF"},
        {titulo: "Escreva a igualdade dos lados correspondentes", explicacao: "Como BC e EF são correspondentes, têm a mesma medida.", expressao: "EF = BC", foco: "EF = BC"},
        {titulo: "Substitua a medida de BC", explicacao: "Troque BC pelo valor dado; a unidade continua sendo centímetro.", expressao: "EF = 9 cm", foco: "9 cm"},
        {titulo: "Verifique que não há mudança de tamanho", explicacao: "Em congruência a razão entre lados correspondentes é 1; um valor como o dobro indicaria triângulos apenas semelhantes.", expressao: "EF ÷ BC = 9 cm ÷ 9 cm = 1", foco: "= 1"},
        {titulo: "Conclua com a alternativa", explicacao: "A alternativa que corresponde ao resultado verificado é a correta.", expressao: "Alternativa C — 9 cm", foco: "9 cm", final: true, answer: "9 cm"},
      ],
    },
    "geo-material-30": {
      guiaRevisado: "item6MedidasCorrespondentes",
      passosResolucao: [
        {titulo: "Identifique o valor pedido", explicacao: "A pergunta pede o número x que aparece na medida de AB.", expressao: "x = ?", foco: "x"},
        {titulo: "Registre a medida de AB", explicacao: "O lado AB do triângulo ABC vem escrito em função de x.", expressao: "AB = 2x + 1", foco: "AB = 2x + 1"},
        {titulo: "Registre a medida de DE", explicacao: "O lado DE do triângulo DEF tem medida conhecida.", expressao: "DE = 13", foco: "DE = 13"},
        {titulo: "Leia a correspondência na notação", explicacao: "Em ΔABC ≅ ΔDEF, a ordem das letras dá A↔D e B↔E; logo, o lado AB corresponde ao lado DE.", expressao: "AB ↔ DE", foco: "AB ↔ DE"},
        {titulo: "Iguale os lados correspondentes", explicacao: "Lados correspondentes de triângulos congruentes têm a mesma medida.", expressao: "AB = DE", foco: "AB = DE"},
        {titulo: "Substitua as duas medidas", explicacao: "Troque AB por 2x + 1 e DE por 13 para obter uma equação em x.", expressao: "2x + 1 = 13", foco: "2x + 1 = 13"},
        {titulo: "Desfaça a soma de 1", explicacao: "Subtraia 1 dos dois lados para isolar o termo 2x.", expressao: "2x + 1 − 1 = 13 − 1", foco: "− 1"},
        {titulo: "Efetue a subtração", explicacao: "À esquerda resta 2x; à direita, 13 − 1.", expressao: "2x = 12", foco: "2x = 12"},
        {titulo: "Desfaça a multiplicação por 2", explicacao: "Divida os dois lados por 2; 12 ainda é o valor de 2x, não de x.", expressao: "2x ÷ 2 = 12 ÷ 2", foco: "÷ 2"},
        {titulo: "Efetue a divisão", explicacao: "À esquerda resta x; à direita, 12 ÷ 2.", expressao: "x = 6", foco: "x = 6"},
        {titulo: "Verifique na medida de AB", explicacao: "Substituindo x em 2x + 1, AB deve resultar igual a DE.", expressao: "2 · 6 + 1 = 12 + 1 = 13", foco: "13"},
        {titulo: "Conclua com a alternativa", explicacao: "A alternativa que corresponde ao resultado verificado é a correta.", expressao: "Alternativa B — 6", foco: "6", final: true, answer: "6"},
      ],
    },
    "geo-material-31": {
      guiaRevisado: "item6TerceiroAngulo",
      passosResolucao: [
        {titulo: "Identifique o ângulo pedido", explicacao: "A pergunta pede o terceiro ângulo interno, chamado x na figura.", expressao: "x = ?", foco: "x"},
        {titulo: "Registre os ângulos dados", explicacao: "Dois ângulos internos do mesmo triângulo são conhecidos.", expressao: "45° e 70°", foco: "45°"},
        {titulo: "Interprete o caso ALA", explicacao: "ALA garante a congruência; então os ângulos correspondentes dos dois triângulos são iguais, e o terceiro ângulo é o mesmo nos dois. Basta calculá-lo em um deles.", expressao: "ALA ⇒ ângulos correspondentes iguais", foco: "ALA"},
        {titulo: "Escreva a soma dos ângulos internos", explicacao: "Em qualquer triângulo, os três ângulos internos juntos formam um ângulo raso.", expressao: "Â + B̂ + Ĉ = 180°", foco: "180°"},
        {titulo: "Substitua os ângulos conhecidos", explicacao: "Troque dois dos ângulos por 45° e 70° e o terceiro por x.", expressao: "45° + 70° + x = 180°", foco: "45° + 70°"},
        {titulo: "Some os ângulos conhecidos", explicacao: "Junte os dois valores conhecidos em um só.", expressao: "115° + x = 180°", foco: "115°"},
        {titulo: "Isole x", explicacao: "Subtraia 115° dos dois lados da equação.", expressao: "x = 180° − 115°", foco: "180° − 115°"},
        {titulo: "Efetue a subtração", explicacao: "Nas unidades, 0 − 5 exige pedir emprestado: 10 − 5 = 5; nas dezenas, 7 − 1 = 6. A unidade é grau.", expressao: "x = 65°", foco: "65°"},
        {titulo: "Verifique a soma interna", explicacao: "Os três ângulos devem somar 180°.", expressao: "45° + 70° + 65° = 180°", foco: "180°"},
        {titulo: "Conclua com a alternativa", explicacao: "A alternativa que corresponde ao resultado verificado é a correta.", expressao: "Alternativa C — 65°", foco: "65°", final: true, answer: "65°"},
      ],
    },
    "geo-material-32": {
      guiaRevisado: "item6MedidasCorrespondentes",
      passosResolucao: [
        {titulo: "Identifique o valor pedido", explicacao: "A pergunta pede o número x que aparece na medida de um dos catetos.", expressao: "x = ?", foco: "x"},
        {titulo: "Registre o cateto do primeiro triângulo", explicacao: "O cateto do primeiro triângulo vem escrito em função de x.", expressao: "cateto 1 = x + 3", foco: "x + 3"},
        {titulo: "Registre o cateto correspondente", explicacao: "O cateto correspondente, no segundo triângulo, tem medida conhecida.", expressao: "cateto 2 = 11 cm", foco: "11 cm"},
        {titulo: "Interprete o caso A.L.L.", explicacao: "Ângulo reto, hipotenusa e um cateto congruentes garantem que os dois triângulos retângulos são congruentes.", expressao: "A.L.L. ⇒ triângulos congruentes", foco: "A.L.L."},
        {titulo: "Iguale os catetos correspondentes", explicacao: "Em triângulos congruentes, elementos correspondentes têm a mesma medida.", expressao: "cateto 1 = cateto 2", foco: "cateto 1 = cateto 2"},
        {titulo: "Substitua as duas medidas", explicacao: "Troque cada cateto pela sua medida; x fica em centímetros, como 11 cm.", expressao: "x + 3 = 11", foco: "x + 3 = 11"},
        {titulo: "Desfaça a soma de 3", explicacao: "Subtraia 3 dos dois lados; somar 3 seria repetir a operação, não desfazê-la.", expressao: "x + 3 − 3 = 11 − 3", foco: "− 3"},
        {titulo: "Efetue a subtração", explicacao: "À esquerda resta x; à direita, 11 − 3.", expressao: "x = 8", foco: "x = 8"},
        {titulo: "Verifique no cateto", explicacao: "Substituindo x em x + 3, o cateto deve medir 11 cm.", expressao: "8 + 3 = 11", foco: "11"},
        {titulo: "Conclua com a alternativa", explicacao: "A alternativa que corresponde ao resultado verificado é a correta.", expressao: "Alternativa C — 8", foco: "8", final: true, answer: "8"},
      ],
    },
    // Item 9 — Cálculos — razão entre áreas (k²) e entre volumes (k³)
    "geo-59": {
      guiaRevisado: "item9FatorArea",
      passosResolucao: [
        {titulo: "Identifique o fator pedido", explicacao: "A pergunta não pede a área, e sim por quanto a área original fica multiplicada: a razão entre a área nova A' e a área original A.", expressao: "A' ÷ A = ?", foco: "A' ÷ A"},
        {titulo: "Registre a diagonal maior", explicacao: "Dado do enunciado, marcado na figura.", expressao: "D = 16 cm", foco: "16 cm"},
        {titulo: "Registre a diagonal menor", explicacao: "Dado do enunciado, marcado na figura.", expressao: "d = 12 cm", foco: "12 cm"},
        {titulo: "Escreva a fórmula da área do losango", explicacao: "As diagonais do losango são perpendiculares e o dividem em triângulos retângulos; juntos, eles ocupam metade do retângulo de lados D e d.", expressao: "A = (D · d) ÷ 2", foco: "D · d"},
        {titulo: "Interprete os símbolos", explicacao: "D e d são as diagonais, em cm; A é a área, em cm², porque cm · cm = cm².", expressao: "D, d em cm → A em cm²", foco: "cm²"},
        {titulo: "Substitua as diagonais originais", explicacao: "Troque D por 16 e d por 12.", expressao: "A = (16 · 12) ÷ 2", foco: "16 · 12"},
        {titulo: "Multiplique as diagonais originais", explicacao: "16 · 12 = 160 + 32.", expressao: "A = 192 ÷ 2", foco: "192"},
        {titulo: "Divida por 2 a área original", explicacao: "Metade de 192, em cm².", expressao: "A = 96 cm²", foco: "96 cm²"},
        {titulo: "Dobre a diagonal maior", explicacao: "Dobrar é multiplicar por 2.", expressao: "D' = 2 · 16 cm = 32 cm", foco: "32 cm"},
        {titulo: "Dobre a diagonal menor", explicacao: "A outra diagonal também é multiplicada por 2.", expressao: "d' = 2 · 12 cm = 24 cm", foco: "24 cm"},
        {titulo: "Substitua as novas diagonais", explicacao: "A fórmula é a mesma; trocam-se só as medidas.", expressao: "A' = (32 · 24) ÷ 2", foco: "32 · 24"},
        {titulo: "Multiplique as novas diagonais", explicacao: "32 · 24 = 640 + 128.", expressao: "A' = 768 ÷ 2", foco: "768"},
        {titulo: "Divida por 2 a área nova", explicacao: "Metade de 768, em cm².", expressao: "A' = 384 cm²", foco: "384 cm²"},
        {titulo: "Monte a razão entre as áreas", explicacao: "Divida a área nova pela original; cm² ÷ cm² se cancela e o fator fica sem unidade.", expressao: "A' ÷ A = 384 cm² ÷ 96 cm²", foco: "384 cm² ÷ 96 cm²"},
        {titulo: "Efetue a divisão das áreas", explicacao: "96 cabe exatamente 4 vezes em 384, pois 96 · 4 = 384.", expressao: "A' ÷ A = 4", foco: "4"},
        {titulo: "Verifique com o fator k²", explicacao: "As duas medidas da fórmula foram multiplicadas por k = 2; pela relação A' = k² · A, o fator deve ser 2 · 2.", expressao: "k² = 2 · 2 = 4", foco: "k²"},
        {titulo: "Conclua com a alternativa", explicacao: "A alternativa que corresponde ao resultado verificado é a correta.", expressao: "Alternativa C — 4", foco: "4", final: true, answer: "4"},
      ],
    },
  };
  perguntas.forEach((questao) => {
    const revisao = revisoes[questao.aprenderId];
    if (revisao) Object.assign(questao, revisao);
  });
})();

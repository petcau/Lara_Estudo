/* Decola ENEM — guias do Aprender revisados pelo fluxo de agentes, um bloco por item da
   ordem de revisão (agents/ordem-revisao-geometria.md). Usa criarGuiaFocado de learning-guides.js. */
Object.assign(guiasGeometriaFocados, {
  // Item 2 — Conceitos — construção de ângulo de 60° com régua e compasso
  item2ProximoArco60: criarGuiaFocado({
    titulo: "Escolha o passo que garante a distância que falta",
    introducao: "Numa construção com régua e compasso, cada traço garante uma distância. Para decidir o próximo passo, compare o que já está garantido com o que o objetivo exige.",
    diagrama: ["Ache o centro de cada arco","Leia a distância garantida","Compare com o objetivo","Escolha a ação que falta"],
    ideia: "Um arco traçado com centro K e abertura r é um trecho da circunferência de centro K e raio r, formada exatamente pelos pontos que estão à distância r de K; na construção, o arco é traçado longo o bastante para passar pelos pontos procurados. O que a relação calcula: a distância de um ponto do arco até o centro do arco. Símbolos: K é o centro (onde fica a ponta seca do compasso), r é a abertura do compasso, X é um ponto qualquer, arco(K, r) é o arco de centro K e raio r, e KX é o comprimento do segmento de K até X. Por que funciona: ao girar o compasso sem mudar a abertura, a ponta do lápis fica sempre a r da ponta seca, então todo ponto marcado pelo arco está a r de K, e só esses pontos. Quando se aplica: sempre que for preciso garantir que um ponto esteja a uma distância conhecida de outro, sem régua graduada. Unidades: KX e r são comprimentos na mesma unidade (cm, m); a relação não envolve graus. Uso na construção de 60°: o ângulo em O mede 60° quando O e os dois pontos que definem seus lados formam um triângulo de três lados iguais, pois três ângulos iguais somando 180° medem 180° ÷ 3 = 60° cada; cada lado igual precisa ser garantido por um arco. Exemplo: com centro K e abertura 4 cm, um ponto X marcado no arco satisfaz KX = 4 cm; um ponto dentro da circunferência de centro K e raio 4 cm fica a menos de 4 cm de K. Erro comum: achar que dois pontos do mesmo arco ficam à distância r um do outro; o arco garante apenas a distância de cada ponto até o centro K.",
    relacao: "X ∈ arco(K, r) ⇔ KX = r",
    microquestao: {
      pergunta: "Os pontos X e Y foram marcados no mesmo arco de centro K e abertura 5 cm. Qual igualdade é garantida?",
      alternativas: ["XY = 5 cm","KX = KY = 5 cm","KX + KY = 5 cm","XY = KX + KY"],
      correta: 1,
      feedbackCorreto: "Correto: X e Y estão no arco de centro K e abertura 5 cm, então cada um está a 5 cm do centro: KX = KY = 5 cm. A distância XY depende de onde os pontos foram marcados.",
      feedbackErro: "O arco só garante a distância até o seu centro. Pergunte: de qual ponto o compasso estava a 5 cm? Esse ponto é K, então as igualdades garantidas envolvem K. XY pode ser maior ou menor que 5 cm, conforme a posição dos pontos.",
    },
    estrategia: "Liste as distâncias que os traços já feitos garantem, lembrando que cada arco garante apenas distâncias até o seu centro. Escreva as três igualdades de lados que o triângulo-alvo exige e veja qual delas ainda não está garantida. O próximo passo é a ação que garante essa igualdade sem desfazer as anteriores; descarte as ações que não criam nenhuma distância igual à já usada.",
    armadilha: "Erro comum: dividir a semirreta em seis partes iguais. Parece plausível porque 60° = 360° ÷ 6 e porque o número 6 aparece na construção do hexágono regular. Está errado porque as divisões marcam comprimentos sobre uma mesma linha: todos os pontos continuam alinhados com O, então nenhum novo lado de ângulo surge e não se obtém 60°. O raciocínio correto é obter um ponto fora da semirreta que forme, com O e com um ponto da semirreta, um triângulo de três lados iguais.",
  }),
  // Item 6 — Cálculos — congruência de triângulos
  item6MedidasCorrespondentes: criarGuiaFocado({
    titulo: "Iguale as medidas de elementos correspondentes",
    introducao: "Depois que dois triângulos são reconhecidos como congruentes, cada lado e cada ângulo de um tem um par com a mesma medida no outro; a ordem das letras diz quem é par de quem.",
    diagrama: ["Leia a correspondência","Ache o par do elemento","Iguale as medidas","Resolva e confira"],
    ideia: "Escrever ΔPQR ≅ ΔSTU significa que os vértices se correspondem na ordem em que aparecem: P↔S, Q↔T e R↔U. Por isso, cada lado corresponde ao lado formado pelos vértices correspondentes: PQ ↔ ST, QR ↔ TU e RP ↔ US; e cada ângulo ao ângulo do vértice correspondente: P̂ ↔ Ŝ, Q̂ ↔ T̂, R̂ ↔ Û. O que a relação calcula: a medida desconhecida de um lado (ou ângulo) a partir da medida do seu par. Símbolos: PQ, ST etc. são comprimentos (cm, m...), na mesma unidade nos dois triângulos; P̂, Ŝ etc. são ângulos em graus; quando uma medida vem como expressão, como 3y − 2, a letra representa um número na mesma unidade da medida. Por que funciona: congruentes significa que um triângulo pode ser colocado exatamente sobre o outro, sem esticar nem encolher; ao sobrepor, cada lado cai sobre o seu correspondente e tem, portanto, o mesmo comprimento. Os casos LLL, LAL, ALA, LAAo e, nos triângulos retângulos, A.L.L. (ângulo reto, hipotenusa e um cateto) servem para garantir a congruência a partir de três dados; garantida a congruência, todos os seis pares de elementos correspondentes ficam iguais. Quando se aplica: sempre que o enunciado afirma a congruência (pela notação, pela lista de correspondências ou pelo caso usado) e pede uma medida. Exemplo: em ΔPQR ≅ ΔSTU, QR = 3y − 2 e TU = 19 cm; QR ↔ TU, então 3y − 2 = 19, 3y = 21 e y = 7. Erro comum: emparelhar lados pela posição no desenho ou pela ordem alfabética, e não pela ordem dos vértices na notação.",
    relacao: "ΔPQR ≅ ΔSTU ⇒ PQ = ST, QR = TU, RP = US",
    microquestao: {
      pergunta: "Em ΔMNP ≅ ΔRST, NP = y − 4 e ST = 10 cm. Quanto vale y?",
      alternativas: ["2,5","10","14","40"],
      correta: 2,
      feedbackCorreto: "Correto: N↔S e P↔T, então NP ↔ ST. Assim, y − 4 = 10 e, somando 4 aos dois lados, y = 14. Confira: 14 − 4 = 10.",
      feedbackErro: "Use a ordem das letras: N corresponde a S e P corresponde a T, logo NP e ST têm a mesma medida. Escreva y − 4 = 10 e desfaça a subtração somando 4 aos dois lados.",
    },
    estrategia: "Escreva a correspondência dos vértices, descubra o par do elemento que tem a incógnita, iguale as duas medidas e resolva a equação desfazendo uma operação de cada vez. No fim, substitua o valor encontrado para conferir.",
    armadilha: "Erro comum: parar no meio da equação ou desfazer a operação errada. No exemplo 3y − 2 = 19, responder 21 (que é o valor de 3y) ou fazer 19 − 2 = 17 em vez de 19 + 2. Parece plausível porque 21 e 17 aparecem nas contas e parecem 'o resultado'. Está errado porque a pergunta pede y, não 3y, e para desfazer uma subtração é preciso somar. O raciocínio correto é isolar a letra completamente, uma operação inversa por vez, e conferir substituindo: 3 · 7 − 2 = 19.",
  }),
  item6TerceiroAngulo: criarGuiaFocado({
    titulo: "Complete o terceiro ângulo com a soma interna",
    introducao: "Em triângulos congruentes, os ângulos correspondentes são iguais; e, em cada triângulo, dois ângulos conhecidos determinam o terceiro.",
    diagrama: ["Reconheça a congruência","Some os dois conhecidos","Subtraia de 180°","Confira a soma"],
    ideia: "Em qualquer triângulo, Â + B̂ + Ĉ = 180°; isolando o ângulo que falta, Ĉ = 180° − (Â + B̂). O que a relação calcula: a medida do terceiro ângulo interno, em graus, a partir dos outros dois. Símbolos: Â, B̂ e Ĉ são as medidas dos ângulos internos nos vértices A, B e C. Por que funciona: os três ângulos internos, colocados lado a lado, formam um ângulo raso (180°); o que os dois conhecidos não ocupam é exatamente o terceiro. Onde entra a congruência: se ΔABC ≅ ΔDEF (por LLL, LAL, ALA, LAAo ou A.L.L.), então Â = D̂, B̂ = Ê e Ĉ = F̂; o terceiro ângulo de um triângulo é igual ao terceiro ângulo do outro, e basta fazer a conta em um deles. Quando se aplica: sempre que dois ângulos internos de um triângulo são conhecidos. Exemplo: ângulos de 35° e 100° → 35° + 100° = 135° e 180° − 135° = 45°; confira: 35° + 100° + 45° = 180°. Erro comum: subtrair de 180° só um dos ângulos conhecidos.",
    relacao: "Ĉ = 180° − (Â + B̂)",
    microquestao: {
      pergunta: "Em ΔABC ≅ ΔDEF, Â = 50° e B̂ = 60°. Quanto mede F̂?",
      alternativas: ["50°","60°","70°","110°"],
      correta: 2,
      feedbackCorreto: "Correto: Ĉ = 180° − (50° + 60°) = 180° − 110° = 70°, e F̂ corresponde a Ĉ, logo F̂ = 70°.",
      feedbackErro: "F̂ corresponde a Ĉ (terceira letra de cada triângulo). Calcule Ĉ subtraindo de 180° a soma dos dois ângulos conhecidos; 110° é só essa soma.",
    },
    estrategia: "Use o caso de congruência apenas para saber que os ângulos correspondentes são iguais; a conta é feita dentro de um único triângulo. Some primeiro os dois ângulos conhecidos e só depois subtraia de 180°. Confira somando os três ângulos.",
    armadilha: "Erro comum: errar a subtração por não 'pedir emprestado'. No exemplo, 180° − 135°: na casa das unidades, fazer 5 − 0 em vez de 10 − 5 leva a 55° em vez de 45°. Parece plausível porque o resultado fica próximo e 'tem cara' de ângulo. Está errado porque, conferindo, 35° + 100° + 55° = 190°, que não é 180°. O raciocínio correto é fazer a subtração com cuidado e sempre verificar se os três ângulos somam 180°.",
  }),
  // Item 9 — Cálculos — razão entre áreas (k²) e entre volumes (k³)
  item9FatorArea: criarGuiaFocado({
    titulo: "Descubra quanto a área cresce quando as medidas crescem",
    introducao: "Área é produto de duas medidas lineares; se cada uma é multiplicada por k, a área recebe o fator k duas vezes.",
    diagrama: ["Ache o fator linear k","Veja quantas medidas mudam","Eleve k ao expoente","Confira pela fórmula"],
    ideia: "Se todas as medidas lineares de uma figura plana (lados, alturas, diagonais) são multiplicadas pelo mesmo número k, a nova área é A' = k² · A. Para sólidos, com três dimensões, o novo volume é V' = k³ · V. O que a relação calcula: o fator pelo qual a área (ou o volume) fica multiplicada, A'/A = k². Símbolos: k é o fator linear, um número sem unidade (k = medida nova ÷ medida antiga); A e A' são as áreas antiga e nova, em cm², m² etc.; V e V' são volumes, em cm³, m³ etc. Por que funciona: toda fórmula de área multiplica duas medidas lineares (base × altura, diagonal × diagonal...); cada uma ganha um fator k, então o produto ganha k · k = k². Constantes da fórmula, como a divisão por 2, não mudam e se cancelam na razão A'/A. No volume entram três medidas, daí k · k · k = k³. Quando se aplica: quando todas as medidas que entram na fórmula são multiplicadas pelo mesmo k (figuras semelhantes). Se só uma medida muda, o fator da área é apenas k. Exemplo: um retângulo de base 5 cm e altura 2 cm tem área 10 cm²; triplicando as duas medidas (k = 3), fica 15 cm por 6 cm, com área 90 cm² = 9 · 10 cm², e 9 = 3². Erro comum: multiplicar a área só por k, esquecendo que duas medidas mudaram.",
    relacao: "A' = k² · A   e   V' = k³ · V",
    microquestao: {
      pergunta: "Os lados de um quadrado são multiplicados por 5. A área fica multiplicada por:",
      alternativas: ["5","10","25","125"],
      correta: 2,
      feedbackCorreto: "Correto: k = 5 e a área é lado × lado, então o fator é k² = 5 · 5 = 25. Confira: lado 1 cm → área 1 cm²; lado 5 cm → área 25 cm².",
      feedbackErro: "A área do quadrado multiplica duas medidas que foram aumentadas 5 vezes cada. Multiplique o fator 5 duas vezes; 125 = 5³ seria o fator de um volume.",
    },
    estrategia: "Identifique o fator k de cada medida que muda e conte quantas medidas da fórmula receberam esse fator. Multiplique os fatores (k · k para área). Se quiser confirmar, calcule a área antes e depois e divida uma pela outra.",
    armadilha: "Erro comum: responder com o próprio k ou com k³. No exemplo do retângulo, dizer que a área triplicou (fator 3) ou que ficou 27 vezes maior. Parece plausível porque 'as medidas triplicaram' sugere 'a área triplicou', e k³ aparece na mesma relação. Está errado porque a área multiplica duas medidas, cada uma com fator 3, e k³ vale para volume, que tem três dimensões. O raciocínio correto é contar as medidas lineares da fórmula: duas na área, fator k²; três no volume, fator k³.",
  }),
});

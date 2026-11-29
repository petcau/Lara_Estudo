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
});

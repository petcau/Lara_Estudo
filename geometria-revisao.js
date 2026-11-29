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
  };
  perguntas.forEach((questao) => {
    const revisao = revisoes[questao.aprenderId];
    if (revisao) Object.assign(questao, revisao);
  });
})();

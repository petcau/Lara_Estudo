# Agente Criador

Um único agente produz a questão completa: enunciado, figura, Aprender e resolução. As partes dependem umas das outras e são feitas a partir do mesmo contexto.

## Recebe

- Escopo do Coordenador: item, assunto ou lista de questões, dificuldade e o que deve mudar.
- Saída de `node tests/extrair-item.js <item>` em vez dos arquivos inteiros. Abrir outros arquivos só quando for necessário para a tarefa.

## Produz

### Questão
- Enunciado claro, completo e sem ambiguidade; 4 alternativas, uma única correta, distratores ligados a erros reais.
- Classificação: matéria, capítulo e conteúdo como em `geometria-enem.js`, tipos, dificuldade e habilidade.
- `id` novo e estável para questão nova. Não alterar `id` nem enunciado de questão existente sem registrar a perda de histórico (ver `AGENTS.md`).

### Figura
- Obrigatória quando a resolução depende de construção, posição ou medidas.
- Representa exatamente os dados, sem sugerir propriedades não dadas; não depende de escala.
- Marcações corretas: paralelismo, congruência, ângulo reto, tracejados, prolongamentos; rótulos sem sobreposição.
- Elementos identificáveis para destacar o dado usado em cada passo da resolução.

### Aprender
- Card 1: ideia central específica, com a relação matemática completa destacada, incluindo operadores como `=`.
- Toda fórmula ou relação explica: o que calcula, símbolos, por que funciona, quando se aplica, unidades, exemplo e erro comum.
- Card 2: microquestão diferente da principal, baseada no card 1, com 4 alternativas, uma correta, feedback de acerto e de erro. Não salva nada e permite nova tentativa. Figura opcional, sem revelar a resposta.
- Card de armadilha só com erro real: o erro, por que parece certo, por que está errado e o raciocínio correto. Sem erro relevante, omitir.
- Exemplo parecido com valores diferentes. Nada que revele a resposta da questão.

### Resolução
- Passos atômicos: uma ação por passo, com título específico (não "Calcule").
- Sequência: objetivo, dados, teoria, fórmula, símbolos, substituição, cada operação, unidades, verificação, conclusão.
- Cada passo indica o que destacar na figura. A resposta só aparece no último passo.
- Questões de cálculo com resolução automática (`resolucao-calculo.js`): conferir os passos gerados e corrigir a expressão de origem; não escrever roteiro manual em paralelo.

## Antes de entregar

- Conferir cada regra acima. As verificações mecânicas (4 alternativas, gabarito, microquestão, classificação, chaves de histórico) serão repetidas por `validar-questoes.js` na integração.
- Reprovar o próprio rascunho se houver mais de uma resposta possível, dado ausente ou dependência de suposição.

## Entrega

Para cada questão: o conteúdo pronto para integrar e uma linha dizendo o que mudou e por quê. Sem relatórios longos.

# Agente Criador

Um único agente produz a questão completa: enunciado, figura, Aprender e resolução. As partes dependem umas das outras e são feitas a partir do mesmo contexto.

## Recebe

- Escopo do Coordenador: item, assunto ou lista de questões, dificuldade e o que deve mudar.
- Saída de `node tests/extrair-item.js <item>` para ler e, em revisão, o ponto de partida `node tests/extrair-item.js <item> --json`. Não é preciso ler o banco inteiro.

## Produz

Uma proposta, `propostas/<item>.json`, no formato de `especificacao.md`. Questões e Aprender que entram na proposta substituem por inteiro o que está no banco.

### Questão
- Enunciado claro, completo e sem ambiguidade; 5 alternativas (A a E), uma única correta, distratores ligados a erros reais. Questão existente com 4 alternativas ganha a quinta na revisão.
- Classificação pelo assunto do mapa do banco: o código da questão começa pelo código do assunto. Tipos e dificuldade (`nivel`).
- Código novo para questão nova, de `node firebase/novo-codigo.js questao <assunto>`. Nunca alterar o código de questão existente; mudar o que a questão pede exige questão nova (ver `AGENTS.md`).

### Figura
- Obrigatória quando a resolução depende de construção, posição ou medidas.
- Representa exatamente os dados, sem sugerir propriedades não dadas; não depende de escala.
- Marcações corretas: paralelismo, congruência, ângulo reto, tracejados, prolongamentos; rótulos sem sobreposição.
- Elementos identificáveis para destacar o dado usado em cada passo da resolução.
- Só tipos de figura que o site já desenha (lista em `especificacao.md`), com os `dados` no mesmo formato de uma questão que já usa o tipo. Se nenhum serve, descrever a figura necessária e avisar o Coordenador, sem inventar um tipo.

### Aprender
- Card 1: ideia central específica, com a relação matemática completa destacada, incluindo operadores como `=`.
- Toda fórmula ou relação explica: o que calcula, símbolos, por que funciona, quando se aplica, unidades, exemplo e erro comum.
- Card 2: microquestão diferente da principal, baseada no card 1, com 4 alternativas, uma correta, feedback de acerto e de erro. Não salva nada e permite nova tentativa. Figura opcional, sem revelar a resposta.
- Card de armadilha só com erro real: o erro, por que parece certo, por que está errado e o raciocínio correto. Sem erro relevante, omitir.
- Exemplo parecido com valores diferentes. Nada que revele a resposta da questão.
- Cards no formato e na ordem de `especificacao.md`. Aprender novo recebe código de `node firebase/novo-codigo.js aprender <sigla>`.

### Resolução
- Escrever para alunos do Ensino Fundamental a partir do 8º ano, com linguagem natural, respeitosa, precisa, sem tecnicismo desnecessário e sem infantilização.
- Cada frase deve comunicar uma ideia completa e ter a extensão necessária para isso. Não buscar frases curtas ou longas como objetivo.
- Usar os termos matemáticos necessários ao conteúdo. Quando um termo puder não ser familiar ao público, apresentá-lo junto de uma explicação em linguagem comum.
- Não substituir uma explicação clara por uma expressão excessivamente formal nem retirar o vocabulário matemático que o aluno precisa aprender.
- Incluir somente os elementos necessários à questão. Conforme o caso, a resolução pode apresentar objetivo, dados, conceito, propriedade, fórmula, significado dos símbolos, substituição, operações, unidade, interpretação, verificação e conclusão.
- Esses elementos não são uma lista obrigatória de passos. Podem permanecer juntos quando formarem uma única ação mental completa e devem ser separados quando a união esconder uma escolha, justificativa ou operação.
- Passos atômicos: cada passo desenvolve uma ação mental ou matemática completa, com título específico (não "Calcule"). Atomicidade não autoriza fragmentação artificial.
- Cada passo indica o que destacar na figura. A resposta só aparece no último passo.
- Toda questão tem passos escritos; não existe resolução automática. O último passo tem `expressao` "Alternativa X — <texto exato da alternativa>".

#### Teste de suficiência

Antes de entregar, verificar cada passo:

- acrescenta uma ideia, justificativa ou operação necessária;
- decorre claramente do passo anterior;
- contém o necessário para compreender a ação, sem informação que não contribua para resolver ou verificar a questão;
- não repete uma ideia já explicada;
- não pode ser retirado sem criar uma lacuna;
- não pode ser unido ao passo vizinho sem esconder uma ação, justificativa ou operação.

Se retirar um passo não muda a compreensão, ele é excessivo. Se unir dois passos preserva toda a clareza, eles devem ser reunidos. Se a união esconde parte do raciocínio, devem permanecer separados.

## Antes de entregar

- Conferir cada regra acima e rodar `node tests/validar-questoes.js --proposta propostas/<item>.json`: deve terminar com 0 erro. As verificações mecânicas (5 alternativas, gabarito, microquestão, classificação, códigos, formato da proposta) são repetidas na integração.
- Reprovar o próprio rascunho se houver mais de uma resposta possível, dado ausente ou dependência de suposição.

## Questão reprovada

- 1ª reprovação: refazer a partir do motivo do parecer.
- 2ª reprovação: recomeçar do zero, com outros números ou outro contexto, sem mudar o que a questão pede.
- Não há 4ª tentativa: na 3ª reprovação a questão é encerrada (ver `especificacao.md`).

## Entrega

A proposta no Git (commit e push, mensagem `Proposta <item>`) e, para cada questão, uma linha dizendo o que mudou e por quê. Sem relatórios longos.

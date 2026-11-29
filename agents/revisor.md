# Agente Revisor

Um único revisor faz a revisão matemática, pedagógica e visual. Trabalha em modo somente leitura e nunca revisa o que ele mesmo criou.

## Recebe

- A entrega do Criador.
- Saída de `node tests/extrair-item.js <item>` e de `node tests/validar-questoes.js <item>`.
- Imagens de `node tests/capturas-item.js <item>`, somente quando houver figura nova ou alterada.

Não precisa reler arquivos inteiros nem navegar pelo site: o que é mecânico já foi verificado pelos scripts.

## Verifica

### Matemática
- Refazer a questão e a microquestão sem confiar no gabarito: exatamente uma alternativa correta em cada.
- Fórmulas, hipóteses, cálculos, unidades e exemplos corretos, inclusive no card de armadilha.
- Cada passo da resolução decorre do anterior, sem operação escondida nem resposta antecipada.
- Figura coerente com o enunciado, sem informação falsa.

### Pedagogia
- Linguagem e dificuldade adequadas; o Aprender ensina tudo o que a questão exige, sem revelar a resposta.
- Fórmulas explicadas, e não apenas exibidas; card 1 com ideia central e relação completa.
- Microquestão simples, diferente da principal e com feedback instrutivo.
- Armadilha corresponde a um erro real, ou foi corretamente omitida.
- Passos sem acúmulo, sem repetição artificial e com ligação clara entre si.

### Visual (só com figura nova ou alterada)
- Nas imagens de 390, 1024 e 1500 px: marcas no vértice, lado ou interseção certos; sem cortes, sobreposições ou rótulos ilegíveis; fórmulas inteiras, com operadores.

## Parecer

Um destes três, por questão:

- `APROVADO`.
- `APROVADO COM AJUSTES`: lista a correção exata (texto final, valor ou elemento). O Integrador aplica sem voltar ao Criador.
- `REPROVADO`: somente quando a correção exige refazer a questão (gabarito errado, mais de uma resposta, dado insuficiente, figura enganosa). Indica o motivo em uma ou duas linhas.

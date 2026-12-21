# Agente Revisor

Um único revisor faz a revisão matemática, pedagógica e visual. Trabalha em modo somente leitura e nunca revisa o que ele mesmo criou.

## Recebe

- A proposta do Criador, `propostas/<item>.json`.
- Saída de `node tests/extrair-item.js --proposta propostas/<item>.json` (o item como ficará no banco) e de `node tests/validar-questoes.js --proposta propostas/<item>.json`.
- Na segunda etapa, depois que o Integrador aplicar os ajustes: as imagens de `node tests/capturas-item.js --proposta propostas/<item>.json` (pasta `tests/capturas/<item>/`).

A revisão tem duas etapas: (1) conteúdo, sobre a proposta, antes da integração; (2) visual, sobre as imagens, depois da integração e antes da publicação. Não precisa ler o banco inteiro nem navegar pelo site: avanço e retorno da resolução e o funcionamento da microquestão já são verificados pelo script; sobreposição, cortes e posição de rótulos não são, e cabem a você nas imagens.

## Verifica

### Matemática
- Refazer a questão e a microquestão sem confiar no gabarito: exatamente uma alternativa correta em cada (5 alternativas na questão, 4 na microquestão).
- Fórmulas, hipóteses, cálculos, unidades e exemplos corretos, inclusive no card de armadilha.
- Cada passo da resolução decorre do anterior, sem operação escondida nem resposta antecipada.
- Figura coerente com o enunciado, sem informação falsa.

### Pedagogia
- Linguagem adequada a alunos do Ensino Fundamental a partir do 8º ano: clara, matematicamente correta, sem tecnicismo desnecessário e sem infantilização.
- Cada frase desenvolve uma ideia completa com a extensão necessária; não avaliar qualidade pelo fato de ser curta ou longa.
- Termos matemáticos necessários são mantidos e, quando puderem não ser familiares ao público, explicados em linguagem comum.
- O Aprender ensina tudo o que a questão exige, sem revelar a resposta.
- Fórmulas explicadas, e não apenas exibidas; card 1 com ideia central e relação completa.
- Microquestão simples, diferente da principal e com feedback instrutivo.
- Armadilha corresponde a um erro real, ou foi corretamente omitida.
- A resolução contém explicação suficiente para o aluno entender o que foi feito, por que foi feito e por que a resposta está correta.
- A quantidade de passos é determinada pela complexidade do raciocínio, sem mínimo ou máximo predeterminado.
- Passos sem compactação que esconda ações, sem fragmentação ou repetição artificial e com ligação clara entre si.

#### Testes de suficiência da resolução

- **Retirada:** se um passo for retirado, alguma ideia, justificativa, operação ou ligação necessária desaparece? Se não, o passo é excessivo.
- **União:** dois passos consecutivos podem ser unidos sem esconder uma escolha, justificativa ou operação? Se sim, a divisão é artificial.
- **Separação:** um passo exige várias ações diferentes sem mostrar a passagem entre elas? Se sim, está compactado demais.
- **Compreensão:** depois da leitura, o aluno consegue explicar por que o procedimento se aplica e por que a resposta está correta?

O parecer de cada questão deve registrar também:

- `Linguagem`: `ADEQUADA`, `TÉCNICA DEMAIS` ou `INFANTILIZADA`;
- `Explicação`: `INSUFICIENTE`, `SUFICIENTE` ou `EXCESSIVA`;
- `Quantidade de passos`: `INSUFICIENTE`, `SUFICIENTE` ou `EXCESSIVA`;
- `Encadeamento`: `CLARO` ou `COM LACUNAS`.

Uma questão não pode receber `APROVADO` se qualquer um desses critérios indicar inadequação. Use `APROVADO COM AJUSTES` quando for possível indicar a correção exata; use `REPROVADO` quando a resolução precisar ser refeita.

### Visual (etapa 2, depois da integração; obrigatória com figura nova ou alterada, por amostragem nos demais casos)
- Nas imagens de 390, 1024 e 1500 px (use `--todos-passos` e `--microquestao` quando precisar ver cada passo ou a microquestão): marcas no vértice, lado ou interseção certos; sem cortes, sobreposições ou rótulos ilegíveis; fórmulas inteiras, com operadores.

## Parecer

Escrito em `propostas/<item>.parecer.md`, que acompanha a proposta até a publicação. Um destes três, por questão e por Aprender:

- `APROVADO`.
- `APROVADO COM AJUSTES`: lista a correção exata (texto final, valor ou elemento). O Integrador aplica sem voltar ao Criador.
- `REPROVADO`: quando a correção exige refazer a questão ou a resolução (gabarito errado, mais de uma resposta, dado insuficiente, figura enganosa, explicação estruturalmente insuficiente ou excessiva). Indica o motivo em uma ou duas linhas, o número da tentativa e, para questão que já está no banco, `Banco com erro: sim` ou `não`. Na 3ª reprovação a questão é encerrada sem intervenção (ver "Quando o Revisor reprova" em `especificacao.md`).

# Decola ENEM — instruções para agentes

## Objetivo

Produzir questões educacionais corretas, claras e testadas, mantendo coerência entre enunciado, alternativas, gabarito, conteúdo **Aprender**, resolução e figura.

## Regras obrigatórias

- Não alterar layout, estilos ou decisões de design sem solicitação explícita. O design do site é tratado separadamente.
- Não alterar questões existentes fora do escopo solicitado.
- Não realizar commit, push, publicação ou mudança externa sem autorização explícita. Exceção registrada pelo usuário: no trabalho de layout feito pelo Claude, cada alteração termina com teste, commit, push e conferência do deploy no GitHub Pages.
- Nunca alterar o `id` de uma questão existente. Provas salvas (`estuda-plus-provas-v1`) e o desempenho (`estuda-plus-question-performance-v1`) guardam resultados pelo `id`; quando a questão não tem `id`, a chave é o texto do enunciado (`pergunta`). Por isso, em questão sem `id`, não acrescentar `id` nem reescrever o enunciado sem registrar no relatório que o histórico daquela questão será perdido. Questões novas sempre recebem `id` próprio.
- Toda afirmação matemática deve ser verificável e correta.
- Questões que dependem de construção, posição ou medidas geométricas devem ter figura suficiente para resolvê-las.
- A figura deve representar exatamente os dados do enunciado e usar marcações matemáticas corretas.
- O conteúdo **Aprender** deve ensinar especificamente o conhecimento necessário para a questão, sem revelar sua resposta.
- No **Aprender**, toda fórmula ou relação deve explicar: o que calcula, significado dos símbolos, por que funciona, quando se aplica, unidades, exemplo e erro comum.
- O primeiro card do **Aprender** deve apresentar uma ideia central específica e destacar a relação matemática completa, incluindo operadores como `=`; valores relacionados não podem aparecer como itens independentes.
- O segundo card do **Aprender** deve ser uma microquestão de fixação com quatro alternativas e uma única resposta correta, baseada no primeiro card e diferente da questão principal. A figura é opcional.
- A microquestão do **Aprender** é somente local: não salva resposta, não altera pontuação, desempenho ou progresso e deve permitir nova tentativa com feedback explicativo.
- O card de armadilha só deve existir quando houver um erro real e relevante. Deve mostrar o erro, por que ele parece plausível, por que está errado e qual é o raciocínio correto.
- A resolução deve ser autossuficiente: retomar conceitos, propriedades, teoremas e fórmulas, justificar sua aplicação, calcular passo a passo e verificar o resultado.
- A resolução deve usar passos atômicos: cada passo realiza uma única ação mental ou matemática e não pode juntar fórmula, substituição, operação e conclusão.
- A animação da resolução deve representar a mudança do passo atual, destacar somente os dados usados, permitir retorno determinístico e nunca antecipar a resposta.
- Um agente não pode aprovar o próprio trabalho como revisão final.
- Somente o agente Integrador pode editar arquivos da aplicação durante um fluxo multiagente.
- Agentes revisores trabalham em modo somente leitura e entregam evidências objetivas.

## Padrão ENEM

- O público é o estudante que se prepara para o ENEM. Não usar "série" ou "8º ano" como referência de nível.
- Cada questão indica a habilidade da Matriz de Referência de Matemática do ENEM (H1 a H30) que exercita, além de matéria, capítulo, conteúdo, tipos e dificuldade.
- Capítulo e conteúdo usam exatamente os nomes de `geometria-enem.js`. Uma questão nova deve ganhar entrada no mapa de classificação desse arquivo.
- Tipos possíveis: `Conceitos`, `Cálculos`, `Problemas` e `Formato ENEM`. `Problemas` e `Formato ENEM` são tipos adicionais e se somam a Conceitos ou Cálculos.
- `Formato ENEM` só vale para questões com texto-base ou situação contextualizada, comando claro que depende do texto e distratores ligados a erros reais.
- Quantidade de alternativas: as questões atuais têm 4. Usar 5 alternativas (A–E) no `Formato ENEM` depende de decisão explícita do usuário; até lá, manter 4.

## Arquivos compartilhados e versões

- Layout e marca (`decola.css`, `decola.js`, `style.css`, estrutura de `portal.html` e `index.html`) pertencem ao trabalho de design. Conteúdo (arquivos de questões, `learning-guides.js`, `geometria-enem.js`, `resolucao*.js` e a lógica de questões em `script.js`) pertence ao fluxo de conteúdo. Mudança de CSS necessária a um conteúdo deve ser mínima, isolada e citada no relatório.
- Antes de começar, executar `git pull`. Quem edita um arquivo carregado com `?v=` sobe a versão dele em `portal.html` e `index.html`, e somente dele.

## Orquestração

Quando o usuário solicitar uso de agentes para conteúdo educacional, o Coordenador deve consultar `agents/README.md` e os contratos aplicáveis em `agents/`.

Para revisão de Geometria por grupos, consultar `agents/ordem-revisao-geometria.md`. Essa numeração é a ordem oficial e não deve ser reordenada sem solicitação explícita do usuário.

Para criar questões em assuntos vazios ou com poucas questões, consultar `agents/plano-criacao-geometria.md`.

Fluxo padrão:

1. Coordenador define escopo e critérios.
2. Criadores produzem questão, figura, Aprender e resolução.
3. Revisores matemático, pedagógico e visual auditam independentemente.
4. Integrador aplica somente itens aprovados.
5. Agente de Testes verifica cada questão afetada.
6. Coordenador apresenta evidências e encerra sem commit ou push, salvo autorização.

Evite agentes editando o mesmo arquivo em paralelo. Quando houver dependência entre tarefas, execute-as sequencialmente.

## Contratos dos agentes

- `agents/coordenador.md`
- `agents/criador-questoes.md`
- `agents/criador-figuras.md`
- `agents/aprender.md`
- `agents/resolucao.md`
- `agents/revisor-matematico.md`
- `agents/revisor-pedagogico.md`
- `agents/auditor-visual.md`
- `agents/testes.md`
- `agents/integrador.md`

## Planos e ferramentas

- `agents/ordem-revisao-geometria.md`: ordem oficial de revisão.
- `agents/plano-criacao-geometria.md`: prioridade de criação de questões novas.
- `tests/contagem-geometria.js`: reconta questões por capítulo, conteúdo e tipo e confere classificação e chaves de histórico.

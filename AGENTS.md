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
- O público de referência é formado por alunos do Ensino Fundamental a partir do 8º ano. A linguagem deve ser clara, direta e matematicamente correta, sem excesso de tecnicismo e sem infantilização.
- Cada explicação deve ter a extensão necessária para desenvolver a ideia com clareza. Não encurtar a ponto de omitir conceitos, justificativas ou operações e não alongar com informações que não contribuam para compreender ou verificar o raciocínio.
- A resolução deve ser autossuficiente: apresentar os conceitos, propriedades, teoremas e fórmulas necessários, justificar sua aplicação, desenvolver as operações e verificar o resultado quando isso contribuir para a questão.
- A resolução deve usar a quantidade de passos necessária para explicar completamente o raciocínio. Não existe quantidade mínima ou máxima predeterminada.
- Passo atômico não significa fragmentação máxima. Cada passo deve desenvolver uma ação mental ou matemática completa. Não dividir uma única ideia apenas para criar passos menores e não reunir ações diferentes quando isso esconder parte do raciocínio.
- A resolução é suficiente quando o aluno consegue entender o que foi feito, por que foi feito e por que a resposta está correta, sem depender do gabarito ou de informações externas.
- A animação da resolução deve representar a mudança do passo atual, destacar somente os dados usados, permitir retorno determinístico e nunca antecipar a resposta.
- Um agente não pode aprovar o próprio trabalho como revisão final.
- Somente o agente Integrador pode editar arquivos da aplicação durante um fluxo multiagente.
- O Revisor trabalha em modo somente leitura e entrega evidências objetivas.

## Classificação

- Capítulo e conteúdo usam exatamente os nomes de `geometria-enem.js`. Uma questão nova deve ganhar entrada no mapa de classificação desse arquivo.
- Tipos possíveis: `Conceitos`, `Cálculos`, `Problemas` e `Formato ENEM`. `Problemas` e `Formato ENEM` são tipos adicionais e se somam a Conceitos ou Cálculos.
- Não aplicar critérios de adequação ao ENEM (Matriz de Referência, habilidades H1–H30, formato de prova, quantidade de alternativas) salvo pedido explícito do usuário. As questões mantêm 4 alternativas.

## Arquivos compartilhados e versões

- Layout e marca (`decola.css`, `decola.js`, `style.css`, estrutura de `portal.html` e `index.html`) pertencem ao trabalho de design. Conteúdo (arquivos de questões, `learning-guides.js`, `geometria-enem.js`, `resolucao*.js` e a lógica de questões em `script.js`) pertence ao fluxo de conteúdo. Mudança de CSS necessária a um conteúdo deve ser mínima, isolada e citada no relatório.
- Antes de começar, executar `git pull`. Quem edita um arquivo carregado com `?v=` sobe a versão dele em `portal.html` e `index.html`, e somente dele.

## Orquestração

Quando o usuário solicitar uso de agentes para conteúdo educacional, o Coordenador deve consultar `agents/README.md` e os contratos aplicáveis em `agents/`.

Para revisão de Geometria por grupos, consultar `agents/ordem-revisao-geometria.md` e seguir `agents/especificacao-revisao.md`. Várias IAs podem trabalhar ao mesmo tempo: antes de começar, reservar o item conforme "Como pegar um item" em `agents/README.md`. Essa numeração é a ordem oficial e não deve ser reordenada sem solicitação explícita do usuário.

Para criar questões em assuntos vazios ou com poucas questões, consultar `agents/plano-criacao-geometria.md`.

Fluxo padrão:

1. Coordenador (a sessão principal) define o escopo por item e escolhe o fluxo pela tabela de rigor de `agents/coordenador.md`.
2. Criador produz questão, figura, Aprender e resolução a partir do recorte de `tests/extrair-item.js`.
3. Revisor, outro agente, faz a revisão matemática, pedagógica e visual: `APROVADO`, `APROVADO COM AJUSTES` ou `REPROVADO`.
4. Integrador aplica os itens aprovados e roda `validar-questoes.js`, `contagem-geometria.js` e `capturas-item.js`.
5. Revisor confere as imagens geradas depois da integração (sobreposição, cortes, rótulos).
6. Coordenador apresenta o resultado e encerra sem commit ou push, salvo autorização. Um commit por item.
7. Ao terminar um lote: mostrar a tabela de `agents/ordem-revisao-geometria.md`, indicar o próximo lote e terminar com a frase "Lote X Terminado" (ver `agents/coordenador.md`).

Correção simples apontada pelo usuário vai direto ao Integrador, seguida de `validar-questoes.js`.

Evite agentes editando o mesmo arquivo em paralelo. Quando houver dependência entre tarefas, execute-as sequencialmente.

## Contratos dos agentes

- `agents/coordenador.md`
- `agents/criador.md`
- `agents/revisor.md`
- `agents/integrador.md`

## Planos e ferramentas

- `agents/ordem-revisao-geometria.md`: ordem oficial de revisão.
- `agents/plano-criacao-geometria.md`: prioridade de criação de questões novas.
- `tests/extrair-item.js <item>`: imprime só o material do item (questão, Aprender e resolução) para entregar a um agente.
- `tests/validar-questoes.js <item>`: verifica as regras mecânicas; termina com erro se alguma falhar.
- `tests/capturas-item.js <item>`: capturas em 390, 1024 e 1500 px em `tests/capturas/` e verificação automática do avanço e retorno da resolução e da microquestão (`--todos-passos` e `--microquestao` geram imagens extras).
- `agents/especificacao-revisao.md`: passo a passo e formatos de um item, para qualquer IA.
- `tests/contagem-geometria.js`: reconta questões por capítulo, conteúdo e tipo e confere classificação e chaves de histórico.

# Decola ENEM — instruções para agentes

## Objetivo

Produzir questões educacionais corretas, claras e testadas, mantendo coerência entre enunciado, alternativas, gabarito, conteúdo **Aprender**, resolução e figura.

## Onde está o conteúdo

- Questões, Aprender e o mapa de matérias ficam **só no banco** (Firestore, projeto `decola-enem`). O site lê o banco; não existem arquivos de questões no repositório.
- O trabalho em andamento é uma **proposta**: um arquivo JSON em `propostas/`, no formato do banco. O formato está em `agents/especificacao.md`.
- Só o computador com o Firebase conectado publica no banco, com `node firebase/publicar.js`. As outras IAs entregam a proposta pronta no Git.
- Cada publicação regrava a cópia do banco em `historico/` e vira um commit: é o histórico de versões. `historico/` é só registro: ninguém edita esses arquivos e nenhuma ferramenta os lê como fonte.

## Regras obrigatórias

- Não alterar layout, estilos ou decisões de design sem solicitação explícita. O design do site é tratado separadamente.
- Não alterar questões existentes fora do escopo solicitado.
- Não realizar commit, push, publicação ou mudança externa sem autorização explícita. Exceção registrada pelo usuário: no trabalho de layout feito pelo Claude, cada alteração termina com teste, commit, push e conferência do deploy no GitHub Pages.
- Nunca alterar o código de uma questão, de um Aprender ou de um item do mapa. Provas salvas e o desempenho guardam resultados pelo código (as questões antigas também por `chavesAntigas`, que as ferramentas mantêm). Mudar uma questão de assunto exige desativá-la e criar outra, com código novo; o histórico dela não acompanha, e isso deve constar no relatório.
- Toda afirmação matemática deve ser verificável e correta.
- Questões que dependem de construção, posição ou medidas geométricas devem ter figura suficiente para resolvê-las.
- A figura deve representar exatamente os dados do enunciado e usar marcações matemáticas corretas.
- O conteúdo **Aprender** deve ensinar especificamente o conhecimento necessário para a questão, sem revelar sua resposta.
- No **Aprender**, toda fórmula ou relação deve explicar: o que calcula, significado dos símbolos, por que funciona, quando se aplica, unidades, exemplo e erro comum.
- O primeiro card do **Aprender** deve apresentar uma ideia central específica e destacar a relação matemática completa, incluindo operadores como `=`; valores relacionados não podem aparecer como itens independentes.
- O segundo card do **Aprender** deve ser uma microquestão de fixação com quatro alternativas e uma única resposta correta, baseada no primeiro card e diferente da questão principal. A figura é opcional.
- A microquestão do **Aprender** é somente local: não salva resposta, não altera pontuação, desempenho ou progresso e deve permitir nova tentativa com feedback explicativo.
- O card de armadilha só deve existir quando houver um erro real e relevante. Deve mostrar o erro, por que ele parece plausível, por que está errado e qual é o raciocínio correto.
- O público de referência é formado por alunos do Ensino Fundamental a partir do 8º ano. A linguagem deve ser clara, direta e correta, sem excesso de tecnicismo e sem infantilização.
- Cada explicação deve ter a extensão necessária para desenvolver a ideia com clareza. Não encurtar a ponto de omitir conceitos, justificativas ou operações e não alongar com informações que não contribuam para compreender ou verificar o raciocínio.
- Toda questão tem resolução escrita em passos. Questão sem passos fica sem o botão Resolução no site.
- A resolução deve ser autossuficiente: apresentar os conceitos, propriedades, teoremas e fórmulas necessários, justificar sua aplicação, desenvolver as operações e verificar o resultado quando isso contribuir para a questão.
- A resolução deve usar a quantidade de passos necessária para explicar completamente o raciocínio. Não existe quantidade mínima ou máxima predeterminada.
- Passo atômico não significa fragmentação máxima. Cada passo deve desenvolver uma ação mental ou matemática completa. Não dividir uma única ideia apenas para criar passos menores e não reunir ações diferentes quando isso esconder parte do raciocínio.
- A resolução é suficiente quando o aluno consegue entender o que foi feito, por que foi feito e por que a resposta está correta, sem depender do gabarito ou de informações externas.
- A animação da resolução deve representar a mudança do passo atual, destacar somente os dados usados, permitir retorno determinístico e nunca antecipar a resposta.
- Um agente não pode aprovar o próprio trabalho como revisão final.
- Somente o Integrador edita a proposta depois da revisão e somente ele mexe em arquivos da aplicação durante um fluxo multiagente.
- O Revisor trabalha em modo somente leitura e entrega evidências objetivas.

## Classificação

- Matéria, capítulo, conteúdo e assunto vêm do mapa da coleção `materias` (veja com `node tests/contagem.js <sigla>` ou na página Estrutura). Capítulos e conteúdos são os textos oficiais do Inep; os assuntos são o detalhamento do Decola ENEM.
- A questão pertence a um assunto pelo código: os 6 primeiros caracteres do código da questão são o código do assunto (`mat044` → `mat04484068`).
- Assunto novo só entra quando for receber questões; vai na proposta, em `itens`, com código gerado por `node firebase/novo-codigo.js assunto <sigla>`. Capítulo e conteúdo novos só com pedido do usuário. Renomear item existente é feito direto no banco.
- Tipos possíveis: `Conceitos`, `Cálculos`, `Problemas` e `Formato ENEM`. `Problemas` e `Formato ENEM` são tipos adicionais e se somam a Conceitos ou Cálculos.
- Não aplicar critérios de adequação ao ENEM (Matriz de Referência, habilidades H1–H30, formato de prova, quantidade de alternativas) salvo pedido explícito do usuário. 
- As questões têm **5 alternativas** (A a E), com uma única correta (decisão do usuário em 21/12/2026). As que ainda têm 4 recebem a quinta quando forem revisadas. A microquestão do Aprender continua com 4.

## Arquivos do repositório

- Layout e marca (`decola.css`, `decola.js`, `style.css`, `estrutura.*`, estrutura das páginas) pertencem ao trabalho de design. A leitura do banco (`banco.js`), a tela de questões (`script.js`) e a resolução (`resolucao.js`) pertencem ao fluxo de conteúdo. Mudança de código necessária a um conteúdo (por exemplo, um tipo de figura novo em `script.js`) deve ser mínima, isolada e citada no relatório.
- Antes de começar, executar `git pull`. Quem edita um arquivo carregado com `?v=` sobe a versão dele nas páginas que o carregam, e somente dele.
- `propostas/`: trabalho em andamento; `propostas/publicadas/`: o que já foi para o banco. `historico/`: cópia do banco, gravada só por `firebase/publicar.js` e `firebase/historico.js`.

## Orquestração

Quando o usuário solicitar uso de agentes para conteúdo educacional, o Coordenador deve consultar `agents/README.md` e os contratos aplicáveis em `agents/`.

- Revisão: `agents/ordem-revisao.md` (ordem oficial, por matéria) e `agents/especificacao.md`. Várias IAs podem trabalhar ao mesmo tempo: antes de começar, reservar o item conforme "Como pegar um item" em `agents/README.md`. A numeração não deve ser reordenada sem solicitação explícita do usuário.
- Criação: `agents/plano-criacao.md`.

Fluxo padrão:

1. Coordenador (a sessão principal) define o escopo e escolhe o fluxo pela tabela de rigor de `agents/coordenador.md`.
2. Criador produz a proposta (questão, figura, Aprender e resolução), partindo de `node tests/extrair-item.js <item> --json` quando o item já existe.
3. Revisor, outro agente, faz a revisão matemática e pedagógica: `APROVADO`, `APROVADO COM AJUSTES` ou `REPROVADO`. Reprovada, a questão volta ao Criador; na 3ª reprovação é encerrada automaticamente (ver "Quando o Revisor reprova" em `agents/especificacao.md`).
4. Integrador aplica os ajustes na proposta e roda `validar-questoes.js`, `contagem.js` e `capturas-item.js` com `--proposta`.
5. Revisor confere as imagens geradas (sobreposição, cortes, rótulos).
6. Coordenador apresenta o resultado. Com autorização do usuário: commit da proposta e push; no computador com o Firebase, `firebase/publicar.js` grava no banco, regrava `historico/` e faz o commit da publicação.
7. Ao terminar um lote: mostrar a tabela de `agents/ordem-revisao.md`, indicar o próximo lote e terminar com a frase "Lote X Terminado" (ver `agents/coordenador.md`).

Correção simples apontada pelo usuário vai direto ao Integrador: proposta com a questão corrigida, `validar-questoes.js --proposta` e publicação.

Evite agentes editando a mesma proposta em paralelo. Quando houver dependência entre tarefas, execute-as sequencialmente.

## Contratos dos agentes

- `agents/coordenador.md`
- `agents/criador.md`
- `agents/revisor.md`
- `agents/integrador.md`

## Planos e ferramentas

- `agents/especificacao.md`: passo a passo de um item, formato da proposta e o que o site sabe mostrar.
- `agents/ordem-revisao.md`: ordem oficial de revisão. `agents/plano-criacao.md`: prioridade de criação.
- `node tests/extrair-item.js <item>`: o material do item para entregar a um agente; `--json` dá o item no formato de proposta; `--lista` lista os itens.
- `node tests/validar-questoes.js <item>`: regras mecânicas; termina com erro se alguma falhar. Com `--proposta <arquivo>` confere também o formato da proposta.
- `node tests/capturas-item.js <item>`: capturas em 390, 1024 e 1500 px em `tests/capturas/` e verificação automática do avanço e retorno da resolução e da microquestão (`--todos-passos` e `--microquestao` geram imagens extras).
- `node tests/contagem.js [sigla]`: reconta por matéria, capítulo, conteúdo, assunto e tipo, mostra os assuntos abaixo da meta e confere códigos.
- `node firebase/novo-codigo.js`: códigos novos para questão, Aprender, texto-base e itens do mapa.
- `node firebase/publicar.js <proposta> [--simular]`: publica no banco (só no computador com o Firebase).
- `node firebase/historico.js --conferir`: confere se a cópia em `historico/` está igual ao banco.

Todas as ferramentas de `tests/` leem o banco (cópia de 10 minutos em `tmp-revisao/banco.json`) e aceitam `--proposta <arquivo>` para trabalhar com o banco como ficará depois de publicar a proposta.

# Equipe de agentes educacionais

Cada agente recebe uma tarefa delimitada e entrega um relatório ao Coordenador. Criadores não editam a aplicação; produzem propostas. Revisores não corrigem diretamente; apontam aprovação ou reprovação com justificativa. O Integrador é o único agente autorizado a aplicar mudanças.

A ordem oficial dos grupos de Geometria está em `ordem-revisao-geometria.md` e deve ser usada sempre que o usuário se referir a um item pelo número. A prioridade de criação de questões novas está em `plano-criacao-geometria.md`.

## Pacote mínimo de uma questão

- Identificador estável
- Classificação: matéria, capítulo e conteúdo (nomes de `geometria-enem.js`), tipos, habilidade da Matriz do ENEM (H1–H30) e dificuldade
- Enunciado
- Alternativas e gabarito
- Figura ou justificativa de que ela não é necessária
- Conteúdo Aprender
- Microquestão de fixação do Aprender, com quatro alternativas, feedback e sem persistência
- Armadilha relevante ou justificativa de que esse card deve ser omitido
- Resolução completa
- Evidências das revisões

## Estados

- `RASCUNHO`: ainda não revisado
- `REPROVADO`: possui falha objetiva
- `APROVADO_CONTEUDO`: aprovado pelos revisores
- `INTEGRADO`: aplicado pelo Integrador
- `TESTADO`: validado individualmente no site

Uma questão só está concluída no estado `TESTADO`.

## Ativação sugerida

> Use os agentes do projeto para criar ou revisar estas questões. Mantenha os revisores em modo somente leitura, deixe apenas o Integrador editar e apresente as evidências antes de qualquer commit ou push.

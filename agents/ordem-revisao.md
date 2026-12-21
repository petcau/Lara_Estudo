# Ordem de revisão

Ordem oficial de trabalho. Ela deve ser preservada em relatórios, pedidos como "faça o próximo" e referências por item.

Os itens seguem o mapa de cada matéria no banco: capítulo → conteúdo → assunto e, dentro do assunto, Conceitos, Cálculos e Problemas. O item é `<sigla>-<número>` (`mat-8` é o item 8 de Matemática) e é o mesmo de `node tests/extrair-item.js --lista`.

## Matemática

| Item | Tipo — Assunto | Qt. | IA fazendo | Finalizado | Commit | Lote |
|---|---|---:|---|:---:|---|:---:|
| mat-1 | Cálculos — Porcentagem | 2 | — | Sim | antes do banco | — |
| mat-2 | Problemas — Porcentagem | 2 | — | Sim | antes do banco | — |
| mat-3 | Conceitos — Triângulos: classificação e ângulos | 16 | — | Sim | antes do banco | — |
| mat-4 | Cálculos — Triângulos: classificação e ângulos | 28 | — | Sim | antes do banco | — |
| mat-5 | Conceitos — Triângulos: mediana, bissetriz, altura e mediatriz | 21 | — | Sim | antes do banco | — |
| mat-6 | Cálculos — Triângulos: mediana, bissetriz, altura e mediatriz | 31 | — | Sim | antes do banco | — |
| mat-7 | Conceitos — Quadriláteros | 22 | — | Sim | antes do banco | — |
| mat-8 | Cálculos — Quadriláteros | 14 | Antigravity | Não | — | 4 |
| mat-9 | Conceitos — Polígonos: ângulos e diagonais | 14 | Antigravity | Não | — | 4 |
| mat-10 | Cálculos — Polígonos: ângulos e diagonais | 35 | — | Sim | antes do banco | — |
| mat-11 | Conceitos — Polígonos inscritos e circunscritos | 1 | — | Sim | antes do banco | — |
| mat-12 | Cálculos — Polígonos inscritos e circunscritos | 1 | — | Sim | antes do banco | — |
| mat-13 | Conceitos — Unidades e conversões | 2 | — | Sim | antes do banco | — |
| mat-14 | Problemas — Unidades e conversões | 2 | — | Sim | antes do banco | — |
| mat-15 | Conceitos — Litro, massa, tempo e velocidade | 2 | — | Sim | antes do banco | — |
| mat-16 | Cálculos — Litro, massa, tempo e velocidade | 4 | — | Sim | antes do banco | — |
| mat-17 | Problemas — Litro, massa, tempo e velocidade | 3 | — | Sim | antes do banco | — |
| mat-18 | Conceitos — Áreas de figuras planas | 3 | — | Sim | antes do banco | — |
| mat-19 | Cálculos — Áreas de figuras planas | 36 | — | Sim | antes do banco | — |
| mat-20 | Problemas — Áreas de figuras planas | 2 | — | Sim | antes do banco | — |
| mat-21 | Cálculos — Figuras compostas | 4 | — | Sim | antes do banco | — |
| mat-22 | Problemas — Figuras compostas | 4 | — | Sim | antes do banco | — |
| mat-23 | Conceitos — Prismas e cubo | 1 | — | Sim | antes do banco | — |
| mat-24 | Cálculos — Prismas e cubo | 15 | — | Sim | antes do banco | — |
| mat-25 | Problemas — Prismas e cubo | 8 | — | Sim | antes do banco | — |
| mat-26 | Conceitos — Construção com régua e compasso | 5 | — | Sim | antes do banco | — |
| mat-27 | Cálculos — Construção com régua e compasso | 1 | — | Sim | antes do banco | — |
| mat-28 | Conceitos — Congruência | 10 | — | Sim | antes do banco | — |
| mat-29 | Cálculos — Congruência | 3 | — | Sim | antes do banco | — |
| mat-30 | Cálculos — Razão entre áreas e volumes | 1 | — | Sim | antes do banco | — |
| mat-31 | Conceitos — Comprimento e área do círculo | 1 | — | Sim | antes do banco | — |
| mat-32 | Cálculos — Comprimento e área do círculo | 7 | — | Sim | antes do banco | — |

## Regras de uso

- Lote é o conjunto de itens pedidos de uma vez; ao terminar um lote, seguir "Ao terminar um lote" em `agents/coordenador.md`. Os lotes 1 a 9 foram feitos na numeração antiga, antes do banco; o próximo lote é o 10.
- Para pegar, reservar, finalizar ou devolver um item, siga "Como pegar um item" e "Trabalho em paralelo" em `agents/README.md` e o passo a passo de `agents/especificacao.md`.
- "Commit" é o commit da publicação no banco (`Publica no banco: …`). "antes do banco" marca os itens revisados antes de 21/12/2026, quando as questões ainda ficavam em arquivos.
- `mat-8` e `mat-9` correspondem aos itens 11 e 12 da numeração antiga, reservados pelo Antigravity e não concluídos.
- Assuntos sem questões não entram na ordem. Quando um assunto ganha questões, os itens dele entram na posição do mapa e a tabela é renumerada; os itens já finalizados mantêm a situação.
- A quantidade deve ser recontada com `node tests/contagem.js` depois de cada publicação. Se houver divergência, atualizar a quantidade sem alterar a ordem, salvo decisão explícita do usuário.
- Matérias novas ganham uma seção própria, na ordem do mapa, quando receberem questões.

# Ordem de revisão das questões de Geometria

Esta é a ordem oficial de trabalho baseada na classificação atual de Geometria para o ENEM. Ela deve ser preservada em relatórios, pedidos como “faça o próximo” e referências por número.

Os itens seguem a ordem dos capítulos e dos assuntos em `geometria-enem.js`. Dentro de cada assunto, a ordem dos tipos é: Conceitos, Cálculos e Problemas.

| Nº | Tipo — Assunto | Qt. | IA fazendo | Finalizado | Commit | Lote |
|---:|---|---:|---|:---:|---|:---:|
| 1 | Conceitos — Construções geométricas de ângulos: perpendicular, bissetriz e 60° com régua e compasso | 4 | Codex | Sim | 1b9c4db | 1 |
| 2 | Cálculos — Construções geométricas de ângulos: perpendicular, bissetriz e 60° com régua e compasso | 1 | Claude Code | Sim | 5ff91d5 | 3 |
| 3 | Conceitos — Classificação, condição de existência, soma dos ângulos internos, ângulo externo | 19 | Claude Code | Sim | fc93174 | 2 |
| 4 | Cálculos — Classificação, condição de existência, soma dos ângulos internos, ângulo externo | 29 | Claude Code | Sim | d00abf8 | 3 |
| 5 | Conceitos — Congruência de triângulos (LLL, LAL, ALA, LAAo) | 10 | Claude Code | Sim | b964db3 | 3 |
| 6 | Cálculos — Congruência de triângulos (LLL, LAL, ALA, LAAo) | 4 | Claude Code | Sim | e092167 | 3 |
| 7 | Conceitos — Mediana, bissetriz, altura, mediatriz; baricentro, incentro, circuncentro e ortocentro | 19 | Claude Code | Sim | 9ad3455 | 3 |
| 8 | Cálculos — Mediana, bissetriz, altura, mediatriz; baricentro, incentro, circuncentro e ortocentro | 29 | Claude Code | Sim | 7a85da1 | 3 |
| 9 | Cálculos — Razão entre áreas (k²) e entre volumes (k³) | 1 | Claude Code | Sim | 74781fb | 3 |
| 10 | Conceitos — Paralelogramo, retângulo, losango, quadrado, trapézio | 22 | Claude Code | Sim | 2a17d41 | 3 |
| 11 | Cálculos — Paralelogramo, retângulo, losango, quadrado, trapézio | 14 | Antigravity | Não | — | 4 |
| 12 | Conceitos — Polígonos regulares: ângulos internos e externos, diagonais | 14 | Antigravity | Não | — | 4 |
| 13 | Cálculos — Polígonos regulares: ângulos internos e externos, diagonais | 35 | Antigravity | Sim | e353b88 | 5 |
| 14 | Conceitos — Polígonos inscritos e circunscritos; ladrilhamento (pisos) | 1 | Copilot | Sim | 1899cd2 | 6 |
| 15 | Cálculos — Polígonos inscritos e circunscritos; ladrilhamento (pisos) | 1 | Copilot | Sim | 1809c31 | 6 |
| 16 | Conceitos — Comprimento da circunferência; área do círculo, do setor e da coroa | 1 | Copilot | Sim | 96409bc | 6 |
| 17 | Cálculos — Comprimento da circunferência; área do círculo, do setor e da coroa | 7 | Copilot | Sim | abe37ca | 6 |
| 18 | Conceitos — Áreas de triângulos, quadriláteros e círculo | 3 | Copilot | Sim | a2ce5b1 | 6 |
| 19 | Cálculos — Áreas de triângulos, quadriláteros e círculo | 34 | Antigravity | Sim | 1239e8d | 7 |
| 20 | Cálculos — Figuras compostas e regiões sombreadas | 2 | Claude Code | Sim | 5ce4214 | 8 |
| 21 | Problemas — Figuras compostas e regiões sombreadas | 2 | Claude Code | Sim | 5ce4214 | 8 |
| 22 | Cálculos — Problemas do cotidiano: pisos, terrenos, pintura, custo por m² | 4 | Claude Code | Sim | 9f68bbd | 8 |
| 23 | Problemas — Problemas do cotidiano: pisos, terrenos, pintura, custo por m² | 4 | Claude Code | Sim | 9f68bbd | 8 |
| 24 | Conceitos — Unidades de comprimento, área, volume e capacidade; conversões | 3 | Claude Code | Sim | 124de2d | 8 |
| 25 | Cálculos — Unidades de comprimento, área, volume e capacidade; conversões | 2 | Claude Code | Sim | 4a85c37 | 8 |
| 26 | Problemas — Unidades de comprimento, área, volume e capacidade; conversões | 3 | Claude Code | Sim | 124de2d, 4a85c37 | 8 |
| 27 | Conceitos — Litro e dm³; massa, tempo e velocidade | 1 | Claude Code | Sim | 81af032 | 8 |
| 28 | Cálculos — Litro e dm³; massa, tempo e velocidade | 5 | Claude Code | Sim | f554465 | 8 |
| 29 | Problemas — Litro e dm³; massa, tempo e velocidade | 5 | Antigravity | Sim | f554465 | 9 |
| 30 | Conceitos — Prismas e cubo: área total e volume | 1 | Antigravity | Sim | 3158bb6 | 9 |
| 31 | Cálculos — Prismas e cubo: área total e volume | 14 | Antigravity | Sim | 6862de3 | 9 |
| 32 | Problemas — Prismas e cubo: área total e volume | 7 | Antigravity | Sim | 6862de3 | 9 |

## Totais e sobreposição

- Questões únicas de Geometria: **280**.
- Conceitos: **98**.
- Cálculos: **182**.
- Questões que também recebem o tipo Problemas: **21**.
- Problemas é um tipo adicional e se sobrepõe a Conceitos ou Cálculos; por isso, não deve ser somado aos 280 como se fossem questões novas.

## Regra de uso

- Lote é o conjunto de itens pedidos de uma vez; ao terminar um lote, seguir "Ao terminar um lote" em `agents/coordenador.md`.

- Para pegar, reservar, finalizar ou devolver um item, siga "Como pegar um item" e "Trabalho em paralelo" em `agents/README.md`, e o passo a passo de `agents/especificacao-revisao.md`.

- “Item 1” significa `Conceitos — Construções geométricas de ângulos: perpendicular, bissetriz e 60° com régua e compasso`.
- “Próximo item” segue a numeração desta tabela.
- Assuntos sem questões não entram na ordem de execução.
- A quantidade deve ser recontada após mudanças nas questões. Se houver divergência, atualizar a quantidade sem alterar a ordem, salvo decisão explícita do usuário.

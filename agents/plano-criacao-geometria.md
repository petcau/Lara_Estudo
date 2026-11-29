# Plano de criação das questões de Geometria

Este plano define a ordem de **criação** de questões novas. A ordem de **revisão** das questões existentes continua em `ordem-revisao-geometria.md`.

Os nomes de capítulo e conteúdo seguem `geometria-enem.js`.

## Meta sugerida por assunto

Cada assunto deve ter, no mínimo, 6 questões:
- 2 de Conceitos;
- 2 de Cálculos;
- 2 de Problemas.

A meta pode ser alterada pelo usuário.

## Situação em 29/11/2026

- Total de questões de Geometria: 280.
- Assuntos sem questões: 22.

## Prioridade 1: assuntos vazios

| Nº | Capítulo | Conteúdo |
|---:|---|---|
| 1 | Capítulo 4 — Triângulo retângulo e trigonometria | Teorema de Pitágoras e suas aplicações (rampas, escadas, diagonais) |
| 2 | Capítulo 3 — Semelhança e Teorema de Tales | Semelhança de triângulos e razão de semelhança |
| 3 | Capítulo 3 — Semelhança e Teorema de Tales | Escalas: mapas, plantas e maquetes |
| 4 | Capítulo 9 — Geometria espacial | Pirâmides; cilindro; cone; esfera |
| 5 | Capítulo 9 — Geometria espacial | Vistas e projeções ortogonais |
| 6 | Capítulo 9 — Geometria espacial | Poliedros: elementos, relação de Euler, planificações |
| 7 | Capítulo 10 — Localização e geometria analítica | Plano cartesiano, coordenadas, mapas e malhas; localização e deslocamento |

## Prioridade 2: assuntos vazios

| Nº | Capítulo | Conteúdo |
|---:|---|---|
| 8 | Capítulo 3 — Semelhança e Teorema de Tales | Teorema de Tales (feixe de paralelas) |
| 9 | Capítulo 4 — Triângulo retângulo e trigonometria | Seno, cosseno e tangente; ângulos notáveis (30°, 45°, 60°) |
| 10 | Capítulo 1 — Fundamentos da geometria plana | Ângulos: classificação, complementares e suplementares, opostos pelo vértice |
| 11 | Capítulo 1 — Fundamentos da geometria plana | Retas paralelas cortadas por uma transversal (alternos, correspondentes, colaterais) |
| 12 | Capítulo 6 — Circunferência e círculo | Elementos: raio, diâmetro, corda, arco, tangente |
| 13 | Capítulo 6 — Circunferência e círculo | Ângulo central e ângulo inscrito |
| 14 | Capítulo 9 — Geometria espacial | Troncos e sólidos compostos; semelhança de sólidos |
| 15 | Capítulo 8 — Grandezas e medidas | Precisão de medidas e arredondamento |
| 16 | Capítulo 1 — Fundamentos da geometria plana | Simetria: reflexão, rotação e translação |

## Prioridade 3: assuntos vazios

| Nº | Capítulo | Conteúdo |
|---:|---|---|
| 17 | Capítulo 4 — Triângulo retângulo e trigonometria | Relações métricas no triângulo retângulo |
| 18 | Capítulo 10 — Localização e geometria analítica | Distância entre pontos; ponto médio |
| 19 | Capítulo 4 — Triângulo retângulo e trigonometria | Leis dos senos e dos cossenos |
| 20 | Capítulo 10 — Localização e geometria analítica | Equação da reta, coeficiente angular, retas paralelas e perpendiculares |
| 21 | Capítulo 10 — Localização e geometria analítica | Equação da circunferência |
| 22 | Capítulo 1 — Fundamentos da geometria plana | Ponto, reta, plano; posições relativas entre retas (paralelas, perpendiculares, concorrentes) |

## Reforço: assuntos abaixo da meta

| Conteúdo | Questões atuais | O que falta |
|---|---:|---|
| Razão entre áreas (k²) e entre volumes (k³) | 1 | Conceitos e Problemas |
| Polígonos inscritos e circunscritos; ladrilhamento (pisos) | 2 | Problemas de pisos |
| Figuras compostas e regiões sombreadas | 2 | Conceitos e Cálculos |
| Problemas do cotidiano: pisos, terrenos, pintura, custo por m² | 4 | Problemas |
| Construções geométricas de ângulos: perpendicular, bissetriz e 60° com régua e compasso | 5 | Problemas |
| Unidades de comprimento, área, volume e capacidade; conversões | 5 | Problemas |
| Litro e dm³; massa, tempo e velocidade | 6 | Problemas |
| Comprimento da circunferência; área do círculo, do setor e da coroa | 8 | Problemas |

## Regras de uso

- A ordem das prioridades pode ser alterada pelo usuário. Critérios de adequação ao ENEM só se aplicam quando pedidos explicitamente.
- "Criar o próximo" segue a numeração das prioridades 1, 2 e 3. Depois vem o reforço.
- Toda questão criada passa pelo fluxo completo de `AGENTS.md` e ganha entrada no mapa de classificação de `geometria-enem.js`.
- Quando um assunto passa a ter questões, ele entra em `ordem-revisao-geometria.md` na posição do seu capítulo e conteúdo, e a tabela é renumerada.
- Recontar as quantidades com `node tests/contagem-geometria.js` antes de atualizar este plano.

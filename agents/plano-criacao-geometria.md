# Plano de criação das questões de Geometria

Este plano define a ordem de **criação** de questões novas. A ordem de **revisão** das questões existentes continua em `ordem-revisao-geometria.md`.

Os nomes de capítulo e conteúdo seguem `geometria-enem.js`. As habilidades são da Matriz de Referência de Matemática do ENEM:
- H6: localização e movimentação no espaço; representação do espaço tridimensional no plano;
- H7: características de figuras planas e espaciais;
- H8: situação-problema com conhecimentos geométricos de espaço e forma;
- H9: seleção de argumentos geométricos para problemas do cotidiano;
- H10: relações entre grandezas e unidades de medida;
- H11: escalas;
- H12: situação-problema com medidas de grandezas;
- H13: avaliação de medições;
- H14: avaliação de propostas de intervenção com grandezas e medidas.

## Meta sugerida por assunto

Cada assunto deve ter, no mínimo, 6 questões:
- 2 de Conceitos;
- 2 de Cálculos;
- 2 de Problemas ou Formato ENEM.

A meta pode ser alterada pelo usuário.

## Situação em 29/11/2026

- Total de questões de Geometria: 280.
- Assuntos sem questões: 22.
- Questões do tipo `Formato ENEM`: 0.

## Prioridade 1: assuntos vazios mais cobrados no ENEM

| Nº | Capítulo | Conteúdo | Habilidades |
|---:|---|---|---|
| 1 | Capítulo 4 — Triângulo retângulo e trigonometria | Teorema de Pitágoras e suas aplicações (rampas, escadas, diagonais) | H8, H9 |
| 2 | Capítulo 3 — Semelhança e Teorema de Tales | Semelhança de triângulos e razão de semelhança | H8 |
| 3 | Capítulo 3 — Semelhança e Teorema de Tales | Escalas: mapas, plantas e maquetes | H11 |
| 4 | Capítulo 9 — Geometria espacial | Pirâmides; cilindro; cone; esfera | H8, H12 |
| 5 | Capítulo 9 — Geometria espacial | Vistas e projeções ortogonais | H6 |
| 6 | Capítulo 9 — Geometria espacial | Poliedros: elementos, relação de Euler, planificações | H7 |
| 7 | Capítulo 10 — Localização e geometria analítica | Plano cartesiano, coordenadas, mapas e malhas; localização e deslocamento | H6 |

## Prioridade 2: assuntos vazios de base ou frequência média

| Nº | Capítulo | Conteúdo | Habilidades |
|---:|---|---|---|
| 8 | Capítulo 3 — Semelhança e Teorema de Tales | Teorema de Tales (feixe de paralelas) | H8 |
| 9 | Capítulo 4 — Triângulo retângulo e trigonometria | Seno, cosseno e tangente; ângulos notáveis (30°, 45°, 60°) | H8 |
| 10 | Capítulo 1 — Fundamentos da geometria plana | Ângulos: classificação, complementares e suplementares, opostos pelo vértice | H7 |
| 11 | Capítulo 1 — Fundamentos da geometria plana | Retas paralelas cortadas por uma transversal (alternos, correspondentes, colaterais) | H7, H8 |
| 12 | Capítulo 6 — Circunferência e círculo | Elementos: raio, diâmetro, corda, arco, tangente | H7 |
| 13 | Capítulo 6 — Circunferência e círculo | Ângulo central e ângulo inscrito | H7, H8 |
| 14 | Capítulo 9 — Geometria espacial | Troncos e sólidos compostos; semelhança de sólidos | H8, H12 |
| 15 | Capítulo 8 — Grandezas e medidas | Precisão de medidas e arredondamento | H13 |
| 16 | Capítulo 1 — Fundamentos da geometria plana | Simetria: reflexão, rotação e translação | H6, H7 |

## Prioridade 3: assuntos vazios menos frequentes

| Nº | Capítulo | Conteúdo | Habilidades |
|---:|---|---|---|
| 17 | Capítulo 4 — Triângulo retângulo e trigonometria | Relações métricas no triângulo retângulo | H8 |
| 18 | Capítulo 10 — Localização e geometria analítica | Distância entre pontos; ponto médio | H6, H8 |
| 19 | Capítulo 4 — Triângulo retângulo e trigonometria | Leis dos senos e dos cossenos | H8 |
| 20 | Capítulo 10 — Localização e geometria analítica | Equação da reta, coeficiente angular, retas paralelas e perpendiculares | H8 |
| 21 | Capítulo 10 — Localização e geometria analítica | Equação da circunferência | H8 |
| 22 | Capítulo 1 — Fundamentos da geometria plana | Ponto, reta, plano; posições relativas entre retas (paralelas, perpendiculares, concorrentes) | H7 |

## Reforço: assuntos abaixo da meta

| Conteúdo | Questões atuais | O que falta |
|---|---:|---|
| Razão entre áreas (k²) e entre volumes (k³) | 1 | Conceitos e Problemas |
| Polígonos inscritos e circunscritos; ladrilhamento (pisos) | 2 | Problemas de pisos |
| Figuras compostas e regiões sombreadas | 2 | Conceitos e Cálculos |
| Problemas do cotidiano: pisos, terrenos, pintura, custo por m² | 4 | Formato ENEM |
| Construções geométricas de ângulos: perpendicular, bissetriz e 60° com régua e compasso | 5 | Problemas |
| Unidades de comprimento, área, volume e capacidade; conversões | 5 | Formato ENEM |
| Litro e dm³; massa, tempo e velocidade | 6 | Formato ENEM |
| Comprimento da circunferência; área do círculo, do setor e da coroa | 8 | Problemas e Formato ENEM |

## Regras de uso

- "Criar o próximo" segue a numeração das prioridades 1, 2 e 3. Depois vem o reforço.
- Toda questão criada passa pelo fluxo completo de `AGENTS.md` e ganha entrada no mapa de classificação de `geometria-enem.js`.
- Quando um assunto passa a ter questões, ele entra em `ordem-revisao-geometria.md` na posição do seu capítulo e conteúdo, e a tabela é renumerada.
- Recontar as quantidades com `node tests/contagem-geometria.js` antes de atualizar este plano.

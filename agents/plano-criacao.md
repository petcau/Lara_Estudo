# Plano de criação de questões

Este plano define a ordem de **criação** de questões novas. A ordem de **revisão** das questões existentes fica em `ordem-revisao.md`.

Assuntos, conteúdos e capítulos são os do mapa de cada matéria no banco (`node tests/contagem.js <sigla>` mostra o mapa com as quantidades). O item de criação é o assunto, pelo código: "criar `mat052`".

## Meta por assunto

Cada assunto deve ter, no mínimo, 6 questões:
- 2 de Conceitos;
- 2 de Cálculos;
- 2 de Problemas.

A meta pode ser alterada pelo usuário. `node tests/contagem.js` lista os assuntos que já têm questões e estão abaixo dela.

## Situação em 21/12/2026

- Só Matemática tem questões: 280, em 15 dos 89 assuntos.
- As outras 15 matérias têm o mapa no banco e nenhuma questão.

## Matemática

### Prioridade 1

| Assunto | Código | Capítulo › Conteúdo | IA fazendo | Finalizado |
|---|---|---|---|:---:|
| Teorema de Pitágoras | `mat046` | Conhecimentos geométricos › Relações métricas nos triângulos | — | Não |
| Semelhança | `mat043` | Conhecimentos geométricos › Congruência e semelhança de triângulos | — | Não |
| Escalas | `mat026` | Conhecimentos geométricos › Grandezas, unidades de medida e escalas | — | Não |
| Pirâmides | `mat031` | Conhecimentos geométricos › Comprimentos, áreas e volumes | — | Não |
| Cilindro, cone e esfera | `mat032` | Conhecimentos geométricos › Comprimentos, áreas e volumes | — | Não |
| Vistas e projeções | `mat023` | Conhecimentos geométricos › Características das figuras geométricas planas e espaciais | — | Não |
| Poliedros e relação de Euler | `mat021` | Conhecimentos geométricos › Características das figuras geométricas planas e espaciais | — | Não |
| Planificações | `mat022` | Conhecimentos geométricos › Características das figuras geométricas planas e espaciais | — | Não |
| Coordenadas e localização | `mat082` | Conhecimentos algébricos/geométricos › Plano cartesiano | — | Não |

### Prioridade 2

| Assunto | Código | Capítulo › Conteúdo | IA fazendo | Finalizado |
|---|---|---|---|:---:|
| Feixe de retas paralelas | `mat045` | Conhecimentos geométricos › Teorema de Tales | — | Não |
| Seno, cosseno e tangente | `mat052` | Conhecimentos geométricos › Trigonometria do ângulo agudo | — | Não |
| Ângulos notáveis | `mat053` | Conhecimentos geométricos › Trigonometria do ângulo agudo | — | Não |
| Classificação dos ângulos | `mat035` | Conhecimentos geométricos › Ângulos | — | Não |
| Complementares, suplementares e opostos pelo vértice | `mat036` | Conhecimentos geométricos › Ângulos | — | Não |
| Paralelas cortadas por transversal | `mat038` | Conhecimentos geométricos › Posições de retas | — | Não |
| Elementos da circunferência | `mat050` | Conhecimentos geométricos › Circunferências | — | Não |
| Ângulo central e inscrito | `mat051` | Conhecimentos geométricos › Circunferências | — | Não |
| Troncos e sólidos compostos | `mat033` | Conhecimentos geométricos › Comprimentos, áreas e volumes | — | Não |
| Precisão e arredondamento | `mat027` | Conhecimentos geométricos › Grandezas, unidades de medida e escalas | — | Não |
| Reflexão | `mat039` | Conhecimentos geométricos › Simetrias de figuras planas ou espaciais | — | Não |
| Rotação | `mat040` | Conhecimentos geométricos › Simetrias de figuras planas ou espaciais | — | Não |
| Translação | `mat041` | Conhecimentos geométricos › Simetrias de figuras planas ou espaciais | — | Não |

### Prioridade 3

| Assunto | Código | Capítulo › Conteúdo | IA fazendo | Finalizado |
|---|---|---|---|:---:|
| Relações métricas no triângulo retângulo | `mat047` | Conhecimentos geométricos › Relações métricas nos triângulos | — | Não |
| Distância entre pontos | `mat083` | Conhecimentos algébricos/geométricos › Plano cartesiano | — | Não |
| Ponto médio | `mat084` | Conhecimentos algébricos/geométricos › Plano cartesiano | — | Não |
| Leis dos senos e dos cossenos | `mat048` | Conhecimentos geométricos › Relações métricas nos triângulos | — | Não |
| Equação da reta | `mat085` | Conhecimentos algébricos/geométricos › Retas | — | Não |
| Coeficiente angular | `mat086` | Conhecimentos algébricos/geométricos › Retas | — | Não |
| Retas paralelas e perpendiculares | `mat088` | Conhecimentos algébricos/geométricos › Paralelismo e perpendicularidade, sistemas de equações | — | Não |
| Equação da circunferência | `mat087` | Conhecimentos algébricos/geométricos › Circunferências | — | Não |
| Paralelas, perpendiculares e concorrentes | `mat037` | Conhecimentos geométricos › Posições de retas | — | Não |

### Prioridade 4: os outros assuntos vazios, na ordem do mapa

| Assunto | Código | Capítulo › Conteúdo | IA fazendo | Finalizado |
|---|---|---|---|:---:|
| Números naturais e inteiros | `mat001` | Conhecimentos numéricos › Operações em conjuntos numéricos (naturais, inteiros, racionais e reais) | — | Não |
| Frações e decimais | `mat002` | Conhecimentos numéricos › Operações em conjuntos numéricos (naturais, inteiros, racionais e reais) | — | Não |
| Potências e raízes | `mat003` | Conhecimentos numéricos › Operações em conjuntos numéricos (naturais, inteiros, racionais e reais) | — | Não |
| Números reais | `mat004` | Conhecimentos numéricos › Operações em conjuntos numéricos (naturais, inteiros, racionais e reais) | — | Não |
| Múltiplos, divisores, MMC e MDC | `mat005` | Conhecimentos numéricos › Desigualdades, divisibilidade, fatoração, razões e proporções, porcentagem e juros | — | Não |
| Razão e proporção | `mat006` | Conhecimentos numéricos › Desigualdades, divisibilidade, fatoração, razões e proporções, porcentagem e juros | — | Não |
| Regra de três | `mat007` | Conhecimentos numéricos › Desigualdades, divisibilidade, fatoração, razões e proporções, porcentagem e juros | — | Não |
| Juros simples e compostos | `mat009` | Conhecimentos numéricos › Desigualdades, divisibilidade, fatoração, razões e proporções, porcentagem e juros | — | Não |
| Grandezas direta e inversamente proporcionais | `mat010` | Conhecimentos numéricos › Relações de dependência entre grandezas, sequências e progressões, princípios de contagem | — | Não |
| Sequências | `mat011` | Conhecimentos numéricos › Relações de dependência entre grandezas, sequências e progressões, princípios de contagem | — | Não |
| Progressão aritmética | `mat012` | Conhecimentos numéricos › Relações de dependência entre grandezas, sequências e progressões, princípios de contagem | — | Não |
| Progressão geométrica | `mat013` | Conhecimentos numéricos › Relações de dependência entre grandezas, sequências e progressões, princípios de contagem | — | Não |
| Princípio multiplicativo | `mat014` | Conhecimentos numéricos › Relações de dependência entre grandezas, sequências e progressões, princípios de contagem | — | Não |
| Permutação, arranjo e combinação | `mat015` | Conhecimentos numéricos › Relações de dependência entre grandezas, sequências e progressões, princípios de contagem | — | Não |
| Tabelas | `mat054` | Conhecimentos de estatística e probabilidade › Representação e análise de dados | — | Não |
| Gráficos de barras, linhas e setores | `mat055` | Conhecimentos de estatística e probabilidade › Representação e análise de dados | — | Não |
| Histogramas | `mat056` | Conhecimentos de estatística e probabilidade › Representação e análise de dados | — | Não |
| Infográficos | `mat057` | Conhecimentos de estatística e probabilidade › Representação e análise de dados | — | Não |
| Média aritmética | `mat058` | Conhecimentos de estatística e probabilidade › Medidas de tendência central (médias, moda e mediana) | — | Não |
| Média ponderada | `mat059` | Conhecimentos de estatística e probabilidade › Medidas de tendência central (médias, moda e mediana) | — | Não |
| Moda | `mat060` | Conhecimentos de estatística e probabilidade › Medidas de tendência central (médias, moda e mediana) | — | Não |
| Mediana | `mat061` | Conhecimentos de estatística e probabilidade › Medidas de tendência central (médias, moda e mediana) | — | Não |
| Desvio médio | `mat062` | Conhecimentos de estatística e probabilidade › Desvios e variância | — | Não |
| Variância | `mat063` | Conhecimentos de estatística e probabilidade › Desvios e variância | — | Não |
| Desvio padrão | `mat064` | Conhecimentos de estatística e probabilidade › Desvios e variância | — | Não |
| Probabilidade simples | `mat065` | Conhecimentos de estatística e probabilidade › Noções de probabilidade | — | Não |
| Eventos independentes | `mat066` | Conhecimentos de estatística e probabilidade › Noções de probabilidade | — | Não |
| Probabilidade condicional | `mat067` | Conhecimentos de estatística e probabilidade › Noções de probabilidade | — | Não |
| Conceito de função | `mat068` | Conhecimentos algébricos › Gráficos e funções | — | Não |
| Leitura de gráficos | `mat069` | Conhecimentos algébricos › Gráficos e funções | — | Não |
| Crescimento e decrescimento | `mat070` | Conhecimentos algébricos › Gráficos e funções | — | Não |
| Função do 1º grau | `mat071` | Conhecimentos algébricos › Funções algébricas do 1º e do 2º graus, polinomiais, racionais, exponenciais e logarítmicas | — | Não |
| Função do 2º grau | `mat072` | Conhecimentos algébricos › Funções algébricas do 1º e do 2º graus, polinomiais, racionais, exponenciais e logarítmicas | — | Não |
| Polinômios | `mat073` | Conhecimentos algébricos › Funções algébricas do 1º e do 2º graus, polinomiais, racionais, exponenciais e logarítmicas | — | Não |
| Função racional | `mat074` | Conhecimentos algébricos › Funções algébricas do 1º e do 2º graus, polinomiais, racionais, exponenciais e logarítmicas | — | Não |
| Função exponencial | `mat075` | Conhecimentos algébricos › Funções algébricas do 1º e do 2º graus, polinomiais, racionais, exponenciais e logarítmicas | — | Não |
| Função logarítmica | `mat076` | Conhecimentos algébricos › Funções algébricas do 1º e do 2º graus, polinomiais, racionais, exponenciais e logarítmicas | — | Não |
| Equação do 1º grau | `mat077` | Conhecimentos algébricos › Equações e inequações | — | Não |
| Equação do 2º grau | `mat078` | Conhecimentos algébricos › Equações e inequações | — | Não |
| Inequações | `mat079` | Conhecimentos algébricos › Equações e inequações | — | Não |
| Ciclo trigonométrico | `mat080` | Conhecimentos algébricos › Relações no ciclo trigonométrico e funções trigonométricas | — | Não |
| Função seno e função cosseno | `mat081` | Conhecimentos algébricos › Relações no ciclo trigonométrico e funções trigonométricas | — | Não |
| Sistemas de equações | `mat089` | Conhecimentos algébricos/geométricos › Paralelismo e perpendicularidade, sistemas de equações | — | Não |

### Reforço: assuntos abaixo da meta

Recontar com `node tests/contagem.js mat` antes de escolher; a lista sai no fim da contagem. Em 21/12/2026, quase todos os assuntos com questões estavam sem Problemas, e Porcentagem, Polígonos inscritos e circunscritos, Unidades e conversões, Figuras compostas e Razão entre áreas e volumes também estavam sem Conceitos ou Cálculos.

## Outras matérias

Ainda sem prioridade. O usuário decide a ordem das matérias; dentro de cada uma, a criação segue o mapa.

## Regras de uso

- A ordem das prioridades pode ser alterada pelo usuário. Critérios de adequação ao ENEM só se aplicam quando pedidos explicitamente.
- "Criar o próximo" segue as prioridades 1, 2, 3 e 4, na ordem das tabelas. Depois vem o reforço.
- Para pegar um assunto, escrever o nome da IA em "IA fazendo" e seguir "Como pegar um item" em `agents/README.md`. Ao publicar, marcar Finalizado = Sim.
- Toda questão criada passa pelo fluxo completo de `AGENTS.md` e de `especificacao.md`.
- A primeira questão de um assunto precisa de figuras que o site já desenha. Se nenhum tipo serve, o Coordenador abre antes a tarefa de código (ver `especificacao.md`, "Figuras").
- Quando um assunto passa a ter questões, os itens dele entram em `ordem-revisao.md` na posição do mapa, e a tabela é renumerada.

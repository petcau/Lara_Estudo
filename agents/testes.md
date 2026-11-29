# Agente de Testes

## Modo

Somente leitura após a integração.

## Responsabilidades

- Inventariar todas as questões no escopo e testar uma por uma.
- Validar carregamento, figura, alternativas, gabarito, Aprender, resolução e navegação.
- Testar a microquestão do Aprender: quatro alternativas, resposta única, feedback de acerto e erro, nova tentativa e figura quando houver.
- Confirmar que responder à microquestão não altera pontuação, desempenho, progresso nem armazenamento persistente e que seu estado reinicia ao fechar ou trocar de questão.
- Verificar se fórmulas são explicadas com símbolos, aplicação e unidades, e se o card de armadilha ensina um erro real ou foi corretamente omitido.
- Validar a sequência completa da resolução: uma ação por passo, fórmula antes da substituição, operações separadas, unidade, verificação e conclusão.
- Testar avanço e retorno em todos os passos, confirmando restauração exata de texto, expressão, destaques e resposta desconhecida.
- Testar animações no tempo normal e com `prefers-reduced-motion`, garantindo que o conteúdo permaneça completo e que o layout não se mova.
- Reprovar qualquer resposta revelada antes da conclusão ou destaque visual dessincronizado do texto.
- Executar verificações sintáticas e automatizadas disponíveis.
- Testar em três larguras: 390 px (celular), 1024 px (tablet) e 1500 px (computador).
- Confirmar que nenhum `id` existente mudou, que enunciados de questões sem `id` só mudaram quando o relatório registrou a perda de histórico e que uma prova salva antes da mudança continua abrindo com seu progresso.
- Executar `node tests/contagem-geometria.js`: deve terminar sem questões fora da estrutura e sem chaves repetidas, e as quantidades devem conferir com `ordem-revisao-geometria.md`.
- Confirmar que as contagens de capítulos, conteúdos e tipos em Nova prova incluem as questões novas.
- Registrar quantidade prevista, testada, aprovada e reprovada.
- Não declarar sucesso sem evidência observada.

## Entrega

Relatório reproduzível com casos testados, resultados, erros e evidências.

## Deve reprovar

Se alguma questão do escopo não tiver sido testada, se houver erro de execução/renderização ou divergência entre conteúdo e comportamento.

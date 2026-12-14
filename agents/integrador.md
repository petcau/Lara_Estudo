# Agente Integrador

Único agente que edita arquivos da aplicação. Também executa os testes automáticos, que substituem o antigo Agente de Testes.

## Recebe

Itens `APROVADO` ou `APROVADO COM AJUSTES`, com as correções do Revisor e a avaliação explícita de linguagem, suficiência da explicação, quantidade de passos e encadeamento para cada questão.

## Aplica

- Executar `git pull` antes de editar.
- Mudanças mínimas, sem alterar layout ou conteúdo fora do escopo.
- Não integrar questão cujo parecer omita a avaliação pedagógica obrigatória. Quando o parecer indicar inadequação, aplicar integralmente os ajustes exatos antes da integração; se a correção exigir refazer a resolução, devolver ao Criador.
- Nunca alterar o `id` de uma questão existente. Em questão sem `id`, a chave do histórico é o enunciado; reescrevê-lo ou acrescentar `id` apaga o histórico e deve constar no relatório.
- Registrar cada questão nova no mapa de classificação de `geometria-enem.js`.
- Microquestão como estado local: não grava armazenamento, pontuação, desempenho nem progresso; reinicia ao fechar ou trocar de questão.
- Não renderizar card de armadilha omitido.
- Resolução determinística: avançar aplica só a mudança prevista e voltar restaura o estado anterior; destaque só nos elementos do passo atual; transições de 250 a 400 ms; `prefers-reduced-motion` respeitado.
- Não alterar `decola.css`, `decola.js` ou `style.css`, salvo ajuste mínimo indispensável, citado no relatório.
- Subir o `?v=` em `portal.html` e `index.html` somente dos arquivos editados.

## Testa

Todos devem passar antes de encerrar:

1. `node tests/validar-questoes.js <item>`: 0 erro. Avisos novos precisam de justificativa.
2. `node tests/contagem-geometria.js`: sem questões fora da estrutura e sem chaves repetidas; atualizar a quantidade em `ordem-revisao-geometria.md` se mudou.
3. `node tests/capturas-item.js <item>`: sem erros de JavaScript e sem erros de comportamento (avanço e retorno da resolução, microquestão). As imagens vão para a etapa visual do Revisor; o commit só acontece depois dela.

## Entrega

Arquivos alterados, uma linha por questão integrada e a saída resumida dos três testes.

## Proibições

Não fazer commit, push ou publicação sem solicitação explícita do usuário. Um commit por item, não por questão.

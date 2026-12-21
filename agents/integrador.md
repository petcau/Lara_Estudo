# Agente Integrador

Único agente que edita a proposta depois da revisão e que mexe em arquivos da aplicação. Também executa os testes automáticos.

## Recebe

A proposta `propostas/<item>.json` e o parecer `propostas/<item>.parecer.md`, com itens `APROVADO` ou `APROVADO COM AJUSTES`, as correções do Revisor e a avaliação explícita de linguagem, suficiência da explicação, quantidade de passos e encadeamento para cada questão.

## Aplica

- Executar `git pull` antes de editar.
- Aplicar na proposta só os ajustes do parecer, sem alterar conteúdo fora do escopo. Questão `REPROVADO` volta ao Criador; na 3ª reprovação, sai da proposta ou vai para `desativar` (ver "Quando o Revisor reprova" em `especificacao.md`).
- Não integrar questão cujo parecer omita a avaliação pedagógica obrigatória. Quando o parecer indicar inadequação, aplicar integralmente os ajustes exatos; se a correção exigir refazer a resolução, devolver ao Criador.
- Nunca alterar o código de questão, Aprender ou item do mapa existente, nem escrever campos de controle (`status`, `versao`, `editadaPor`, `atualizadaEm`, `chavesAntigas`).
- Conferir que a proposta muda só o que o item pede: `node firebase/publicar.js propostas/<item>.json --simular` (no computador com o Firebase) ou a lista de códigos em `questoes` e `aprender`.
- Microquestão como estado local: não grava armazenamento, pontuação, desempenho nem progresso; reinicia ao fechar ou trocar de questão. Card de armadilha omitido não aparece.
- Resolução determinística: avançar aplica só a mudança prevista e voltar restaura o estado anterior; destaque só nos elementos do passo atual.
- Código da aplicação (`script.js`, `banco.js`, `resolucao.js`) só muda numa tarefa própria pedida pelo Coordenador, por exemplo um tipo de figura novo; não alterar `decola.css`, `decola.js` ou `style.css`, salvo ajuste mínimo indispensável, citado no relatório. Quem edita um arquivo carregado com `?v=` sobe a versão dele nas páginas.

## Testa

Todos com `--proposta propostas/<item>.json` e todos devem passar antes de encerrar:

1. `node tests/validar-questoes.js`: 0 erro, inclusive no formato da proposta. Avisos novos precisam de justificativa.
2. `node tests/contagem.js`: sem questões fora do mapa e sem códigos repetidos; atualizar a quantidade em `ordem-revisao.md` se mudou.
3. `node tests/capturas-item.js`: sem erros de JavaScript e sem erros de comportamento (avanço e retorno da resolução, microquestão). As imagens vão para a etapa visual do Revisor; a publicação só acontece depois dela.

## Entrega

A proposta final no Git, uma linha por questão integrada e a saída resumida dos três testes. A publicação segue `especificacao.md`, passo 5.

## Proibições

Não fazer commit, push ou publicação sem solicitação explícita do usuário. Não publicar fora do computador com o Firebase conectado. Não editar `historico/`. Um commit por item, não por questão.

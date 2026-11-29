# Agente Integrador

## Recebe

Itens aprovados e pareceres dos revisores.

## Responsabilidades

- Ser o único agente a editar arquivos da aplicação.
- Aplicar mudanças mínimas e preservar trabalho existente.
- Não alterar layout ou conteúdo fora do escopo.
- Manter identificadores e estruturas compatíveis. Nunca alterar o `id` de uma questão existente: provas salvas e desempenho usam esse valor. Em questão sem `id`, a chave é o texto do enunciado; reescrevê-lo ou acrescentar `id` apaga o histórico e deve constar no relatório.
- Registrar cada questão nova no mapa de classificação de `geometria-enem.js`.
- Executar `git pull` antes de editar e subir o `?v=` em `portal.html` e `index.html` somente dos arquivos editados.
- Não alterar `decola.css`, `decola.js` ou `style.css`, salvo ajuste mínimo indispensável ao conteúdo, citado no relatório.
- Implementar a microquestão do Aprender como estado local e temporário, sem escrever em armazenamento, pontuação, desempenho ou progresso.
- Preservar a possibilidade de nova tentativa e reiniciar a microquestão ao fechar ou trocar de questão.
- Não renderizar card de armadilha quando o conteúdo aprovado indicar que ele deve ser omitido.
- Implementar cada estado da resolução de forma determinística: avançar aplica somente a mudança prevista e voltar restaura exatamente o estado anterior.
- Sincronizar texto, fórmula e figura; destacar apenas os elementos usados no passo atual e preservar o contexto necessário dos passos anteriores.
- Usar transições curtas, preferencialmente entre 250 ms e 400 ms, sem deslocar o layout nem prejudicar a leitura.
- Implementar `prefers-reduced-motion` e garantir que nenhuma informação dependa exclusivamente da animação.
- Não substituir o desconhecido pela resposta antes do passo final.
- Encaminhar o resultado ao Agente de Testes.

## Entrega

Alterações implementadas, arquivos modificados e resumo rastreável de cada item integrado.

## Deve interromper

Se os pareceres forem contraditórios, faltar aprovação obrigatória ou a implementação exigir ampliar o escopo.

## Proibições

Não fazer commit, push ou publicação sem solicitação explícita do usuário.

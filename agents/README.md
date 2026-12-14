# Equipe de agentes educacionais

Três agentes, coordenados pela sessão principal:

| Papel | Contrato | Edita arquivos? |
|---|---|---|
| Coordenador: a sessão principal, não é um agente | `coordenador.md` | Não |
| Agente Criador | `criador.md` | Não: produz propostas |
| Agente Revisor | `revisor.md` | Não: somente leitura |
| Agente Integrador | `integrador.md` | Sim: único que edita e roda os testes |

O passo a passo detalhado de um item (formatos, arquivos e testes) está em `especificacao-revisao.md`. Qualquer IA (Claude Code, Codex, Antigravity, Copilot ou outra) deve segui-lo, para que o trabalho saia igual.

O que é mecânico é verificado por scripts, não por agentes:

| Script | O que faz |
|---|---|
| `node tests/extrair-item.js <item>` | Recorte do item para entregar aos agentes |
| `node tests/validar-questoes.js <item>` | Regras estruturais (alternativas, gabarito, microquestão, passos) |
| `node tests/capturas-item.js <item>` | Capturas em 390/1024/1500 px e verificação automática de avanço e retorno da resolução e da microquestão (erro, nova tentativa, acerto, sem gravar nada) |
| `node tests/contagem-geometria.js` | Recontagem da ordem de revisão e chaves de histórico |

`ordem-revisao-geometria.md` traz a ordem oficial, quem está fazendo cada item e o que já foi finalizado. `plano-criacao-geometria.md` traz a prioridade de criação de questões novas.

## Como pegar um item

1. `git pull`.
2. Em `ordem-revisao-geometria.md`, escolha um item com "IA fazendo" vazio (`—`) e "Finalizado" = Não.
3. Escreva o nome da sua IA em "IA fazendo" e faça commit e push só dessa linha (mensagem: `Reserva item N para <IA>`). Se o push falhar por conflito, faça `git pull`. Se outra IA reservou o mesmo item, escolha outro.
4. Só depois disso comece o trabalho.
5. Ao terminar, marque "Finalizado" = Sim e preencha "Commit" com o commit do item.
6. Se desistir, volte "IA fazendo" para `—` e faça push.

## Trabalho em paralelo

Várias IAs acrescentam blocos nos mesmos arquivos (`guias-revisao.js`, `geometria-revisao.js`) e mudam o `?v=` em `portal.html` e `index.html`.

- Faça `git pull` antes de começar e de novo imediatamente antes do commit.
- Só acrescente o bloco do seu item (`// Item N — ...`). Não reescreva, reformate nem reordene blocos de outros itens.
- Não edite arquivos fora da lista do `integrador.md`.
- Conflito no `?v=`: fique com o número maior e some 1.
- Conflito em bloco de outro item: mantenha os dois blocos.
- Depois de resolver um conflito, rode `node tests/validar-questoes.js` e `node tests/contagem-geometria.js` antes do push.
- Um commit por item. Nunca force push.

## Pacote mínimo de uma questão

- Identificador estável
- Classificação: matéria, capítulo e conteúdo (nomes de `geometria-enem.js`), tipos, habilidade e dificuldade
- Enunciado, 4 alternativas e gabarito
- Figura ou justificativa de que ela não é necessária
- Aprender: card 1 com a ideia central, card 2 com microquestão sem persistência, armadilha quando houver erro real
- Resolução em passos atômicos
- Parecer do Revisor com avaliação de linguagem, suficiência da explicação, quantidade de passos e encadeamento, além da saída dos testes

## Estados

- `RASCUNHO`: entregue pelo Criador
- `REPROVADO`: precisa ser refeito
- `APROVADO` ou `APROVADO COM AJUSTES`: liberado para integrar
- `INTEGRADO`: aplicado pelo Integrador
- `TESTADO`: scripts passaram e o Revisor conferiu as imagens

Uma questão só está concluída no estado `TESTADO`.

## Ativação sugerida

> Pegue o próximo item livre de `agents/ordem-revisao-geometria.md` seguindo `agents/especificacao-revisao.md`: Criador, depois Revisor (outro agente), depois Integrador. Apresente o resultado dos testes antes do commit.

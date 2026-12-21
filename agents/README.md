# Equipe de agentes educacionais

Três agentes, coordenados pela sessão principal:

| Papel | Contrato | Edita? |
|---|---|---|
| Coordenador: a sessão principal, não é um agente | `coordenador.md` | Não |
| Agente Criador | `criador.md` | Só a sua proposta, até entregá-la |
| Agente Revisor | `revisor.md` | Não: somente leitura; escreve só o parecer |
| Agente Integrador | `integrador.md` | Sim: aplica os ajustes na proposta e roda os testes |

O conteúdo fica só no banco (Firestore). O trabalho de cada item é uma proposta em `propostas/<item>.json`, no formato do banco. Publicar no banco só é possível no computador com o Firebase conectado (`firebase/publicar.js`); as outras IAs entregam a proposta pronta no Git.

O passo a passo de um item, o formato da proposta e o que o site sabe mostrar estão em `especificacao.md`. Qualquer IA (Claude Code, Codex, Antigravity, Copilot ou outra) deve segui-lo, para que o trabalho saia igual.

O que é mecânico é verificado por scripts, não por agentes. Todos leem o banco e aceitam `--proposta <arquivo>`:

| Script | O que faz |
|---|---|
| `node tests/extrair-item.js <item>` | Recorte do item para entregar aos agentes; `--json` no formato de proposta; `--lista` lista os itens |
| `node tests/validar-questoes.js <item>` | Regras estruturais (alternativas, gabarito, microquestão, passos, assunto no mapa) e formato da proposta |
| `node tests/capturas-item.js <item>` | Capturas em 390/1024/1500 px e verificação automática de avanço e retorno da resolução e da microquestão (erro, nova tentativa, acerto, sem gravar nada) |
| `node tests/contagem.js [sigla]` | Recontagem por assunto e tipo, itens da ordem de revisão, assuntos abaixo da meta e códigos repetidos |
| `node firebase/novo-codigo.js` | Códigos novos que não existem no banco nem em outras propostas |
| `node firebase/publicar.js <proposta>` | Publica no banco, regrava `historico/` e faz o commit (`--simular` só mostra o que mudaria) |

`ordem-revisao.md` traz a ordem oficial de revisão, por matéria, com quem está fazendo cada item. `plano-criacao.md` traz a prioridade de criação de questões novas.

## Itens

- Um item de revisão é `<sigla>-<número>`: `mat-8` é o item 8 de Matemática. A numeração vem do banco (capítulo → conteúdo → assunto → Conceitos, Cálculos, Problemas) e é a de `node tests/extrair-item.js --lista`.
- Um item de criação é um assunto do plano, identificado pelo código: `mat052`.
- A proposta do item se chama `propostas/<item>.json` e o parecer `propostas/<item>.parecer.md`.

## Como pegar um item

1. `git pull`.
2. Em `ordem-revisao.md` (ou no plano de criação), escolha um item com "IA fazendo" vazio (`—`) e "Finalizado" = Não.
3. Escreva o nome da sua IA em "IA fazendo" e faça commit e push só dessa linha (mensagem: `Reserva item <item> para <IA>`). Se o push falhar por conflito, faça `git pull`. Se outra IA reservou o mesmo item, escolha outro.
4. Só depois disso comece o trabalho.
5. Ao terminar, marque "Finalizado" = Sim e preencha "Commit" com o commit da publicação.
6. Se desistir, volte "IA fazendo" para `—` e faça push.

## Trabalho em paralelo

Cada item tem a sua proposta, então duas IAs não editam o mesmo arquivo.

- Faça `git pull` antes de começar e de novo imediatamente antes do commit.
- Edite só a proposta e o parecer do seu item. Não edite propostas de outros itens nem `historico/`.
- Duas propostas não podem tocar a mesma questão ou o mesmo Aprender. Se o seu item precisar mudar um Aprender usado por outro item reservado, combine com o Coordenador.
- Códigos novos vêm de `firebase/novo-codigo.js`, que evita os do banco e os de todas as propostas em `propostas/`. Faça commit da proposta cedo, para outras IAs enxergarem os seus códigos.
- Depois de resolver um conflito, rode `validar-questoes.js --proposta` antes do push.
- Um commit por item. Nunca force push.

## Estados

- `RASCUNHO`: proposta entregue pelo Criador
- `REPROVADO`: volta ao Criador; na 3ª vez a questão é encerrada (descartada ou desativada), sem intervenção humana
- `APROVADO` ou `APROVADO COM AJUSTES`: liberado para integrar
- `INTEGRADO`: ajustes aplicados na proposta e testes passando
- `TESTADO`: o Revisor conferiu as imagens
- `PUBLICADO`: está no banco e em `historico/`

Uma questão só está concluída no estado `PUBLICADO`.

## Ativação sugerida

> Pegue o próximo item livre de `agents/ordem-revisao.md` seguindo `agents/especificacao.md`: Criador, depois Revisor (outro agente), depois Integrador. Apresente o resultado dos testes antes do commit.

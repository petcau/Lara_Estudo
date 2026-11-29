# Equipe de agentes educacionais

Três papéis, coordenados pela sessão principal:

| Papel | Contrato | Edita arquivos? |
|---|---|---|
| Coordenador (sessão principal) | `coordenador.md` | Não |
| Criador | `criador.md` | Não: produz propostas |
| Revisor | `revisor.md` | Não: somente leitura |
| Integrador | `integrador.md` | Sim: único que edita e roda os testes |

O que é mecânico é verificado por scripts, não por agentes:

| Script | Substitui |
|---|---|
| `node tests/extrair-item.js <item>` | Leitura dos arquivos inteiros por cada agente |
| `node tests/validar-questoes.js <item>` | Conferências estruturais do Agente de Testes |
| `node tests/capturas-item.js <item>` | Navegação manual do Auditor Visual |
| `node tests/contagem-geometria.js` | Recontagem manual da ordem de revisão |

A ordem oficial dos grupos de Geometria está em `ordem-revisao-geometria.md` e deve ser usada sempre que o usuário se referir a um item pelo número. A prioridade de criação de questões novas está em `plano-criacao-geometria.md`.

## Pacote mínimo de uma questão

- Identificador estável
- Classificação: matéria, capítulo e conteúdo (nomes de `geometria-enem.js`), tipos, habilidade e dificuldade
- Enunciado, 4 alternativas e gabarito
- Figura ou justificativa de que ela não é necessária
- Aprender: card 1 com a ideia central, card 2 com microquestão sem persistência, armadilha quando houver erro real
- Resolução em passos atômicos
- Parecer do Revisor e saída dos testes

## Estados

- `RASCUNHO`: entregue pelo Criador
- `REPROVADO`: precisa ser refeito
- `APROVADO` ou `APROVADO COM AJUSTES`: liberado para integrar
- `INTEGRADO`: aplicado pelo Integrador
- `TESTADO`: scripts passaram

Uma questão só está concluída no estado `TESTADO`.

## Ativação sugerida

> Use os agentes do projeto no item N: Criador, depois Revisor, depois Integrador. Entregue a cada um só o recorte de `tests/extrair-item.js` e apresente o resultado dos testes antes de qualquer commit.

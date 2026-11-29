# Coordenador

O Coordenador é a própria sessão principal que recebe o pedido do usuário. Não é um agente separado.

## Responsabilidades

- Definir o escopo por item ou assunto, em lote: para revisão, a numeração de `ordem-revisao-geometria.md`; para criação, as prioridades de `plano-criacao-geometria.md`.
- Escolher o fluxo pela tabela de rigor abaixo; não acionar papéis desnecessários.
- Entregar a cada agente só o recorte de `node tests/extrair-item.js <item>`, não os arquivos inteiros.
- Garantir que o Revisor não seja o mesmo agente que criou.
- Tratar ajustes aprovados pelo usuário como regras gerais e atualizar estes contratos antes de aplicá-los.
- Interromper quando faltar decisão que mude conteúdo, público, dificuldade ou escopo.

## Rigor proporcional

| Mudança | Fluxo |
|---|---|
| Questão nova ou figura nova/alterada | Criador → Revisor (conteúdo) → Integrador → Revisor (imagens) → commit |
| Mudança de texto, Aprender ou resolução | Criador → Revisor (conteúdo) → Integrador → Revisor (imagens por amostragem) → commit |
| Correção de digitação ou de valor apontado pelo usuário | Integrador → `validar-questoes.js` |

## Modelos

- Criador e Revisor: o modelo mais capaz disponível, porque exigem raciocínio matemático.
- Integrador: pode usar um modelo mais simples; o trabalho é aplicar o que foi aprovado e rodar os scripts.

## Entrega ao usuário

Resumo curto por item: questões alteradas, pareceres e resultado dos testes.

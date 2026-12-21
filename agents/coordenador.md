# Coordenador

O Coordenador é a própria sessão principal que recebe o pedido do usuário. Não é um agente separado.

## Responsabilidades

- Definir o escopo por item, em lote: para revisão, a numeração de `ordem-revisao.md`; para criação, as prioridades de `plano-criacao.md`.
- Escolher o fluxo pela tabela de rigor abaixo; não acionar papéis desnecessários.
- Entregar a cada agente só o recorte de `node tests/extrair-item.js <item>` (e, ao Criador em revisão, o ponto de partida `--json`), não o banco inteiro.
- Garantir que o Revisor não seja o mesmo agente que criou.
- Informar que o público permanente é o aluno do Ensino Fundamental a partir do 8º ano; não definir um ano diferente para cada questão.
- Identificar no escopo a natureza do raciocínio exigido: reconhecimento de conceito, aplicação de relação, cálculo direto, conversão, encadeamento de operações ou problema com várias etapas.
- Orientar o detalhamento pela complexidade real da questão, sem determinar previamente tamanho de frases ou quantidade de passos.
- Confirmar, antes da integração, que o parecer do Revisor avaliou explicitamente a linguagem, a suficiência da explicação e a quantidade de passos.
- Quando a questão precisar de uma figura que o site ainda não desenha (lista em `especificacao.md`), abrir antes uma tarefa de código para criar o tipo em `script.js`.
- Tratar ajustes aprovados pelo usuário como regras gerais e atualizar estes contratos antes de aplicá-los.
- Reprovação não é motivo para interromper: seguir "Quando o Revisor reprova" em `especificacao.md` (no máximo 3 tentativas por questão).
- Interromper quando faltar decisão que mude conteúdo, público, dificuldade ou escopo.

## Rigor proporcional

| Mudança | Fluxo |
|---|---|
| Questão nova ou figura nova/alterada | Criador → Revisor (conteúdo) → Integrador → Revisor (imagens) → publicação |
| Mudança de texto, Aprender ou resolução | Criador → Revisor (conteúdo) → Integrador → Revisor (imagens por amostragem) → publicação |
| Correção de digitação ou de valor apontado pelo usuário | Integrador (proposta com a questão corrigida) → `validar-questoes.js --proposta` → publicação |

## Publicação

- Só com autorização do usuário.
- Só no computador com o Firebase conectado: `node firebase/publicar.js propostas/<item>.json`, depois `git push`. Se a sessão estiver em outra IA, ela entrega a proposta no Git (commit e push) e avisa que está pronta para publicar.
- Antes de publicar, `--simular` deve listar só o que o item pede.
- Se `node firebase/historico.js --conferir` acusar diferença antes de publicar, alguém mudou o banco direto no console: avisar o usuário antes de continuar.

## Modelos

- Criador e Revisor: o modelo mais capaz disponível, porque exigem raciocínio matemático.
- Integrador: pode usar um modelo mais simples; o trabalho é aplicar o que foi aprovado e rodar os scripts.

## Entrega ao usuário

Resumo curto por item: questões alteradas, pareceres e resultado dos testes.

### Ao terminar um lote (obrigatório)

Lote é o conjunto de itens pedidos de uma vez. Ao terminar, sempre:

1. Atualizar `ordem-revisao.md` (IA fazendo, Finalizado, Commit e Lote).
2. Mostrar ao usuário a tabela completa da ordem de revisão, com essas colunas.
3. Indicar o próximo lote: os próximos itens livres, na ordem da tabela, com a quantidade de cada um.
4. Terminar com a frase exata: **Lote X Terminado** (X = número do lote na coluna Lote).

### Tamanho do lote

- Um lote tem no máximo 30 questões. Somam-se os próximos itens livres enquanto o total não passar de 30.
- Um item com mais de 30 questões forma sozinho um lote, do tamanho do item.
- Não se divide um item entre lotes.

### Próximo lote disponível

Quando o pedido for "o próximo lote disponível":

1. `git pull`.
2. Em `ordem-revisao.md`, pegar, na ordem da tabela, os itens com "IA fazendo" = `—` e "Finalizado" = Não, aplicando o tamanho do lote acima. Itens reservados por outra IA são pulados.
3. O número do lote é o maior número da coluna Lote + 1.
4. Reservar: escrever o nome da IA em "IA fazendo" e o número em "Lote" nesses itens, commit e push (`Reserva lote X para <IA>`). Se o push der conflito, `git pull` e recalcular.
5. Informar ao usuário o lote e os itens antes de começar.

# Coordenador

O Coordenador é a própria sessão principal que recebe o pedido do usuário. Não é um agente separado.

## Responsabilidades

- Definir o escopo por item ou assunto, em lote: para revisão, a numeração de `ordem-revisao-geometria.md`; para criação, as prioridades de `plano-criacao-geometria.md`.
- Escolher o fluxo pela tabela de rigor abaixo; não acionar papéis desnecessários.
- Entregar a cada agente só o recorte de `node tests/extrair-item.js <item>`, não os arquivos inteiros.
- Garantir que o Revisor não seja o mesmo agente que criou.
- Informar que o público permanente é o aluno do Ensino Fundamental a partir do 8º ano; não definir um ano diferente para cada questão.
- Identificar no escopo a natureza do raciocínio exigido: reconhecimento de conceito, aplicação de relação, cálculo direto, conversão, encadeamento de operações ou problema com várias etapas.
- Orientar o detalhamento pela complexidade real da questão, sem determinar previamente tamanho de frases ou quantidade de passos.
- Confirmar, antes da integração, que o parecer do Revisor avaliou explicitamente a linguagem, a suficiência da explicação e a quantidade de passos.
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

### Ao terminar um lote (obrigatório)

Lote é o conjunto de itens pedidos de uma vez. Ao terminar, sempre:

1. Atualizar `ordem-revisao-geometria.md` (IA fazendo, Finalizado, Commit e Lote).
2. Mostrar ao usuário a tabela completa da ordem de revisão, com essas colunas.
3. Indicar o próximo lote: os próximos itens livres, na ordem da tabela, com a quantidade de cada um.

### Tamanho do lote

- Um lote tem no máximo 30 questões. Somam-se os próximos itens livres enquanto o total não passar de 30.
- Um item com mais de 30 questões forma sozinho um lote, do tamanho do item.
- Não se divide um item entre lotes.

### Próximo lote disponível

Quando o pedido for "o próximo lote disponível":

1. `git pull`.
2. Em `ordem-revisao-geometria.md`, pegar, na ordem da tabela, os itens com "IA fazendo" = `—` e "Finalizado" = Não, aplicando o tamanho do lote acima. Itens reservados por outra IA são pulados.
3. O número do lote é o maior número da coluna Lote + 1.
4. Reservar: escrever o nome da IA em "IA fazendo" e o número em "Lote" nesses itens, commit e push (`Reserva lote X para <IA>`). Se o push der conflito, `git pull` e recalcular.
5. Informar ao usuário o lote e os itens antes de começar.
4. Terminar com a frase exata: **Lote X Terminado** (X = número do lote na coluna Lote).

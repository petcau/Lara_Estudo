# Especificação da revisão de um item de Geometria

Vale para qualquer IA (Claude Code, Codex, Antigravity, Copilot ou outra). Complementa os contratos `criador.md`, `revisor.md` e `integrador.md` e as regras de `AGENTS.md`. Foi usada nos itens 2 a 10.

Arquivos de trabalho (propostas, pareceres, linhas de base) ficam em `tmp-revisao/`, que não vai para o Git. `N` é o número do item em `ordem-revisao-geometria.md`.

## 0. Pegar o item

Siga "Como pegar um item" em `agents/README.md` antes de qualquer outra etapa.

## 1. Recorte

```
node tests/extrair-item.js N > tmp-revisao/itemN.txt
```

Cada agente lê o recorte, não os arquivos grandes inteiros. Modelo de qualidade: os blocos dos itens 4 a 10 em `guias-revisao.js` e `geometria-revisao.js`.

## 2. Criador → `tmp-revisao/itemN-proposta.js`

### Não muda
Enunciado, alternativas, gabarito, figura (`diagrama`, `visualGeometria`), classificação e explicação. O histórico do aluno depende do enunciado. Exceção só com autorização explícita do usuário (ex.: trocar uma alternativa para garantir resposta única), declarada na proposta com o campo `alternativas`.

### Produz
1. **Guias novos do Aprender**, exclusivos do item, chave `itemN` + nome em camelCase (ex.: `item11AreaLosango`). Agrupar questões que pedem o mesmo conhecimento. Não alterar nem reutilizar guias existentes. Campos:
   - `titulo`, `introducao`, `diagrama` (4 rótulos curtos das etapas);
   - `ideia` (card 1): ideia central específica; cada relação explica o que calcula, símbolos, por que funciona, quando se aplica, unidades, exemplo com valores DIFERENTES dos das questões do grupo e da microquestão, erro comum;
   - `relacao`: relação completa com operadores (`=`, `⇒`, `⇔`, `<` …);
   - `microquestao`: `{ pergunta, alternativas[4], correta (0–3), feedbackCorreto, feedbackErro }`, diferente de todas as questões do grupo, baseada no card 1, uma única correta;
   - `estrategia`;
   - `armadilha`: erro real ligado a distratores (o erro, por que parece plausível, por que está errado, o correto) ou `null`.

   Nenhum texto do guia pode conter a resposta de questão do grupo. Em questão de definição, ensinar o princípio sem escrever o nome que é a resposta.
2. **`passosResolucao` para TODAS as questões** (a manual substitui a automática). Cada passo: `{ titulo, explicacao, expressao, foco }`.
   - Atômicos: cada passo desenvolve uma ação mental ou matemática completa. Fórmula, substituição e operação ficam separadas quando reuni-las esconder parte do raciocínio; permanecem juntas quando formarem uma única ideia simples e completa.
   - Títulos específicos, nunca "Calcule", "Resolva" ou "Faça".
   - Apresentar, na ordem lógica, somente os elementos necessários à questão. Conforme o caso: o que se pede, dados, conceito, propriedade, relação ou fórmula, significado dos símbolos, substituição, operações, unidade, interpretação, verificação e conclusão.
   - Essa lista não é um modelo obrigatório de passos. Questões conceituais não devem simular todas as etapas de uma questão de cálculo, e questões complexas não devem omitir etapas apenas para reduzir a quantidade de passos.
   - Cada passo desenvolve uma ação mental ou matemática completa. Atomicidade impede operações escondidas, mas não autoriza dividir uma mesma ideia em etapas artificiais.
   - O valor da resposta só aparece no passo em que é calculado, que deve ser um dos três últimos.
   - Último passo: `final: true`, `answer` = texto EXATO da alternativa correta, `expressao` "Alternativa X — <texto>".
   - `foco` é um trecho curto presente na `expressao`, de preferência um número ou rótulo que aparece na figura.
   - `estadoVisual` só se a figura da questão tiver estados (ex.: `construcao-60-neutra`).
3. **Achados fora do escopo** (só relatar): figura ou quadro "Veja, compare e aprenda" que revele resposta, gabarito duvidoso, questões duplicadas.

### Formato
```js
module.exports = {
  guias: { itemNXxx: { titulo, introducao, diagrama, ideia, relacao, microquestao, estrategia, armadilha } },
  questoes: { "<aprenderId>": { guia: "itemNXxx", passosResolucao: [ ... ] } },  // todas as questões do item
  achados: ["..."],
};
```

### Conferir antes de entregar
Script próprio que verifique:
- o arquivo carrega e tem o mesmo número de questões do recorte;
- `answer` = alternativa ✓ e a letra da expressão final está certa;
- `foco` está contido na `expressao`;
- cada microquestão tem 4 alternativas distintas;
- não há títulos genéricos.

## 3. Revisor (outra IA ou outro agente) → `tmp-revisao/itemN-parecer.md`

Somente leitura. Refazer cada questão e cada microquestão sem confiar no gabarito e verificar:
- **Matemática:** exatamente uma correta; cada passo decorre do anterior; `answer` final correto.
- **Não revelação:** nenhum texto do guia revela resposta do grupo; a resposta só aparece nos três últimos passos.
- **Pedagogia:** fórmulas explicadas; microquestão simples e diferente; armadilha real ou omitida; passos atômicos e sem excesso.
- **Público:** linguagem adequada a alunos do Ensino Fundamental a partir do 8º ano, sem tecnicismo desnecessário e sem infantilização.
- **Suficiência:** aplicar os testes de retirada, união, separação e compreensão definidos em `revisor.md`; não avaliar frases ou resoluções por tamanho predeterminado.
- **Português.**
- **Achados:** confirmar ou descartar os do Criador.

Parecer por guia e por questão (por `aprenderId`):
- `APROVADO`;
- `APROVADO COM AJUSTES`: correção EXATA, campo e texto atual → texto novo;
- `REPROVADO`: motivo em 1–2 linhas.

Para cada questão, registrar antes do parecer:
- `Linguagem`: `ADEQUADA`, `TÉCNICA DEMAIS` ou `INFANTILIZADA`;
- `Explicação`: `INSUFICIENTE`, `SUFICIENTE` ou `EXCESSIVA`;
- `Quantidade de passos`: `INSUFICIENTE`, `SUFICIENTE` ou `EXCESSIVA`;
- `Encadeamento`: `CLARO` ou `COM LACUNAS`.

Depois vem a seção "Achados fora do escopo".

## 4. Integrador

1. `git pull` e conferir que o item continua reservado para você.
2. Copiar a proposta para `tmp-revisao/itemN-final.js` e aplicar os ajustes do parecer. Questões `REPROVADO` não entram.
3. Linha de base antes: gravar em `tmp-revisao/base-antes-N.json`, para as 280 questões (via `tests/lib/carregar.js`):
   - `storageKey`;
   - `guide(q)`;
   - `steps(q)`;
   - `pergunta`, `alternativas`, `correta`, `visualGeometria`, `diagrama`.
4. Acrescentar, sem reescrever o resto:
   - em `guias-revisao.js`: um bloco `// Item N — <tipo — conteúdo>` dentro de `Object.assign(guiasGeometriaFocados, { ... })`, com `itemNXxx: criarGuiaFocado({ ...texto literal... })`;
   - em `geometria-revisao.js`: um bloco `// Item N — ...` no objeto `revisoes`, com `"<aprenderId>": { guiaRevisado: "itemNXxx", passosResolucao: [ ...literal... ] }`, mais `alternativas` ou `diagrama` só se autorizado e aprovado.
   - Nada gerado por função em tempo de execução: o texto fica literal.
5. Subir o `?v=` de `guias-revisao.js` e `geometria-revisao.js` em `portal.html` (o segundo também em `index.html`).
6. Linha de base depois: confirmar que fora do item nada mudou e que, no item, `pergunta`, `alternativas`, `correta`, `visualGeometria`, `diagrama` e o `visual`/`quadro` do guia não mudaram (salvo exceção autorizada).
7. Testes:
   - `node tests/validar-questoes.js N` → 0 erro;
   - `node tests/validar-questoes.js` → 0 erro e avisos fora do item sem aumento;
   - `node tests/contagem-geometria.js` → 0 fora da estrutura e 0 chaves repetidas;
   - `node tests/capturas-item.js N` → 0 erro de JavaScript e 0 erro de comportamento (avanço e retorno da resolução, microquestão).
8. Entregar ao Revisor as imagens de `tests/capturas/item-N/` para a checagem visual (sobreposição, cortes, rótulos), que os scripts não fazem. Correções visuais voltam ao passo 4.
9. Com autorização do usuário (regra de `AGENTS.md`), commit (um por item) e push, seguindo "Trabalho em paralelo" em `agents/README.md`, e marcar o item como finalizado.

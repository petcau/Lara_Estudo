# Especificação de um item

Vale para qualquer IA (Claude Code, Codex, Antigravity, Copilot ou outra) e para qualquer matéria. Complementa os contratos `criador.md`, `revisor.md` e `integrador.md` e as regras de `AGENTS.md`.

Um item é um grupo de questões: na revisão, um item de `ordem-revisao.md` (por exemplo, `mat-8`); na criação, um assunto de `plano-criacao.md`. O trabalho do item é um arquivo de proposta, `propostas/<item>.json`, que fica no Git até ser publicado.

## 0. Pegar o item

Siga "Como pegar um item" em `agents/README.md` antes de qualquer outra etapa.

## 1. Recorte

```
node tests/extrair-item.js mat-8                                  # para ler: questão, Aprender e resolução
node tests/extrair-item.js mat-8 --json > propostas/mat-8.json    # revisão: o item no formato de proposta
```

Na criação, a proposta começa vazia (veja o formato abaixo) e os códigos vêm de `node firebase/novo-codigo.js`. Para ver como uma figura ou um Aprender existente está escrito, extraia uma questão parecida: `node tests/extrair-item.js <código> --json`.

## 2. Criador → `propostas/<item>.json`

### Em revisão
- Enunciado, alternativas, gabarito e figura só mudam para corrigir erro ou ambiguidade, com o motivo na entrega. Mudar o que a questão pede exige questão nova (código novo).
- Questão que não muda sai da proposta. Tudo o que fica na proposta substitui por inteiro o que está no banco.
- Um Aprender pode servir a várias questões. Ao mudar um Aprender, confira todas as questões que o usam (`validar-questoes.js --proposta` já as inclui). Se o Aprender precisa ficar diferente só para algumas, crie um Aprender novo para elas.

### Em criação
- Código de cada questão: `node firebase/novo-codigo.js questao <assunto> <quantidade>`.
- Aprender novo: `node firebase/novo-codigo.js aprender <sigla>`. Reaproveite um Aprender existente quando ele ensinar exatamente o que a questão pede.
- Assunto novo (só quando for receber questões): `node firebase/novo-codigo.js assunto <sigla>` e uma entrada em `itens`.

### Sempre
- O Aprender segue os cards de "O que o site sabe mostrar". Nenhum texto do Aprender pode conter a resposta de questão do grupo; o exemplo usa valores diferentes dos das questões e da microquestão.
- A resolução tem passos atômicos com títulos específicos (nunca "Calcule", "Resolva" ou "Faça"), na ordem lógica, só com os elementos necessários: o que se pede, dados, conceito, propriedade, relação ou fórmula, significado dos símbolos, substituição, operações, unidade, interpretação, verificação e conclusão. Essa lista não é um modelo obrigatório: questões conceituais não simulam etapas de cálculo, e questões complexas não omitem etapas para reduzir passos.
- O valor da resposta só aparece no passo em que é calculado, que deve ser um dos três últimos. O último passo tem `expressao` "Alternativa X — <texto exato da alternativa>".
- `foco` é um trecho curto presente na `expressao`, de preferência um número ou rótulo que aparece na figura.
- Achados fora do escopo (gabarito duvidoso, questão repetida, figura que revela a resposta) vão em `achados`, só para relatar.

### Conferir antes de entregar
```
node tests/validar-questoes.js --proposta propostas/<item>.json
```
Deve terminar com 0 erro. Corrija os avisos que forem do item.

## 3. Revisor 1 → `propostas/<item>.parecer.md`

Somente leitura. Lê `node tests/extrair-item.js --proposta propostas/<item>.json` (o item como ficará no banco) e refaz cada questão e cada microquestão sem confiar no gabarito:
- **Matemática:** exatamente uma correta; cada passo decorre do anterior; última expressão com a alternativa certa.
- **Não revelação:** nenhum texto do Aprender revela resposta do grupo; a resposta só aparece nos três últimos passos.
- **Pedagogia:** fórmulas explicadas; microquestão simples e diferente; armadilha real ou omitida; passos atômicos e sem excesso.
- **Público:** linguagem para alunos do Ensino Fundamental a partir do 8º ano, sem tecnicismo desnecessário e sem infantilização.
- **Suficiência:** os testes de retirada, união, separação e compreensão de `revisor.md`.
- **Português.**
- **Achados:** confirmar ou descartar os do Criador.

Por questão, antes do parecer: `Linguagem`, `Explicação`, `Quantidade de passos` e `Encadeamento` (valores em `revisor.md`). Parecer por Aprender e por questão (pelo código): `APROVADO`; `APROVADO COM AJUSTES` com a correção exata (campo, texto atual → texto novo); `REPROVADO` com o motivo em 1–2 linhas, o número da tentativa e, para questão que já está no banco, `Banco com erro: sim` ou `não` (se a versão publicada também tem o erro).

### Quando o Revisor reprova

Ninguém precisa decidir: o fluxo resolve sozinho, contando as tentativas de cada questão no parecer. O lote só segue para o Integrador quando cada questão estiver aprovada ou encerrada.

1. **1ª reprovação:** o Criador refaz a questão a partir do motivo, e ela volta ao Revisor 1.
2. **2ª reprovação:** o Criador recomeça a questão do zero, com outros números ou outro contexto, sem mudar o que ela pede (assunto, tipo e conceito), levando os dois motivos. Volta ao Revisor 1.
3. **3ª reprovação:** a questão é encerrada, sem esperar ninguém:
   - questão nova: é descartada. O assunto continua abaixo da meta em `contagem.js` e entra num próximo lote de criação;
   - questão do banco com `Banco com erro: sim`: vai para `desativar` na proposta e sai do site (o código e o histórico ficam);
   - questão do banco com `Banco com erro: não`: a versão publicada continua como está.

O relatório do lote lista as questões encerradas, com o motivo.

## 4. Integrador

1. `git pull` e conferir que o item continua reservado para você.
2. Aplicar na proposta os ajustes do parecer. Questão encerrada na 3ª reprovação sai da proposta ou vai para `desativar` (ver "Quando o Revisor reprova").
3. `node firebase/publicar.js propostas/<item>.json --simular` (no computador com o Firebase) ou conferir a lista de códigos da proposta: deve mudar só o que o item pede.
4. Testes, todos com `--proposta propostas/<item>.json`:
   - `node tests/validar-questoes.js` → 0 erro;
   - `node tests/contagem.js` → 0 fora do mapa e 0 código repetido;
   - `node tests/capturas-item.js` → 0 erro de JavaScript e 0 erro de comportamento.
5. Entregar ao Revisor as imagens de `tests/capturas/<item>/` para a checagem visual (sobreposição, cortes, rótulos), que os scripts não fazem. Correções voltam ao passo 2.

## 5. Publicação (com autorização do usuário)

1. Commit da proposta e do parecer (`Proposta <item>`) e push, seguindo "Trabalho em paralelo" em `agents/README.md`.
2. No computador com o Firebase: `git pull`, `node firebase/publicar.js propostas/<item>.json` e `git push`. O script baixa o banco, confere a proposta de novo, grava só o que muda, confere o resultado, regrava `historico/`, move a proposta e o parecer para `propostas/publicadas/` e faz o commit `Publica no banco: …`.
3. Marcar o item em `ordem-revisao.md` (Finalizado = Sim, Commit = commit da publicação) e, se o lote terminou, seguir "Ao terminar um lote" em `coordenador.md`.

## Formato da proposta

```json
{
  "titulo": "mat-8 — Cálculos — Quadriláteros",
  "autor": "Codex",
  "itens": { "mat": { "mat090": { "tipo": "assunto", "pai": "<código do conteúdo>", "ordem": 4, "nome": "Nome do assunto" } } },
  "textos": { "mat044": { "mat12345678": { "texto": "Texto-base compartilhado por várias questões" } } },
  "questoes": {
    "mat04412345": {
      "nivel": "Fácil | Médio | Difícil",
      "tipos": ["Cálculos", "Problemas"],
      "texto": "mat12345678",
      "enunciado": "…",
      "figura": { "origem": "questao", "tipo": "losango-calculo", "dados": { "diagonalMaior": "16 cm", "diagonalMenor": "12 cm" } },
      "alternativas": { "A": "…", "B": "…", "C": "…", "D": "…", "E": "…" },
      "correta": "C",
      "explicacao": "Resumo da solução em uma ou duas frases.",
      "resolucao": [
        { "titulo": "…", "explicacao": "…", "expressao": "…", "foco": "…" },
        { "titulo": "Escolha a alternativa", "explicacao": "…", "expressao": "Alternativa C — …", "foco": "…" }
      ],
      "aprender": "mat98562244"
    }
  },
  "desativar": [],
  "aprender": {
    "mat98562244": { "titulo": "…", "materia": "mat", "assunto": "mat044", "cards": [ "… veja abaixo …" ] }
  },
  "achados": ["…"]
}
```

- `itens`, `textos`, `aprender` e `achados` só aparecem quando usados. `texto` e `figura` são opcionais na questão.
- Nunca escreva os campos de controle (`status`, `versao`, `editadaPor`, `atualizadaEm`, `chavesAntigas`): o publicador cuida deles.
- Passo da resolução pode ter também `rotuloFigura` e `estadoVisual` (este só para figuras com estados, como `construcao-60-neutra`).

## O que o site sabe mostrar

### Cards do Aprender, nesta ordem

| Card | Campos | Obrigatório |
|---|---|---|
| `{ "id": "c1", "tipo": "texto", "papel": "ideia" }` | `titulo`, `texto`, `destaque` (a relação completa, com `=`), `apoio.figura` opcional (`{ "origem": "modelo", "tipo": … }`) | Sim |
| `{ "id": "c2", "tipo": "questao", "papel": "pratica" }` | `titulo`, `pergunta`, `alternativas` (A–D), `correta` (letra), `feedbackCorreto`, `feedbackErro` | Sim |
| `{ "id": "c3", "tipo": "esquema", "papel": "explicacao", "modelo": "etapas" }` | `titulo` ("Caminho do raciocínio"), `texto`, `itens` (4 × `{ "titulo" }`) | Sim |
| `{ "id": "c4", "tipo": "texto", "papel": "explicacao" }` | `titulo`, `texto` (a estratégia) | Sim |
| `{ "id": "c5", "tipo": "esquema", "papel": "explicacao", "modelo": "comparacao" }` | `titulo` ("Quadro de consulta"), `itens` (`{ "titulo", "texto", "exemplo" }`) | Não |
| `{ "id": "c6", "tipo": "texto", "papel": "armadilha" }` | `titulo`, `texto` | Só com erro real |

Os outros tipos de card previstos no banco (imagem, vídeo, áudio etc.) ainda não aparecem no site.

### Figuras

A figura é desenhada por código em `script.js`, pelo `tipo`. Use só tipos existentes e copie os campos de `dados` de uma questão que já usa o mesmo tipo.

- Figura da questão (`"origem": "questao"`): `angulo-inicial-neutro`, `angulo-interno-externo`, `area-composta-calculo`, `baricentro`, `bissetriz`, `bloco`, `circulo-calculo`, `circulo-quadrado`, `circuncentro-raios`, `construcao-60-neutra`, `construcao-perpendicular-neutra`, `cubo`, `equilatero-circunferencias`, `hexagono-inscrito`, `incentro-distancias`, `losango-calculo`, `mediana`, `mediatriz`, `paralelogramo`, `paralelogramo-diagonais-calculo`, `paralelogramo-lados-calculo`, `paralelogramo-simples`, `poligono-calculo`, `poligono-central-interno`, `quadrado`, `quadrado-diagonal`, `quadrilatero-angulos-calculo`, `quadrilatero-quatro-angulos`, `recipiente-capacidade`, `reservatorio`, `retangulo`, `retangulo-diagonais`, `retangulo-triangulo`, `segmentos-degenerados`, `trapezio-angulos`, `trapezio-calculo`, `triangulo-altura`, `triangulo-angulos-calculo`, `triangulo-area`, `triangulo-externo`, `triangulo-isosceles`, `triangulo-lados-calculo`, `triangulo-tres-externos`, `triangulos-congruentes`, `triangulos-retangulos-congruentes`.
- Figura de modelo (`"origem": "modelo"`, sem `dados`): `losango`, `mediatriz`, `poligono-angulos`, `poligono-convexidade`, `poligono-diagonais`, `poligono-regular`, `poligonos-nomes`, `quadrilatero-angulos`, `quadrilatero-area`, `quadrilateros-tipos`, `trapezio`, `triangulo-angulos`, `triangulo-area`, `triangulo-baricentro`, `triangulo-centros`, `triangulo-classificacao`, `triangulo-congruencia`, `triangulo-externo`, `triangulo-isosceles`, `triangulo-segmentos`.

Quando nenhum tipo serve (por exemplo, nos assuntos ainda vazios), o Criador descreve a figura necessária e o Coordenador abre uma tarefa de código: o tipo novo é programado em `script.js`, testado e publicado no site antes da proposta que o usa.

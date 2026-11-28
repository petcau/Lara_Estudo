# Decola ENEM — instruções para agentes

## Objetivo

Produzir questões educacionais corretas, claras e testadas, mantendo coerência entre enunciado, alternativas, gabarito, conteúdo **Aprender**, resolução e figura.

## Regras obrigatórias

- Não alterar layout, estilos ou decisões de design sem solicitação explícita. O design do site é tratado separadamente.
- Não alterar questões existentes fora do escopo solicitado.
- Não realizar commit, push, publicação ou mudança externa sem autorização explícita.
- Toda afirmação matemática deve ser verificável e correta.
- Questões que dependem de construção, posição ou medidas geométricas devem ter figura suficiente para resolvê-las.
- A figura deve representar exatamente os dados do enunciado e usar marcações matemáticas corretas.
- O conteúdo **Aprender** deve ensinar especificamente o conhecimento necessário para a questão, sem revelar sua resposta.
- A resolução deve ser autossuficiente: retomar conceitos, propriedades, teoremas e fórmulas, justificar sua aplicação, calcular passo a passo e verificar o resultado.
- Um agente não pode aprovar o próprio trabalho como revisão final.
- Somente o agente Integrador pode editar arquivos da aplicação durante um fluxo multiagente.
- Agentes revisores trabalham em modo somente leitura e entregam evidências objetivas.

## Orquestração

Quando o usuário solicitar uso de agentes para conteúdo educacional, o Coordenador deve consultar `agents/README.md` e os contratos aplicáveis em `agents/`.

Fluxo padrão:

1. Coordenador define escopo e critérios.
2. Criadores produzem questão, figura, Aprender e resolução.
3. Revisores matemático, pedagógico e visual auditam independentemente.
4. Integrador aplica somente itens aprovados.
5. Agente de Testes verifica cada questão afetada.
6. Coordenador apresenta evidências e encerra sem commit ou push, salvo autorização.

Evite agentes editando o mesmo arquivo em paralelo. Quando houver dependência entre tarefas, execute-as sequencialmente.

## Contratos dos agentes

- `agents/coordenador.md`
- `agents/criador-questoes.md`
- `agents/criador-figuras.md`
- `agents/aprender.md`
- `agents/resolucao.md`
- `agents/revisor-matematico.md`
- `agents/revisor-pedagogico.md`
- `agents/auditor-visual.md`
- `agents/testes.md`
- `agents/integrador.md`

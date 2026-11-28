/* Decola ENEM — cálculo passo a passo.
   Lê uma conta escrita na explicação (ex.: "3x + 2 = 20" ou "A = 12 × 5 ÷ 2 = 30 cm²")
   e gera cada operação separadamente. Todo resultado é conferido com o valor da
   explicação; se não bater, devolve null e a resolução usa o texto original. */
(() => {
  const VARIABLES = new Set(["x", "n", "h", "b", "r", "y"]);
  const EPS = 1e-6;

  /* ---------- Números ---------- */
  function parseNumber(text) {
    let clean = text.replace(/\.(?=\d{3}(?!\d))/g, "").replace(",", ".");
    return Number(clean);
  }
  function fmt(value) {
    const rounded = Math.round(value * 100) / 100;
    return rounded.toLocaleString("pt-BR", { maximumFractionDigits: 2 });
  }

  /* ---------- Leitura da expressão ---------- */
  function tokenize(source) {
    const text = source
      .replace(/(\d)\s*(cm²|cm³|dm³|m²|m³|cm|dm|m|L)(?![a-zA-Zà-ú])/g, "$1")
      .trim();
    const tokens = [];
    let i = 0;
    while (i < text.length) {
      const ch = text[i];
      if (/\s/.test(ch)) { i += 1; continue; }
      const number = text.slice(i).match(/^\d+(?:[.,]\d+)*/);
      if (number) {
        i += number[0].length;
        const degree = text[i] === "°";
        if (degree) i += 1;
        tokens.push({ t: "num", v: parseNumber(number[0]), deg: degree });
        continue;
      }
      if (ch === "°") { i += 1; continue; }
      if (ch === "²" || ch === "³") { tokens.push({ t: "pow", v: ch === "²" ? 2 : 3 }); i += 1; continue; }
      if ("+−-×·*÷/".includes(ch)) {
        const op = ch === "−" || ch === "-" ? "-" : ch === "+" ? "+" : "×·*".includes(ch) ? "*" : "/";
        tokens.push({ t: "op", v: op }); i += 1; continue;
      }
      if (ch === "(" || ch === ")") { tokens.push({ t: ch }); i += 1; continue; }
      const word = text.slice(i).match(/^[A-Za-zÀ-ú]+/);
      if (word) {
        if (word[0].length === 1 && VARIABLES.has(word[0])) { tokens.push({ t: "var", v: word[0] }); i += 1; continue; }
        return null;
      }
      return null;
    }
    return tokens;
  }

  function parse(source) {
    const tokens = tokenize(source);
    if (!tokens || !tokens.length) return null;
    let pos = 0;
    const peek = () => tokens[pos];
    const next = () => tokens[pos++];
    function primary() {
      const token = next();
      if (!token) throw new Error("fim");
      if (token.t === "num") return token.deg ? { k: "num", v: token.v, deg: true } : { k: "num", v: token.v };
      if (token.t === "var") return { k: "var", v: token.v };
      if (token.t === "(") {
        const inner = expr();
        if (!peek() || peek().t !== ")") throw new Error("parêntese");
        next();
        return { ...inner, paren: true };
      }
      if (token.t === "op" && token.v === "-") return { k: "neg", a: factor() };
      throw new Error("token");
    }
    function factor() {
      let node = primary();
      while (peek() && peek().t === "pow") node = { k: "pow", a: node, e: next().v };
      return node;
    }
    function term() {
      let node = factor();
      for (;;) {
        const token = peek();
        if (token && token.t === "op" && (token.v === "*" || token.v === "/")) {
          next();
          node = { k: "bin", op: token.v, a: node, b: factor() };
        } else if (token && (token.t === "var" || token.t === "(") ) {
          node = { k: "bin", op: "*", a: node, b: factor(), implicit: true };
        } else break;
      }
      return node;
    }
    function expr() {
      let node = term();
      while (peek() && peek().t === "op" && (peek().v === "+" || peek().v === "-")) {
        const op = next().v;
        node = { k: "bin", op, a: node, b: term() };
      }
      return node;
    }
    try {
      const tree = expr();
      return pos === tokens.length ? tree : null;
    } catch {
      return null;
    }
  }

  const hasVar = (node) => node && (node.k === "var" || (node.a && hasVar(node.a)) || (node.b && hasVar(node.b)));
  const hasParen = (node) => node && (node.paren || (node.a && hasParen(node.a)) || (node.b && hasParen(node.b)));
  const varsOf = (node, set = new Set()) => {
    if (!node) return set;
    if (node.k === "var") set.add(node.v);
    varsOf(node.a, set); varsOf(node.b, set);
    return set;
  };
  const countOps = (node) => (!node ? 0 : (node.k === "bin" || node.k === "pow" ? 1 : 0) + countOps(node.a) + countOps(node.b));

  /* ---------- Escrita da expressão ---------- */
  const PREC = { "+": 1, "-": 1, "*": 2, "/": 2 };
  // Escreve a expressão mantendo os parênteses do texto original e os exigidos pela precedência.
  function show(node, deg = false, parentPrec = 0, isRight = false, parentOp = null) {
    if (node.k === "num") return deg || node.deg ? `${fmt(node.v)}°` : fmt(node.v);
    if (node.k === "var") return node.v;
    if (node.k === "neg") return `−${show(node.a, deg, 3)}`;
    if (node.k === "pow") return `${show(node.a, false, 4)}${node.e === 2 ? "²" : "³"}`;
    const prec = PREC[node.op];
    const multiplicative = node.op === "*" || node.op === "/";
    const childDeg = deg && !multiplicative;
    let out;
    if (node.op === "*" && node.a.k === "num" && (node.b.k === "var" || (node.b.k === "pow" && node.b.a.k === "var"))) {
      out = `${fmt(node.a.v)}${show(node.b, false, 3)}`;
    } else {
      const symbol = { "+": "+", "-": "−", "*": "×", "/": "÷" }[node.op];
      // Grau só no ângulo: em "180° ÷ 6" fica no dividendo; em "3 × 180°", no fator que é o ângulo.
      const leftDeg = multiplicative ? deg && node.op === "/" : childDeg;
      const rightDeg = multiplicative ? deg && node.op === "*" : childDeg;
      out = `${show(node.a, leftDeg, prec, false, node.op)} ${symbol} ${show(node.b, rightDeg, prec, true, node.op)}`;
    }
    const needs = Boolean(node.paren) || prec < parentPrec
      || (isRight && prec === parentPrec && (parentOp === "-" || parentOp === "/"));
    return needs ? `(${out})` : out;
  }

  /* ---------- Conta numérica, uma operação por vez ---------- */
  function valueOf(node) {
    if (node.k === "num") return node.v;
    if (node.k === "neg") return -valueOf(node.a);
    if (node.k === "pow") return valueOf(node.a) ** node.e;
    const a = valueOf(node.a); const b = valueOf(node.b);
    return node.op === "+" ? a + b : node.op === "-" ? a - b : node.op === "*" ? a * b : a / b;
  }
  function reduceOnce(node, insideParen = false) {
    // Reduz a operação mais interna e mais à esquerda cujos operandos já são números.
    if (node.k === "num" || node.k === "var") return null;
    const inParen = insideParen || Boolean(node.paren);
    for (const key of ["a", "b"]) {
      if (node[key] && node[key].k !== "num") {
        const inner = reduceOnce(node[key], inParen);
        if (inner) return { node: { ...node, [key]: inner.node }, info: inner.info };
      }
    }
    if ((node.a && node.a.k !== "num") || (node.b && node.b.k !== "num")) return null;
    const result = valueOf(node);
    const info = { kind: node.k === "pow" ? "pow" : node.op, inParen, text: `${show({ ...node, paren: false })} = ${fmt(result)}` };
    return { node: { k: "num", v: result }, info };
  }
  function describe(info) {
    if (info.inParen) return `Resolva primeiro os parênteses: ${info.text}.`;
    if (info.kind === "pow") return `Calcule a potência: ${info.text}.`;
    if (info.kind === "*") return `Faça a multiplicação: ${info.text}.`;
    if (info.kind === "/") return `Faça a divisão: ${info.text}.`;
    if (info.kind === "+") return `Faça a adição: ${info.text}.`;
    return `Faça a subtração: ${info.text}.`;
  }
  function arithmeticSteps(node, deg) {
    const out = [];
    let current = node;
    let guard = 0;
    while (current.k !== "num" && guard < 20) {
      const step = reduceOnce(current);
      if (!step) return null;
      out.push({ narrative: describe(step.info), expr: show(step.node, deg) });
      current = step.node;
      guard += 1;
    }
    return { steps: out, value: current.k === "num" ? current.v : NaN };
  }

  /* ---------- Equação do 1º grau, um passo por operação ---------- */
  function linear(node, v) {
    if (node.k === "num") return { a: 0, b: node.v };
    if (node.k === "var") return node.v === v ? { a: 1, b: 0 } : null;
    if (node.k === "neg") { const x = linear(node.a, v); return x && { a: -x.a, b: -x.b }; }
    if (node.k === "pow") return hasVar(node) ? null : { a: 0, b: valueOf(node) };
    const L = linear(node.a, v); const R = linear(node.b, v);
    if (!L || !R) return null;
    if (node.op === "+") return { a: L.a + R.a, b: L.b + R.b };
    if (node.op === "-") return { a: L.a - R.a, b: L.b - R.b };
    if (node.op === "*") {
      if (Math.abs(L.a) > EPS && Math.abs(R.a) > EPS) return null;
      return Math.abs(L.a) > EPS ? { a: L.a * R.b, b: L.b * R.b } : { a: R.a * L.b, b: R.b * L.b };
    }
    if (Math.abs(R.a) > EPS || Math.abs(R.b) < EPS) return null;
    return { a: L.a / R.b, b: L.b / R.b };
  }
  function showLinear({ a, b }, v, deg) {
    const unit = deg ? "°" : "";
    const coef = Math.abs(a - 1) < EPS ? v : Math.abs(a + 1) < EPS ? `−${v}` : `${fmt(a)}${v}`;
    if (Math.abs(a) < EPS) return `${fmt(b)}${unit}`;
    if (Math.abs(b) < EPS) return coef;
    return `${coef} ${b > 0 ? "+" : "−"} ${fmt(Math.abs(b))}${unit}`;
  }
  const countVarTerms = (node, v) => (!node ? 0 : node.k === "var" && node.v === v ? 1 : countVarTerms(node.a, v) + countVarTerms(node.b, v));

  function solveLinear(leftNode, rightNode, v, deg) {
    const out = [];
    let L = leftNode; let R = rightNode;
    if (!hasVar(L) && hasVar(R)) {
      [L, R] = [R, L];
      out.push({ narrative: "Inverta os lados, deixando a incógnita à esquerda:", expr: `${show(L, deg)} = ${show(R, deg)}` });
    }
    // Divisão pelo número: multiplique os dois lados.
    if (L.k === "bin" && L.op === "/" && L.b.k === "num" && !hasVar(R)) {
      const k = L.b.v; const before = valueOf(R);
      L = { ...L.a, paren: false };
      R = { k: "num", v: before * k };
      out.push({ narrative: `Multiplique os dois lados por ${fmt(k)} (${fmt(before)} × ${fmt(k)} = ${fmt(before * k)}):`, expr: `${show(L, deg)} = ${show(R, deg)}` });
    }
    // Número multiplicando um parêntese com a incógnita: divida os dois lados.
    if (L.k === "bin" && L.op === "*" && !hasVar(R)) {
      const [num, other] = L.a.k === "num" ? [L.a, L.b] : L.b.k === "num" ? [L.b, L.a] : [null, null];
      if (num && other && other.paren && hasVar(other)) {
        const before = valueOf(R);
        L = { ...other, paren: false };
        R = { k: "num", v: before / num.v };
        out.push({ narrative: `Divida os dois lados por ${fmt(num.v)} (${fmt(before)} ÷ ${fmt(num.v)} = ${fmt(before / num.v)}):`, expr: `${show(L, deg)} = ${show(R, deg)}` });
      }
    }
    const lin = { L: linear(L, v), R: linear(R, v) };
    if (!lin.L || !lin.R) return null;
    const simpleL = showLinear(lin.L, v, deg); const simpleR = showLinear(lin.R, v, deg);
    if (simpleL !== show(L, deg) || simpleR !== show(R, deg)) {
      const narrative = hasParen(L) || hasParen(R)
        ? "Elimine os parênteses e junte os termos semelhantes:"
        : countVarTerms(L, v) + countVarTerms(R, v) > 1 ? `Junte os termos com ${v}:` : "Simplifique:";
      out.push({ narrative, expr: `${simpleL} = ${simpleR}` });
    }
    let { a: aL, b: bL } = lin.L; const { a: aR, b: bR } = lin.R;
    const unit = deg ? "°" : "";
    let coefficient = aL - aR;
    if (Math.abs(coefficient) < EPS) return null;
    if (Math.abs(aR) > EPS) {
      const leftText = `${showLinear({ a: aL, b: 0 }, v)} ${aR > 0 ? "−" : "+"} ${showLinear({ a: Math.abs(aR), b: 0 }, v)}`;
      const rightText = Math.abs(bL) < EPS ? `${fmt(bR)}${unit}` : `${fmt(bR)}${unit} ${bL > 0 ? "−" : "+"} ${fmt(Math.abs(bL))}${unit}`;
      out.push({ narrative: `Passe os termos com ${v} para a esquerda e os números para a direita:`, expr: `${leftText} = ${rightText}` });
      out.push({ narrative: "Calcule cada lado:", expr: `${showLinear({ a: coefficient, b: 0 }, v)} = ${fmt(bR - bL)}${unit}` });
    } else if (Math.abs(bL) > EPS) {
      const narrative = bL > 0 ? `Subtraia ${fmt(bL)} dos dois lados:` : `Some ${fmt(Math.abs(bL))} aos dois lados:`;
      out.push({ narrative, expr: `${showLinear({ a: aL, b: 0 }, v)} = ${fmt(bR)}${unit} ${bL > 0 ? "−" : "+"} ${fmt(Math.abs(bL))}${unit}` });
      out.push({ narrative: "Calcule:", expr: `${showLinear({ a: aL, b: 0 }, v)} = ${fmt(bR - bL)}${unit}` });
    }
    const total = bR - bL;
    const value = total / coefficient;
    if (Math.abs(coefficient - 1) > EPS) {
      out.push({ narrative: `Divida os dois lados por ${fmt(coefficient)}:`, expr: `${v} = ${fmt(total)}${unit} ÷ ${fmt(coefficient)}` });
      out.push({ narrative: "Calcule:", expr: `${v} = ${fmt(value)}${unit}` });
    }
    return { steps: out, value };
  }

  /* ---------- Entrada principal ---------- */
  const isLabel = (text) => /^(?:[A-Z]{1,2}|[a-z]|Ângulo|Área)$/.test(text.trim());
  function lastNumber(text) {
    const all = String(text).match(/\d+(?:[.,]\d+)*/g);
    return all ? parseNumber(all[all.length - 1]) : NaN;
  }
  const near = (a, b) => Math.abs(a - b) <= 0.01;
  // Remove palavras iniciais até o começo da conta ("o total é 10 × 3 ÷ 2" → "10 × 3 ÷ 2").
  function trimToMath(segment) {
    const words = segment.trim().split(/\s+/);
    const start = words.findIndex((word, index) => /^[(\d]/.test(word)
      || /^[A-Za-z]{1,3}\(/.test(word)
      || (/^[A-Za-z]{1,3}$/.test(word) && /^[=+−×÷·\-]$/.test(words[index + 1] || "")));
    return start < 0 ? "" : words.slice(start).join(" ");
  }

  // Tenta transformar uma única igualdade em passos.
  function expandCore(core, solved, narrative) {
    const deg = core.includes("°");
    const parts = core.split(/\s=\s/).map((part) => part.trim());
    if (parts.length < 2) return null;

    // Equação com uma incógnita ("84 = b × 12 ÷ 2 = 6b" usa os dois primeiros membros).
    if (parts.length === 2 || /\b[xnhbry]\b|\d[xnhbry]\b/.test(core)) {
      const left = parse(parts[0]); const right = parse(parts[1]);
      if (left && right) {
        const vars = new Set([...varsOf(left), ...varsOf(right)]);
        if (vars.size === 1) {
          const v = [...vars][0];
          const loneLeft = left.k === "var" && !hasVar(right);
          if (solved[v] !== undefined) {
            // Frase que só repete um passo da equação já resolvida ("Então n − 2 = 7") não gera passos.
            const restating = !narrative || /^(então|logo|assim|portanto|resolvendo|multiplicando|dividindo)/i.test(narrative.trim());
            if (loneLeft || restating) return { skip: true };
            if (!hasVar(right) && linear(left, v)) {
              const lin = linear(left, v);
              const value = lin.a * solved[v] + lin.b;
              if (!near(value, valueOf(right))) return { skip: true };
              const constant = Math.abs(lin.b) > EPS ? ` ${lin.b > 0 ? "+" : "−"} ${fmt(Math.abs(lin.b))}` : "";
              const substitution = `${show(left)} = ${Math.abs(lin.a - 1) < EPS ? "" : `${fmt(lin.a)} × `}${fmt(solved[v])}${deg ? "°" : ""}${constant}`;
              return { steps: [
                { narrative: `Substitua ${v} = ${fmt(solved[v])}${deg ? "°" : ""}:`, expr: substitution },
                { narrative: "Calcule:", expr: `${show(left)} = ${fmt(value)}${deg ? "°" : ""}` },
              ] };
            }
            return { skip: true };
          }
          if (!loneLeft) {
            const result = solveLinear(left, right, v, deg);
            if (!result) return null;
            const lastPart = parts.length > 2 ? parse(parts[parts.length - 1]) : null;
            if (lastPart && !hasVar(lastPart) && !near(result.value, lastNumber(parts[parts.length - 1]))) return null;
            return { steps: result.steps, solved: { v, value: result.value }, value: result.value, deg, start: `${show(left, deg)} = ${show(right, deg)}` };
          }
          // Incógnita sozinha à esquerda e conta numérica à direita: calcule a conta.
          if (countOps(right) >= 1) {
            const result = arithmeticSteps(right, deg);
            if (!result) return null;
            const finalPart = parts.length > 2 ? parts[parts.length - 1] : null;
            if (finalPart && !near(result.value, lastNumber(finalPart))) return null;
            const steps = result.steps.map((step) => ({ narrative: step.narrative, expr: `${v} = ${step.expr}` }));
            if (finalPart) steps[steps.length - 1].expr = `${v} = ${finalPart}`;
            return { steps, start: `${v} = ${show(right, deg)}`, solved: { v, value: result.value }, value: result.value, deg, arithmetic: true };
          }
          return null;
        }
      }
    }

    // Cadeia "rótulo = fórmula = conta = … = resultado (= conversão)".
    const label = isLabel(parts[0]) ? parts[0] : null;
    const body = label ? parts.slice(1) : parts;
    const formulas = [];
    let numeric = null;
    let numericIndex = -1;
    body.forEach((part, index) => {
      if (numeric) return;
      const node = parse(part);
      if (node && !hasVar(node) && countOps(node) >= 1) { numeric = node; numericIndex = index; return; }
      if (!node || hasVar(node)) formulas.push(part);
    });
    if (!numeric) return null;
    const result = arithmeticSteps(numeric, deg);
    if (!result || !result.steps.length) return null;
    // Confere com o membro seguinte que traz o resultado; os intermediários da explicação são refeitos aqui.
    const later = body.slice(numericIndex + 1);
    const resultIndex = later.findIndex((part) => near(lastNumber(part), result.value));
    if (later.length && resultIndex < 0) return null;
    const resultText = resultIndex >= 0 ? later[resultIndex] : null;
    const conversions = resultIndex >= 0 ? later.slice(resultIndex + 1) : [];
    const prefix = label ? `${label} = ` : "";
    const steps = result.steps.map((step, index) => {
      const last = index === result.steps.length - 1;
      const value = last && resultText ? resultText : step.expr;
      return {
        narrative: step.narrative,
        expr: label ? `${prefix}${value}` : `${index === 0 ? show(numeric, deg) : result.steps[index - 1].expr} = ${value}`,
      };
    });
    let previous = resultText || result.steps[result.steps.length - 1].expr;
    conversions.forEach((conversion) => {
      steps.push({ narrative: "Converta a unidade:", expr: `${prefix}${previous} = ${conversion}` });
      previous = conversion;
    });
    const intro = [];
    formulas.forEach((formula) => intro.push({ narrative: "Escreva a fórmula:", expr: `${prefix}${formula}` }));
    if (label) intro.push({ narrative: "Substitua os valores:", expr: `${prefix}${show(numeric, deg)}` });
    return { steps: [...intro, ...steps], value: result.value, deg };
  }

  // Frases que continuam a conta em palavras: "dividindo por 2, x = 70°", "Multiplicando por 1.000: 22.500 L",
  // "75% de 20 L é 15 L", "Total: 72 m²". Recebe o último resultado e os resultados parciais.
  const quantity = (text) => {
    const match = String(text).match(/([\d.,]+\s*(?:°|cm²|cm³|dm³|m²|m³|cm|m|L)?)\s*\.?$/);
    return match ? match[1].trim() : null;
  };
  function followUp(text, context = {}) {
    const clean = String(text).trim();
    const unitOf = (value) => (context.deg ? `${fmt(value)}°` : fmt(value));
    const operation = clean.match(/^(?:depois,?\s*)?(dividindo|multiplicando)\s+(?:o resultado\s+)?por\s+([\d.,]+)/i);
    if (operation && Number.isFinite(context.last)) {
      const factor = parseNumber(operation[2]);
      const divide = /^d/i.test(operation[1]);
      const value = divide ? context.last / factor : context.last * factor;
      const finalText = quantity(clean);
      if (finalText && !near(lastNumber(finalText), value)) return null;
      return { value, steps: [{
        narrative: divide ? `Divida por ${fmt(factor)}:` : `Multiplique por ${fmt(factor)}:`,
        expr: `${unitOf(context.last)} ${divide ? "÷" : "×"} ${fmt(factor)} = ${finalText || unitOf(value)}`,
      }] };
    }
    const percent = clean.match(/([\d.,]+)%\s+de\s+([\d.,]+)\s*(?:°|cm²|cm³|m²|m³|cm|m|L)?\s*(?:=|é)\s*(.+)$/i);
    if (percent) {
      const rate = parseNumber(percent[1]) / 100;
      const base = parseNumber(percent[2]);
      const value = rate * base;
      if (!near(lastNumber(percent[3]), value)) return null;
      return { value, steps: [
        { narrative: "Escreva a porcentagem como número decimal:", expr: `${percent[1]}% = ${fmt(rate)}` },
        { narrative: `Faça a multiplicação: ${fmt(rate)} × ${fmt(base)} = ${fmt(value)}.`, expr: `${fmt(rate)} × ${fmt(base)} = ${percent[3].trim()}` },
      ] };
    }
    const total = clean.match(/^total:?\s*([\d.,]+.*)$/i);
    if (total && Array.isArray(context.values) && context.values.length >= 2) {
      const sum = context.values.reduce((acc, value) => acc + value, 0);
      if (!near(sum, lastNumber(total[1]))) return null;
      return { value: sum, steps: [{
        narrative: "Some as partes:",
        expr: `${context.values.map((value) => fmt(value)).join(" + ")} = ${total[1].trim()}`,
      }] };
    }
    return null;
  }

  // Devolve { steps: [{narrative, expr}], start?, solved? } | { skip: true } | null
  function expandMath(expression, solved = {}, narrative = "") {
    const segments = expression.split(/,\s+|;\s*|\s+e\s+/).map((segment) => segment.trim()).filter(Boolean);
    for (let index = 0; index < segments.length; index += 1) {
      const raw = segments[index].replace(/^(se|como|então|portanto|logo|temos|isto é)\s+/i, "");
      const math = index === 0 && raw === segments[0] ? segments[0] : trimToMath(raw);
      if (!math || !math.includes("=")) continue;
      const result = expandCore(math, solved, index === 0 ? narrative : "");
      if (!result) continue;
      if (result.skip) return result;
      // Contexto antes da conta ("Como R = 2r, temos 8 = 2r") vira o primeiro passo.
      const context = segments.slice(0, index).join(", ").replace(/^(se|como)\s+/i, "");
      if (context) {
        const startStep = result.start
          ? [{ narrative: result.solved && !result.arithmetic ? "Monte a equação:" : "Calcule:", expr: result.start }]
          : [];
        result.steps = [{ narrative: "Use a relação:", expr: context }, ...startStep, ...result.steps];
        delete result.start;
      }
      // Resto da frase com conta própria ("dividindo por 2, x = 70°") vira passos seguintes.
      const rest = segments.slice(index + 1).join(", ");
      if (rest && !result.solved) {
        const tail = expandMath(rest, solved, "");
        if (tail && tail.steps) {
          if (tail.start) result.steps.push({ narrative: "Calcule:", expr: tail.start });
          result.steps.push(...tail.steps);
        } else if (!tail || !tail.skip) {
          const next = followUp(rest, { last: result.value, deg: result.deg });
          if (next) { result.steps.push(...next.steps); result.value = next.value; }
          else result.steps.push({ narrative: "Depois:", expr: rest });
        }
      }
      return result;
    }
    return null;
  }

  window.decolaCalculo = { expandMath, followUp, parse, arithmeticSteps };
})();

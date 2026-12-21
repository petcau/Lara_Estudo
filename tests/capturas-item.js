// Abre cada questão de um item no navegador e:
// 1. tira capturas em 390, 1024 e 1500 px: questão, Aprender e último passo da resolução;
// 2. verifica sozinho, sem imagem (na primeira largura):
//    - resolução: avança até o fim, volta até o início e confere que cada passo restaura
//      exatamente o estado anterior (título, texto, contas, figura, contador), e que a figura
//      não mostra a resposta antes do último passo;
//    - microquestão: erro → feedback de erro e "Tentar novamente"; nova tentativa reinicia;
//      acerto → feedback de acerto; nada gravado no navegador; reabrir o Aprender reinicia.
// As imagens NÃO verificam sobreposição nem posição: o Revisor precisa olhá-las.
// Uso:
//   node tests/capturas-item.js mat-3              → item 3 de Matemática, imagens em tests/capturas/item-mat-3/
//   node tests/capturas-item.js --proposta <arquivo> → as questões da proposta, imagens em tests/capturas/<nome da proposta>/
//   node tests/capturas-item.js <código>           → uma questão
//   node tests/capturas-item.js mat-3 --larguras 390,1500
//   node tests/capturas-item.js mat-3 --todos-passos   → também uma imagem por passo da resolução
//   node tests/capturas-item.js mat-3 --microquestao   → também imagens da microquestão (erro e acerto)
// Requer Google Chrome. Outro caminho: variável de ambiente CHROME.
const fs = require("fs");
const path = require("path");
const http = require("http");
const { spawn } = require("child_process");
const { pathToFileURL } = require("url");
const { load, select, root, propostaDosArgumentos } = require("./lib/carregar.js");
// Primeiro argumento que não é opção nem valor de opção.
const alvoDosArgumentos = (args) => args.find((arg, index) => !arg.startsWith("--") && !["--proposta", "--larguras"].includes(args[index - 1]));

const args = process.argv.slice(2);
const arquivoProposta = propostaDosArgumentos(args);
const target = alvoDosArgumentos(args) || (arquivoProposta ? "proposta" : undefined);
if (!target) {
  console.log("Uso: node tests/capturas-item.js <item ou código> [--proposta <arquivo>] [--larguras 390,1024,1500]");
  process.exit(1);
}
const withAllSteps = args.includes("--todos-passos");
const withMicroShots = args.includes("--microquestao");
const widthsArg = args[args.indexOf("--larguras") + 1];
const widths = args.includes("--larguras") ? widthsArg.split(",").map(Number) : [390, 1024, 1500];
const data = load({ proposta: arquivoProposta });
const { titulo, questoes } = select(data, target);
const outDir = path.join(__dirname, "capturas", target === "proposta" ? path.basename(arquivoProposta, ".json") : /^([a-z]{3}-)?\d+$/.test(target) ? `item-${target}` : "questao");
fs.mkdirSync(outDir, { recursive: true });

const chrome = process.env.CHROME || [
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
].find((file) => fs.existsSync(file));
if (!chrome) {
  console.log("Chrome não encontrado. Defina a variável CHROME com o caminho do executável.");
  process.exit(1);
}

const port = 9400 + Math.floor(Math.random() * 400);
const profile = fs.mkdtempSync(path.join(require("os").tmpdir(), "decola-capturas-"));
const browser = spawn(chrome, ["--headless=new", `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, "--no-first-run", "--allow-file-access-from-files", "about:blank"], { stdio: "ignore" });
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const getJson = (url) => new Promise((resolve, reject) => http.get(url, (response) => {
  let body = "";
  response.on("data", (chunk) => (body += chunk));
  response.on("end", () => resolve(JSON.parse(body)));
}).on("error", reject));

(async () => {
  let targets;
  for (let attempt = 0; attempt < 50 && !targets; attempt += 1) {
    try { targets = await getJson(`http://127.0.0.1:${port}/json`); } catch { await wait(200); }
  }
  const ws = new WebSocket(targets.find((item) => item.type === "page").webSocketDebuggerUrl);
  await new Promise((resolve) => ws.addEventListener("open", resolve, { once: true }));
  let id = 0;
  const pending = new Map();
  const jsErrors = [];
  ws.addEventListener("message", (event) => {
    const message = JSON.parse(event.data);
    if (message.method === "Runtime.exceptionThrown") jsErrors.push(message.params.exceptionDetails.exception?.description || message.params.exceptionDetails.text);
    if (message.id && pending.has(message.id)) { pending.get(message.id)(message); pending.delete(message.id); }
  });
  const send = (method, params = {}) => new Promise((resolve) => { const n = ++id; pending.set(n, resolve); ws.send(JSON.stringify({ id: n, method, params })); });
  const evaluate = async (expression) => {
    const result = await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
    if (result.result.exceptionDetails) {
      const details = result.result.exceptionDetails;
      throw new Error(details.exception?.description || JSON.stringify(details));
    }
    return result.result.result.value;
  };
  const shot = async (file, width, fullPage = true, selector = null) => {
    await wait(350);
    const captureBox = selector ? await evaluate(`(() => {
      const card = document.querySelector(${JSON.stringify(selector)}).closest(".learn-sections article");
      const rect = card.getBoundingClientRect();
      return { y: Math.max(0, window.scrollY + rect.top - 80), height: Math.ceil(rect.height + 100) };
    })()`) : null;
    const height = fullPage
      ? Math.min(await evaluate("Math.max(document.documentElement.scrollHeight, innerHeight)"), 6000)
      : captureBox ? captureBox.height : await evaluate("innerHeight");
    const y = fullPage ? 0 : captureBox ? captureBox.y : await evaluate("window.scrollY || document.documentElement.scrollTop");
    const image = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true, clip: { x: 0, y, width, height, scale: 1 } });
    fs.writeFileSync(path.join(outDir, file), Buffer.from(image.result.data, "base64"));
  };
  await send("Runtime.enable");
  const url = pathToFileURL(path.join(root, "portal.html")).href;
  // A página recebe os mesmos documentos usados pelos testes: o banco, com a proposta aplicada se houver.
  await send("Page.enable");
  await send("Page.addScriptToEvaluateOnNewDocument", { source: `window.DECOLA_DOCS = ${JSON.stringify(data.context.DECOLA_DOCS)};` });
  const files = [];
  const behaviorErrors = [];
  const checked = { resolucao: 0, micro: 0 };

  for (const width of widths) {
    await send("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 1, mobile: width < 600 });
    await send("Page.navigate", { url });
    const limite = Date.now() + 20000;
    do {
      await wait(200);
      if (Date.now() > limite) throw new Error("A página não ficou pronta em 20 s");
    } while (!await evaluate("Boolean(window.decolaBanco?.pronto) && document.readyState === \"complete\""));
    for (const [index, question] of questoes.entries()) {
      const key = JSON.stringify(data.storageKey(question));
      const name = `${String(index + 1).padStart(2, "0")}-${width}`;
      await evaluate(`(() => {
        const q = perguntas.find((item) => item.id === ${key});
        quizQuestions = [q]; currentQuestion = 0; score = 0; wrongAnswers = 0;
        showScreen(quizScreen); renderQuestion(); scrollTo(0, 0);
      })()`);
      await shot(`${name}-questao.png`, width);
      files.push(`${name}-questao.png`);
      const label = String(data.storageKey(question)).slice(0, 60);
      const checkBehavior = width === widths[0]; // a lógica não depende da largura
      if (await evaluate("!learnButton.hidden && !learnButton.disabled")) {
        await evaluate("learnButton.click(); scrollTo(0, 0)");
        await shot(`${name}-aprender.png`, width);
        files.push(`${name}-aprender.png`);
        if (checkBehavior || withMicroShots) {
          // Microquestão: errar → tentar de novo → acertar, sem gravar nada no navegador.
          const micro = await evaluate(`(() => {
            const group = document.querySelector('[aria-label="Alternativas da microquestão de fixação"]');
            if (!group) return null;
            const section = (decolaBanco.guias.get(quizQuestions[0].aprender).secoes || []).find((item) => item.microquestao);
            const m = section.microquestao;
            const buttons = () => [...group.querySelectorAll(".answer-button")];
            const feedback = group.nextElementSibling;
            const retry = feedback.nextElementSibling;
            const storage = JSON.stringify(Object.entries(localStorage).sort());
            const problems = [];
            const wrong = (m.correta + 1) % buttons().length;
            buttons()[wrong].click();
            if (feedback.textContent !== m.feedbackErro || !feedback.classList.contains("is-wrong")) problems.push("feedback de erro ausente");
            if (retry.hidden) problems.push("botão Tentar novamente não apareceu após erro");
            if (!buttons().every((button) => button.disabled)) problems.push("alternativas não travaram após responder");
            document.documentElement.style.scrollBehavior = "auto";
            const card = group.closest(".learn-sections article");
            window.scrollTo(0, Math.max(0, window.scrollY + card.getBoundingClientRect().top - 80));
            return { problems, storage, wrong, correta: m.correta, feedbackCorreto: m.feedbackCorreto };
          })()`);
          if (micro) {
            if (withMicroShots) { await shot(`${name}-micro-erro.png`, width, false, '[aria-label="Alternativas da microquestão de fixação"]'); files.push(`${name}-micro-erro.png`); }
            const result = await evaluate(`(() => {
              const group = document.querySelector('[aria-label="Alternativas da microquestão de fixação"]');
              const buttons = () => [...group.querySelectorAll(".answer-button")];
              const feedback = group.nextElementSibling;
              const retry = feedback.nextElementSibling;
              const problems = ${JSON.stringify(micro.problems)};
              retry.click();
              if (feedback.textContent || !retry.hidden || buttons().some((b) => b.disabled || b.classList.contains("is-wrong"))) problems.push("Tentar novamente não reiniciou a microquestão");
              buttons()[${micro.correta}].click();
              if (feedback.textContent !== ${JSON.stringify(micro.feedbackCorreto)} || !feedback.classList.contains("is-correct")) problems.push("feedback de acerto ausente");
              if (JSON.stringify(Object.entries(localStorage).sort()) !== ${JSON.stringify(micro.storage)}) problems.push("microquestão alterou o armazenamento do navegador");
              return problems;
            })()`);
            if (withMicroShots) { await shot(`${name}-micro-acerto.png`, width, false, '[aria-label="Alternativas da microquestão de fixação"]'); files.push(`${name}-micro-acerto.png`); }
            // Fechar e reabrir o Aprender deve reiniciar a microquestão.
            const reset = await evaluate(`(() => { closeLearnGuide(); learnButton.click();
              const group = document.querySelector('[aria-label="Alternativas da microquestão de fixação"]');
              return [...group.querySelectorAll(".answer-button")].some((b) => b.disabled || b.classList.contains("is-correct")); })()`);
            if (reset) result.push("microquestão não reiniciou ao reabrir o Aprender");
            if (checkBehavior) result.forEach((problem) => behaviorErrors.push(`${label}: ${problem}`));
            if (checkBehavior) checked.micro += 1;
          }
        }
        await evaluate("closeLearnGuide()");
      }
      const solution = "document.querySelector('#solution-button')";
      if (await evaluate(`!${solution}.hidden`)) {
        await evaluate("scrollTo(0, 0)");
        await evaluate(`${solution}.click()`);
        const count = await evaluate("decolaResolucao.buildSteps(quizQuestions[0]).length");
        // Estado de cada passo: título, texto, contas, figura e contador.
        const snapshot = `(() => { const pick = (s) => document.querySelector(s);
          return JSON.stringify([pick('#solution-title').textContent, pick('#solution-text').textContent, pick('#solution-math').innerHTML,
            pick('#solution-figure').innerHTML.replace(/ class="is-step-change"/g, ""), pick('#solution-counter').textContent]); })()`;
        const forward = [await evaluate(snapshot)];
        for (let step = 1; step < count; step += 1) {
          if (withAllSteps) { await shot(`${name}-passo-${String(step).padStart(2, "0")}.png`, width, false); files.push(`${name}-passo-${String(step).padStart(2, "0")}.png`); }
          // A resposta não pode ser substituída na figura antes do último passo.
          if (checkBehavior && await evaluate("Boolean(document.querySelector('#solution-figure .is-answer'))")) behaviorErrors.push(`${label}: figura mostra a resposta já no passo ${step} de ${count}`);
          await evaluate("document.querySelector('#solution-next').click()");
          forward.push(await evaluate(snapshot));
        }
        await shot(`${name}-resolucao-final.png`, width, false);
        files.push(`${name}-resolucao-final.png`);
        if (checkBehavior) {
          // Voltar passo a passo deve restaurar exatamente cada estado anterior.
          for (let step = count - 2; step >= 0; step -= 1) {
            await evaluate("document.querySelector('#solution-prev').click()");
            if (await evaluate(snapshot) !== forward[step]) behaviorErrors.push(`${label}: voltar ao passo ${step + 1} não restaurou o estado`);
          }
          checked.resolucao += 1;
        }
        await evaluate("document.querySelector('#solution-close').click()");
      }
    }
  }

  ws.close();
  browser.kill();
  console.log(titulo);
  console.log(`${questoes.length} questão(ões) × ${widths.length} largura(s) → ${files.length} imagens em ${outDir}`);
  console.log(`Erros de JavaScript na página: ${jsErrors.length ? jsErrors.join(" | ") : "nenhum"}`);
  console.log(`Comportamento (largura ${widths[0]}): ${checked.resolucao} resolução(ões) com avanço e retorno, ${checked.micro} microquestão(ões) com erro, nova tentativa e acerto.`);
  behaviorErrors.forEach((problem) => console.log(`  ERRO ${problem}`));
  console.log(`Erros de comportamento: ${behaviorErrors.length || "nenhum"}`);
  console.log("As imagens não verificam sobreposição nem posição: o Revisor precisa olhá-las.");
  process.exitCode = jsErrors.length || behaviorErrors.length ? 1 : 0;
})().catch((error) => {
  browser.kill();
  console.log("Falhou:", error.message);
  process.exitCode = 1;
});

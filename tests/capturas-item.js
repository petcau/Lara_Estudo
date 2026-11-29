// Tira capturas de tela das questões de um item em 390, 1024 e 1500 px:
// questão, Aprender e último passo da resolução. Substitui a navegação manual do Auditor Visual;
// alguém (pessoa ou agente) só precisa olhar as imagens geradas.
// Uso:
//   node tests/capturas-item.js 3              → item 3, imagens em tests/capturas/item-3/
//   node tests/capturas-item.js <id>           → uma questão
//   node tests/capturas-item.js 3 --larguras 390,1500
// Requer Google Chrome. Outro caminho: variável de ambiente CHROME.
const fs = require("fs");
const path = require("path");
const http = require("http");
const { spawn } = require("child_process");
const { pathToFileURL } = require("url");
const { load, select, root } = require("./lib/carregar.js");

const args = process.argv.slice(2);
const target = args.find((arg) => !arg.startsWith("--") && !/^\d+(,\d+)+$/.test(arg));
if (!target) {
  console.log("Uso: node tests/capturas-item.js <item ou id> [--larguras 390,1024,1500]");
  process.exit(1);
}
const widthsArg = args[args.indexOf("--larguras") + 1];
const widths = args.includes("--larguras") ? widthsArg.split(",").map(Number) : [390, 1024, 1500];
const data = load();
const { titulo, questoes } = select(data, target);
const outDir = path.join(__dirname, "capturas", /^\d+$/.test(target) ? `item-${target}` : "questao");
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
    if (result.result.exceptionDetails) throw new Error(JSON.stringify(result.result.exceptionDetails).slice(0, 300));
    return result.result.result.value;
  };
  const shot = async (file, width, fullPage = true) => {
    await wait(350);
    const height = fullPage ? Math.min(await evaluate("Math.max(document.documentElement.scrollHeight, innerHeight)"), 6000) : await evaluate("innerHeight");
    const image = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true, clip: { x: 0, y: 0, width, height, scale: 1 } });
    fs.writeFileSync(path.join(outDir, file), Buffer.from(image.result.data, "base64"));
  };
  await send("Runtime.enable");
  const url = pathToFileURL(path.join(root, "portal.html")).href;
  const files = [];

  for (const width of widths) {
    await send("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 1, mobile: width < 600 });
    await send("Page.navigate", { url });
    await wait(1500);
    for (const [index, question] of questoes.entries()) {
      const key = JSON.stringify(data.storageKey(question));
      const name = `${String(index + 1).padStart(2, "0")}-${width}`;
      await evaluate(`(() => {
        const q = perguntas.find((item) => (item.id || item.pergunta) === ${key});
        quizQuestions = [q]; currentQuestion = 0; score = 0; wrongAnswers = 0;
        showScreen(quizScreen); renderQuestion(); scrollTo(0, 0);
      })()`);
      await shot(`${name}-questao.png`, width);
      files.push(`${name}-questao.png`);
      if (await evaluate("!learnButton.hidden && !learnButton.disabled")) {
        await evaluate("learnButton.click(); scrollTo(0, 0)");
        await shot(`${name}-aprender.png`, width);
        files.push(`${name}-aprender.png`);
        await evaluate("closeLearnGuide()");
      }
      const solution = "document.querySelector('#solution-button')";
      if (await evaluate(`!${solution}.hidden`)) {
        await evaluate(`${solution}.click()`);
        const count = await evaluate("decolaResolucao.buildSteps(quizQuestions[0]).length");
        for (let step = 1; step < count; step += 1) await evaluate("document.querySelector('#solution-next').click()");
        await shot(`${name}-resolucao-final.png`, width, false);
        files.push(`${name}-resolucao-final.png`);
        await evaluate("document.querySelector('#solution-close').click()");
      }
    }
  }

  ws.close();
  browser.kill();
  console.log(titulo);
  console.log(`${questoes.length} questão(ões) × ${widths.length} largura(s) → ${files.length} imagens em ${outDir}`);
  console.log(`Erros de JavaScript na página: ${jsErrors.length ? jsErrors.join(" | ") : "nenhum"}`);
  process.exitCode = jsErrors.length ? 1 : 0;
})().catch((error) => {
  browser.kill();
  console.log("Falhou:", error.message);
  process.exitCode = 1;
});

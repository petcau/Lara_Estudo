/* Decola ENEM — página Estrutura: mostra o mapa de estrutura-enem.js
   (matéria → capítulo → conteúdo → assunto). Não altera questões nem o quiz. */
(() => {
  const menu = document.querySelector("#est-menu");
  const select = document.querySelector("#est-select");
  const search = document.querySelector("#est-busca");
  const result = document.querySelector("#est-resultado");
  const summary = document.querySelector("#est-resumo");

  const plain = (text) => text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const slug = (text) => plain(text).replace(/[^a-z0-9]+/g, "-");
  const escape = (text) => text.replace(/[&<>"]/g, (char) => `&#${char.charCodeAt(0)};`);
  const plural = (count, one, many) => `${count} ${count === 1 ? one : many}`;
  const sum = (list, fn) => list.reduce((total, item) => total + fn(item), 0);

  // Lê o texto do mapa: "@" área, "#" matéria, "##" capítulo, "-" conteúdo ":: assunto; assunto (questões)".
  function parse(text) {
    const areas = [];
    let subject;
    let chapter;
    text.split(/\r?\n/).forEach((line) => {
      if (line.startsWith("@ ")) areas.push({ nome: line.slice(2), materias: [] });
      else if (line.startsWith("# ")) {
        const nome = line.slice(2);
        const area = areas[areas.length - 1];
        subject = { nome, id: slug(nome), area: area.nome, capitulos: [] };
        area.materias.push(subject);
      } else if (line.startsWith("## ")) {
        chapter = { nome: line.slice(3), conteudos: [] };
        subject.capitulos.push(chapter);
      } else if (line.startsWith("- ")) {
        const [nome, topics] = line.slice(2).replace(" * ::", " ::").split(" :: ");
        chapter.conteudos.push({
          nome,
          assuntos: (topics ? topics.split("; ") : []).map((topic) => {
            const match = topic.match(/^(.*) \((\d+)\)$/);
            return match ? { nome: match[1], questoes: Number(match[2]) } : { nome: topic, questoes: 0 };
          }),
        });
      }
    });
    return areas;
  }

  const areas = parse(window.ESTRUTURA_ENEM);
  const subjects = areas.flatMap((area) => area.materias);
  const contentCount = (content) => sum(content.assuntos, (topic) => topic.questoes);
  const chapterCount = (chapter) => sum(chapter.conteudos, contentCount);
  const subjectCount = (subject) => sum(subject.capitulos, chapterCount);
  let current = "matematica";

  const chapters = subjects.flatMap((subject) => subject.capitulos);
  const contents = chapters.flatMap((chapter) => chapter.conteudos);
  summary.textContent = `${subjects.length} matérias, ${chapters.length} capítulos, ${contents.length} conteúdos e ${sum(contents, (content) => content.assuntos.length)} assuntos.`;

  menu.innerHTML = areas.map((area) => `<h2>${escape(area.nome)}</h2>${area.materias.map((subject) => `<button type="button" data-materia="${subject.id}">${escape(subject.nome)}<span>${subjectCount(subject) || ""}</span></button>`).join("")}`).join("");
  select.innerHTML = areas.map((area) => `<optgroup label="${escape(area.nome)}">${area.materias.map((subject) => `<option value="${subject.id}">${escape(subject.nome)}</option>`).join("")}</optgroup>`).join("");

  function highlight(text, term) {
    const index = term ? plain(text).indexOf(term) : -1;
    if (index < 0 || plain(text).length !== text.length) return escape(text);
    const end = index + term.length;
    return `${escape(text.slice(0, index))}<mark>${escape(text.slice(index, end))}</mark>${escape(text.slice(end))}`;
  }

  // Conteúdos do capítulo que atendem à busca.
  function visibleContents(chapter, term) {
    const chapterMatches = !term || plain(chapter.nome).includes(term);
    return chapter.conteudos.map((content) => {
      let topics = content.assuntos;
      if (!chapterMatches && !plain(content.nome).includes(term)) {
        topics = topics.filter((topic) => plain(topic.nome).includes(term));
        if (!topics.length) return null;
      }
      return { nome: content.nome, assuntos: topics, questoes: contentCount(content) };
    }).filter(Boolean);
  }

  // Conteúdo com assuntos abre e fecha (começa fechado; na busca, abre para mostrar o que foi encontrado).
  function contentMarkup(content, term) {
    const count = `<small${content.questoes ? ' class="tem-questoes"' : ""}>${plural(content.questoes, "questão", "questões")}</small>`;
    const title = `<span>${highlight(content.nome, term)}</span>${count}`;
    if (!content.assuntos.length) return `<div class="est-conteudo"><p>${title}</p></div>`;
    const topics = content.assuntos.map((topic) => `<li${topic.questoes ? ' class="tem-questoes"' : ""}>${highlight(topic.nome, term)}${topic.questoes ? ` · ${topic.questoes}` : ""}</li>`).join("");
    return `<details class="est-conteudo"${term ? " open" : ""}><summary>${title}</summary><ul>${topics}</ul></details>`;
  }

  function chapterMarkup(chapter, number, list, term) {
    const count = chapterCount(chapter);
    return `<details open><summary><h3><b>Capítulo ${number}</b> ${highlight(chapter.nome, term)}</h3>${count ? `<span>${plural(count, "questão", "questões")}</span>` : ""}</summary>${list.map((content) => contentMarkup(content, term)).join("")}</details>`;
  }

  function render() {
    const term = plain(search.value.trim());
    const markup = subjects.filter((subject) => term || current === subject.id).map((subject) => {
      const list = subject.capitulos
        .map((chapter, index) => ({ chapter, number: index + 1, contents: visibleContents(chapter, term) }))
        .filter((item) => item.contents.length);
      if (!list.length) return "";
      const count = subjectCount(subject);
      return `<section class="est-materia"><h2>${escape(subject.nome)}</h2><p>${escape(subject.area)} · ${plural(subject.capitulos.length, "capítulo", "capítulos")}${count ? ` · ${plural(count, "questão", "questões")}` : ""}</p>${list.map((item) => chapterMarkup(item.chapter, item.number, item.contents, term)).join("")}</section>`;
    }).join("");
    result.innerHTML = markup || `<p class="est-vazio">Nada encontrado com esse termo.</p>`;
    menu.querySelectorAll("button").forEach((button) => button.setAttribute("aria-pressed", String(!term && button.dataset.materia === current)));
    select.value = current;
  }

  function choose(id) {
    current = id;
    search.value = "";
    history.replaceState(null, "", `#${id}`);
    render();
    // Se a página estava rolada, volta ao início da matéria escolhida (abaixo do cabeçalho fixo).
    const headerHeight = document.querySelector(".site-header").offsetHeight;
    const top = result.getBoundingClientRect().top;
    if (top < headerHeight) window.scrollTo({ top: window.scrollY + top - headerHeight - 20, behavior: "instant" });
  }

  function readHash() {
    const id = location.hash.slice(1);
    if (subjects.some((subject) => subject.id === id)) current = id;
    render();
  }

  menu.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (button) choose(button.dataset.materia);
  });
  select.addEventListener("change", () => choose(select.value));
  search.addEventListener("input", render);
  window.addEventListener("hashchange", readHash);
  readHash();
})();

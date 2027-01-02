const STEP_NAMES = ["Karar", "Seçenekler", "Değerlendir", "Seç"];
const STEP_TITLES = ["Neye karar veriyorsun?", "Önünde hangi yollar var?", "Senin için ne önemli?", "Hangi yoldan gidiyorsun?"];
const NOTE_KINDS = [["pros", "Artılar", "Artı ekle"], ["cons", "Eksiler", "Eksi ekle"], ["risks", "Riskler", "Risk ekle"]];
const WEIGHTS = [[1, "Az önemli"], [2, "Önemli"], [3, "Çok önemli"]];
const FITS = [[0, "Pek uymuyor"], [1, "Kısmen"], [2, "Çok uyuyor"]];
const IDEAS = ["Huzur", "Bütçe", "Zaman", "Keyif"];
const REVIEWS = [["tomorrow", "Yarın"], ["week", "Gelecek hafta"], ["month", "Gelecek ay"], ["custom", "Tarih seç"], ["none", "Hatırlatma yok"]];

const reviewText = draft => {
  const date = reviewDate(draft);
  return date ? "Geri dönüş: " + formatDate(date) : "Hatırlatma yok";
};

function renderNewDecision(state, { rerender, save }) {
  const draft = state.draft;
  const error = el("p", { className: "error", role: "alert" });
  const figure = el("aside", { className: "figure", "aria-label": "Kararının görünümü" });
  const drawFigure = () => figure.replaceChildren(renderFork(draft, reviewText(draft)));

  const go = step => { tidy(draft); draft.step = step; rerender({ moved: true }); };
  const next = () => {
    const message = validateStep(draft, draft.step);
    if (message) { error.textContent = message; return; }
    if (draft.step < 3) return go(draft.step + 1);
    const problem = save();
    if (problem) error.textContent = problem;
  };
  const changed = () => { error.textContent = ""; drawFigure(); };

  const body = [stepDecision, stepOptions, stepWeigh, stepChoose][draft.step](draft, { rerender, next });
  drawFigure();

  const steps = el("ol", { className: "steps", "aria-label": "Adımlar" }, STEP_NAMES.map((name, i) =>
    el("li", { className: i < draft.step ? "is-done" : "" },
      i < draft.step
        ? el("button", { type: "button", onclick: () => go(i) }, name)
        : el("span", i === draft.step ? { "aria-current": "step" } : {}, name))));

  error.textContent = state.flowError;
  state.flowError = "";

  return el("section", { className: "flow" }, steps,
    el("div", { className: "flow-grid" },
      el("form", { noValidate: true, oninput: changed, onchange: changed,
          onsubmit: e => { e.preventDefault(); next(); } },
        el("div", { className: state.stepMoved ? "enter" : "" }, el("h1", {}, STEP_TITLES[draft.step]), body),
        error,
        el("div", { className: "actions" },
          draft.step > 0 && el("button", { type: "button", className: "btn", onclick: () => go(draft.step - 1) }, "Geri"),
          el("div", { className: "end" },
            draft.step === 1 && el("button", { type: "button", className: "link", onclick: () => {
              const message = validateStep(draft, 1);
              message ? error.textContent = message : go(3);
            } }, "Karşılaştırmadan seç"),
            el("button", { type: "submit", className: "btn btn-primary" }, draft.step === 3 ? "Kararı kaydet" : "Devam et")))),
      figure));
}

function stepDecision(draft, { next }) {
  return [
    el("textarea", { id: "title", className: "write write-title", rows: 1, value: draft.title,
      "aria-label": "Kararın", placeholder: "Taşınmalı mıyım, burada mı kalmalıyım?",
      oninput: e => draft.title = e.target.value.replace(/\n/g, " "),
      onkeydown: e => { if (e.key === "Enter") { e.preventDefault(); next(); } } }),
    el("label", { className: "label", htmlFor: "note" }, "Biraz daha anlatmak ister misin?", el("small", {}, "İsteğe bağlı")),
    el("textarea", { id: "note", className: "write note", value: draft.description, placeholder: "Aklını kurcalayan ne?",
      oninput: e => draft.description = e.target.value })
  ];
}

function stepOptions(draft, { rerender }) {
  return [
    el("p", { className: "intro" }, "Her birini birkaç kelimeyle yaz. “Evet” ve “Hayır” da olur."),
    el("div", { className: "paths" }, draft.options.map((option, i) => el("div", { className: "path-row" },
      el("input", { id: `option-${option.id}`, className: "write", value: option.name, autocomplete: "off",
        "aria-label": `${i + 1}. yol`, placeholder: i === 0 ? "Bir yol" : i === 1 ? "Öteki yol" : "Bir yol daha",
        oninput: e => option.name = e.target.value }),
      draft.options.length > 2 && el("button", { type: "button", className: "remove", "aria-label": `${i + 1}. yolu kaldır`,
        onclick: () => {
          draft.options.splice(i, 1);
          if (draft.chosenOptionId === option.id) draft.chosenOptionId = null;
          rerender({ focus: `option-${draft.options[Math.max(0, i - 1)].id}` });
        } }, "×")))),
    draft.options.length < MAX_OPTIONS && el("button", { type: "button", className: "link", onclick: () => {
      const option = newOption();
      draft.options.push(option);
      rerender({ focus: `option-${option.id}` });
    } }, "Yol ekle"),
    draft.options.length >= MAX_OPTIONS && el("p", { className: "hint" }, "En fazla beş yol ekleyebilirsin.")
  ];
}

function segmented(name, choices, current, label, onpick) {
  return el("span", { className: "seg", role: "radiogroup", "aria-label": label }, choices.map(([value, text]) =>
    el("label", {},
      el("input", { type: "radio", id: `${name}-${value}`, name, checked: current === value, onchange: () => onpick(value) }),
      el("span", {}, text))));
}

function summarySentences({ criteria }) {
  const level = ["", "az önemli", "önemli", "çok önemli"];
  const quoted = names => names.map(n => `“${n}”`).join(" ve ");
  const lines = criteria.filter(c => c.state !== "none").map(c => {
    if (c.state === "partial") return `“${c.name}” için henüz her yolu işaretlemedin.`;
    if (c.state === "even") return `“${c.name}” konusunda yolların birbirine yakın.`;
    return `Senin için ${level[c.weight]} dediğin “${c.name}” konusunda ${quoted(c.leaders)} daha uygun görünüyor.`;
  });
  const strong = criteria.filter(c => c.state === "lead" && c.weight > 1 && c.leaders.length === 1);
  const other = strong.find(c => c.leaders[0] !== strong[0].leaders[0]);
  if (other) lines.push(`Burada bir denge var: “${strong[0].name}” bir yöne, “${other.name}” öteki yöne çekiyor. Hangisinden vazgeçmek sana daha kolay gelir?`);
  return lines;
}

function stepWeigh(draft, { rerender }) {
  const summary = el("div", { className: "summary", "aria-live": "polite" });
  const numbers = el("div");
  const update = async () => {
    const result = await Core.compare({ priorities: draft.priorities, options: draft.options });
    const lines = summarySentences(result);
    summary.replaceChildren(
      el("h2", {}, "Şu an görünen"),
      ...(lines.length ? lines : ["Yolları işaretledikçe burada kısa bir özet belirecek."]).map(t => el("p", {}, t)),
      el("p", { className: "closing" }, "Bu yalnızca senin işaretlerinin özeti. İçine sinen yolu sen seçersin."));
    numbers.replaceChildren(el("table", { className: "numbers" }, el("tbody", {}, result.scores.map(s =>
      el("tr", {}, el("td", {}, s.name), el("td", {}, s.percent === null ? "eksik" : "%" + s.percent))))));
  };

  const add = text => {
    if (!addPriority(draft, text)) return;
    rerender({ focus: "priority" });
  };
  const ideas = IDEAS.filter(idea => !draft.priorities.some(p => p.name === idea));
  const room = draft.priorities.length < MAX_PRIORITIES;

  const priorities = draft.priorities.map((p, i) => el("section", { className: "priority" },
    el("div", { className: "priority-head" },
      el("h2", {}, p.name),
      segmented(`weight-${p.id}`, WEIGHTS, p.weight, `${p.name} senin için ne kadar önemli?`, v => { p.weight = v; update(); }),
      el("button", { type: "button", className: "remove", "aria-label": `${p.name} maddesini kaldır`, onclick: () => {
        draft.priorities.splice(i, 1);
        draft.options.forEach(o => delete o.fit[p.id]);
        rerender({ focus: "priority" });
      } }, "×")),
    el("p", { className: "question" }, "Yolların buna ne kadar uyuyor?"),
    draft.options.map(o => el("div", { className: "fit-row" },
      el("span", {}, o.name),
      segmented(`fit-${p.id}-${o.id}`, FITS, o.fit[p.id], `${o.name}, ${p.name}`, v => { o.fit[p.id] = v; update(); })))));

  const noteList = (option, [key, heading, placeholder]) => {
    const id = `note-${option.id}-${key}`;
    return el("div", { className: "note-kind" }, el("h4", {}, heading), el("div", {},
      el("ul", {}, option[key].map((text, i) => el("li", {}, el("span", {}, text),
        el("button", { type: "button", className: "remove", "aria-label": `Sil: ${text}`,
          onclick: () => { option[key].splice(i, 1); rerender({ focus: id }); } }, "×")))),
      el("input", { id, className: "write", placeholder, autocomplete: "off",
        value: option.typing[key] ?? "", "aria-label": `${option.name}: ${placeholder}`,
        oninput: e => option.typing[key] = e.target.value,
        onkeydown: e => { if (e.key === "Enter") { e.preventDefault(); if (commitNote(option, key)) rerender({ focus: id }); } } })));
  };

  const disclosure = (key, title, ...content) => el("details", { open: draft[key], ontoggle: e => draft[key] = e.target.open },
    el("summary", {}, title), content);

  if (draft.priorities.length) update();

  return [
    el("p", { className: "intro" }, "Aklına ilk gelenleri yaz. Bu adım isteğe bağlı, boş bırakıp geçebilirsin."),
    room && el("div", { className: "add-line" },
      el("input", { id: "priority", className: "write", autocomplete: "off", value: draft.typingPriority,
        "aria-label": "Senin için önemli bir şey", placeholder: "Örneğin: aileme yakın olmak",
        oninput: e => draft.typingPriority = e.target.value,
        onkeydown: e => { if (e.key === "Enter") { e.preventDefault(); add(draft.typingPriority); } } }),
      el("button", { type: "button", className: "btn", onclick: () => add(draft.typingPriority) }, "Ekle")),
    room && ideas.length > 0 && el("div", { className: "suggest" }, el("span", {}, "Fikir olsun:"),
      ideas.map(idea => el("button", { type: "button", className: "link", onclick: () => add(idea) }, idea))),
    priorities,
    draft.priorities.length > 0 && [
      summary,
      disclosure("numbersOpen", "Sayılarla bak",
        el("p", { className: "intro" }, "Önem 1–3, uyum 0–2 sayılır. Yüzde, alınabilecek en yüksek puana orandır. Yüksek sayı “doğru karar” demek değildir."),
        numbers)
    ],
    disclosure("notesOpen", "Artı, eksi ve riskleri de yaz",
      el("p", { className: "intro" }, "Her satırı Enter ile ekle."),
      draft.options.map(o => el("div", { className: "option-notes" }, el("h3", {}, o.name), NOTE_KINDS.map(k => noteList(o, k)))))
  ];
}

function stepChoose(draft, { rerender }) {
  return [
    el("fieldset", { className: "picks" }, el("legend", { className: "sr" }, "Seçimin"),
      draft.options.map(option => el("label", { className: "pick" },
        el("input", { type: "radio", id: `pick-${option.id}`, name: "chosen", checked: draft.chosenOptionId === option.id,
          onchange: () => draft.chosenOptionId = option.id }),
        option.name))),
    el("label", { className: "label", htmlFor: "expectation" }, "Bu yoldan ne bekliyorsun?", el("small", {}, "İsteğe bağlı")),
    el("textarea", { id: "expectation", className: "write note", value: draft.expectation,
      placeholder: "Döndüğünde karşılaştırmak için birkaç kelime.", oninput: e => draft.expectation = e.target.value }),
    el("span", { className: "label" }, "Ne zaman dönüp bakalım?"),
    el("fieldset", { className: "chips" }, el("legend", { className: "sr" }, "Geri dönüş zamanı"),
      REVIEWS.map(([value, text]) => el("label", {},
        el("input", { type: "radio", id: `review-${value}`, name: "review", checked: draft.review === value,
          onchange: () => { draft.review = value; rerender({ focus: `review-${value}` }); } }),
        el("span", {}, text)))),
    el("p", { className: "hint" }, "Tarih yalnızca kararına not edilir. Uygulama henüz bildirim göndermez."),
    draft.review === "custom" && el("input", { type: "date", id: "custom-date", className: "date", min: addDays(1),
      value: draft.customDate, "aria-label": "Geri dönüş tarihi", oninput: e => draft.customDate = e.target.value })
  ];
}

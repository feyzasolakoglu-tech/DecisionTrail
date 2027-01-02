const NODE_X = [40, 28, 46, 32, 42];

function trailStop({ index, kind, when, story, untaken, isNew }) {
  const x = NODE_X[index % NODE_X.length], nextX = NODE_X[(index + 1) % NODE_X.length];
  return el("li", { className: `stop stop--${kind}${isNew ? " is-new" : ""}` },
    el("span", { className: "when" }, when),
    el("span", { className: "rail", "aria-hidden": "true" },
      svg("svg", { class: "segment", viewBox: "0 0 72 100", preserveAspectRatio: "none" },
        svg("path", { d: `M ${x} 0 C ${x} 55, ${nextX} 45, ${nextX} 100`, "vector-effect": "non-scaling-stroke" })),
      untaken && svg("svg", { class: "branch", viewBox: "0 0 72 70" },
        svg("path", { d: `M ${x} 14 C ${x} 36, ${x - 20} 32, ${x - 22} 54` }),
        svg("circle", { cx: x - 22, cy: 58, r: 3 })),
      el("span", { className: "node", style: `left:${x}px` })),
    el("div", { className: "story" }, story));
}

function statusOf(d) {
  if (d.reflection) return "reviewed";
  return d.reviewDate && d.reviewDate <= addDays(0) ? "due" : "waiting";
}

function whenText(iso) {
  if (iso === addDays(0)) return "bugün";
  if (iso === addDays(-1)) return "dün";
  const old = iso < addDays(-330);   // the year only matters for old entries
  return new Intl.DateTimeFormat("tr-TR", { day: "numeric", month: "short", ...(old && { year: "2-digit" }) })
    .format(new Date(iso + "T00:00:00"));
}

function decisionStop(d, index, isNew) {
  const kind = statusOf(d);
  const taken = d.options.find(o => o.id === d.chosenOptionId);
  const others = d.options.filter(o => o !== taken).map(o => o.name);
  return trailStop({
    index, kind, isNew, untaken: others.length > 0, when: whenText(d.createdAt),
    story: [
      el("h3", {}, d.title),
      el("p", { className: "taken" }, taken.name),
      el("p", { className: "untaken" }, "Seçmediğin: " + others.join(", ")),
      kind === "reviewed" && el("p", { className: "reflection" }, `“${d.reflection}”`),
      kind === "waiting" && el("p", { className: "status" },
        d.reviewDate ? "Geri dönüş: " + formatDate(d.reviewDate) : "Hatırlatma yok"),
      kind === "due" && el("div", { className: "due" },
        el("span", {}, "Nasıl gittiğine bakma zamanı."),
        el("button", { type: "button", className: "link",
          onclick: () => showToast("İnceleme ekranı sonraki aşamada.") }, "Sonucu yaz"))
    ]
  });
}

function renderHome(state, { start, discard }) {
  const decisions = state.showEmpty ? [] : state.decisions;
  const draft = state.draft;
  const pending = hasContent(draft);

  const input = el("input", {
    id: "quick", value: draft.title, autocomplete: "off",
    placeholder: "Akşam dışarıda mı, evde mi?",
    oninput: e => draft.title = e.target.value
  });

  const opening = el("header", { className: "opening" },
    el("p", { className: "today" }, formatDate(addDays(0), { day: "numeric", month: "long", weekday: "long" })),
    el("h1", {}, "Neyin arasında kaldın?"),
    el("p", { className: "lead" }, "Yaz, yan yana koy, seç. İstersen sonra dönüp nasıl gittiğine bak."),
    el("form", { className: "composer", onsubmit: e => { e.preventDefault(); start(); } },
      el("label", { htmlFor: "quick", className: "sr" }, "Karar vermek istediğin şey"),
      input,
      el("div", { className: "composer-row" },
        el("button", { type: "submit", className: "btn btn-primary" }, pending ? "Devam et" : "Karar oluştur"),
        pending
          ? [el("span", {}, "Yarım kalan taslağın duruyor."),
             el("button", { type: "button", className: "link", onclick: discard }, "Baştan başla")]
          : el("span", {}, "Bir cümle yeter."))));

  const next = trailStop({
    index: 0, kind: "next", when: "",
    story: el("p", { className: "next-text" }, decisions.length
      ? "Sıradaki kararın"
      : "İlk kararınla birlikte burada bir iz oluşmaya başlayacak.")
  });

  return el("section", { className: "home" }, opening,
    el("div", { className: "journey" },
      el("h2", { className: "sr" }, "Karar izin"),
      el("ol", { className: "trail" + (state.drawTrail ? " is-drawing" : "") },
        next, decisions.map((d, i) => decisionStop(d, i + 1, d.id === state.newId)))));
}

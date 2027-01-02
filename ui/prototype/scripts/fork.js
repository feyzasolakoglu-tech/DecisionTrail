/* The live figure beside the form: one starting point, one branch per option. */
function renderFork(draft, reviewText) {
  const TOP = 20, FIRST = 124, ROW = 80;
  const chosen = draft.options.findIndex(o => o.id === draft.chosenOptionId);
  const state = i => chosen < 0 ? "" : i === chosen ? "chosen" : "left-behind";

  const order = draft.options.map((_, i) => i);
  if (chosen >= 0) order.push(order.splice(chosen, 1)[0]);   // draw the chosen path on top

  const art = svg("svg", { width: 60, height: FIRST + ROW * draft.options.length, "aria-hidden": "true" },
    order.map(i => {
      const y = FIRST + ROW * i;
      return svg("g", { class: state(i) },
        svg("path", { d: `M 16 ${TOP} C 16 ${y - 40}, 16 ${y}, 52 ${y}` }),
        svg("circle", { cx: 57, cy: y, r: 5.5 }));
    }),
    svg("circle", { class: "root", cx: 16, cy: TOP, r: 6 }));

  return el("div", { className: "fork" }, art,
    el("div", { className: "fork-title" }, draft.title.trim() || "Kararın burada şekillenecek."),
    draft.options.map((o, i) => el("div", { className: `fork-option ${state(i)}${o.name.trim() ? "" : " is-blank"}` },
      el("b", {}, o.name.trim() || `${i + 1}. yol`),
      i === chosen && el("small", {}, reviewText))));
}

/* App shell: holds state, switches views, connects Home and New Decision. */
const state = {
  decisions: [...SAMPLE_DECISIONS], draft: newDraft(), showEmpty: false,
  newId: null, drawTrail: true, stepMoved: false, flowError: ""
};
const view = document.getElementById("view");

const LATER = {
  history: ["Geçmiş", "Tüm kararların ve sonuçları burada listelenecek."],
  insights: ["İçgörüler", "Birkaç kararını inceledikten sonra burada sade özetler göreceksin."]
};

const currentRoute = () => {
  const name = location.hash.slice(1);
  return ["home", "new", "history", "insights"].includes(name) ? name : "home";
};

/* moved: new screen or step. focus: id to focus after redrawing. */
function render({ moved = false, focus } = {}) {
  const route = currentRoute();
  document.querySelectorAll("[data-route]").forEach(a =>
    a.dataset.route === route ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));

  const keep = focus ?? document.activeElement?.id;
  const scroll = window.scrollY;
  state.stepMoved = moved;

  view.replaceChildren(
    route === "home" ? renderHome(state, { start, discard })
    : route === "new" ? renderNewDecision(state, { rerender: render, save })
    : el("section", { className: "later" },
        el("h1", {}, LATER[route][0]), el("p", {}, LATER[route][1]), el("p", {}, "Bu ekran sonraki aşamada tasarlanacak.")));

  window.scrollTo(0, moved ? 0 : scroll);
  if (moved) view.focus({ preventScroll: true });
  else if (keep && keep !== "view") document.getElementById(keep)?.focus({ preventScroll: true });

  if (route === "home") { state.drawTrail = false; state.newId = null; }
}

function go(route) {
  if (currentRoute() === route && location.hash) render({ moved: true });
  else location.hash = route;
}

/* Home's main button. A typed question skips straight to the options. */
function start() {
  const draft = state.draft;
  if (draft.step === 0 && draft.title.trim()) draft.step = 1;
  go("new");
}
function discard() {
  state.draft = newDraft();
  render({ focus: "quick" });
}

/* Returns "" on success, or a message to show under the form. */
function save() {
  const draft = state.draft;
  tidy(draft);
  // The title can still be edited from Home, so check every step again.
  for (const step of [0, 1, 3]) {
    const message = validateStep(draft, step);
    if (!message) continue;
    draft.step = step;
    state.flowError = message;
    render({ moved: true });
    return message;
  }
  const decision = decisionFromDraft(draft);
  const tooLong = oversizedField(decision);
  if (tooLong) return tooLong;

  state.decisions.unshift(decision);
  state.draft = newDraft();
  state.newId = decision.id;
  state.showEmpty = false;
  document.getElementById("empty-toggle").checked = false;
  go("home");
  showToast("Kararın izine eklendi.");
  return "";
}

let toastTimer;
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("is-on");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-on"), 2600);
}

document.getElementById("empty-toggle").addEventListener("change", e => {
  state.showEmpty = e.target.checked;
  state.drawTrail = true;
  go("home");
});
window.addEventListener("hashchange", () => render({ moved: true }));
render();

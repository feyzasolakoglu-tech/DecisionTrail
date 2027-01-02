/*
 * The data model, shared by every view. No persistence: everything lives in memory.
 *
 * Decision {
 *   id, title, description,
 *   options:    [{ id, name, pros: [], cons: [], risks: [], fit: { [priorityId]: 0|1|2 } }],
 *   priorities: [{ id, name, weight: 1|2|3 }],
 *   chosenOptionId, expectation,
 *   createdAt: "YYYY-MM-DD", reviewDate: "YYYY-MM-DD" | null, reflection
 * }
 */
const MIN_OPTIONS = 2;
const MAX_OPTIONS = 5;          // same value as the C core
const MAX_PRIORITIES = 5;       // UI choice only
const NOTE_KEYS = ["pros", "cons", "risks"];

/*
 * Fill in at integration time with the sizes of the C char arrays, e.g. { title: 128 }.
 * Keys: title, description, expectation, optionName, priorityName, note.
 * Empty means no limit. Text is never cut: an oversized field blocks saving instead.
 */
const C_FIELD_SIZES = {};

let nextId = 100;
const newOption = () => ({ id: nextId++, name: "", fit: {}, pros: [], cons: [], risks: [], typing: {} });
const newDraft = () => ({
  step: 0, title: "", description: "", options: [newOption(), newOption()],
  priorities: [], typingPriority: "", numbersOpen: false, notesOpen: false,
  chosenOptionId: null, expectation: "", review: "none", customDate: ""
});

const hasContent = d => Boolean(d.title.trim() || d.description.trim() || d.options.some(o => o.name.trim()));
const optionHasDetails = o =>
  Object.keys(o.fit).length > 0 || NOTE_KEYS.some(k => o[k].length > 0 || (o.typing[k] ?? "").trim());

function reviewDate(draft) {
  if (draft.review === "none") return null;
  if (draft.review === "custom") return draft.customDate || null;
  if (draft.review === "tomorrow") return addDays(1);
  if (draft.review === "week") return addDays(7);
  const now = new Date();       // next month, clamped to that month's last day
  const lastDay = new Date(now.getFullYear(), now.getMonth() + 2, 0).getDate();
  return isoDay(new Date(now.getFullYear(), now.getMonth() + 1, Math.min(now.getDate(), lastDay)));
}

function commitNote(option, key) {
  const text = (option.typing[key] ?? "").trim();
  if (!text) return false;
  option[key].push(text);
  option.typing[key] = "";
  return true;
}

/* The typed text is only cleared once it has really been added. */
function addPriority(draft, text) {
  const name = text.trim();
  const known = draft.priorities.some(p => p.name.toLocaleLowerCase("tr") === name.toLocaleLowerCase("tr"));
  if (!name || known || draft.priorities.length >= MAX_PRIORITIES) return false;
  draft.priorities.push({ id: nextId++, name, weight: 2 });
  draft.typingPriority = "";
  return true;
}

/* Call when leaving a step. Drops only extra rows that are completely empty. */
function tidy(draft) {
  draft.options.forEach(o => NOTE_KEYS.forEach(key => commitNote(o, key)));
  addPriority(draft, draft.typingPriority);
  const kept = draft.options.filter(o => o.name.trim() || optionHasDetails(o));
  if (kept.length >= MIN_OPTIONS) draft.options = kept;
  if (!draft.options.some(o => o.id === draft.chosenOptionId)) draft.chosenOptionId = null;
}

/* Returns an error message, or "" when the step is complete. */
function validateStep(draft, step) {
  if (step === 0 && !draft.title.trim()) return "Kararını bir cümleyle yaz, yeter.";
  if (step === 1) {
    if (draft.options.some(o => !o.name.trim() && optionHasDetails(o)))
      return "Adsız kalan bir yolda işaretlerin ya da notların var. Ona bir ad yaz ya da yolu kaldır.";
    if (draft.options.filter(o => o.name.trim()).length < MIN_OPTIONS) return "Karşılaştırmak için en az iki yol yaz.";
  }
  if (step === 3 && draft.chosenOptionId === null)
    return "Gideceğin yolu işaretle. Henüz emin değilsen taslağın burada bekler.";
  if (step === 3 && draft.review === "custom" && !(draft.customDate > addDays(0)))
    return "Bugünden sonraki bir tarih seç ya da “Hatırlatma yok”u işaretle.";
  return "";
}

/* A C char[n] holds at most n - 1 bytes of UTF-8. Turkish letters such as ş or İ take two. */
const utf8Bytes = text => new TextEncoder().encode(text).length;

function oversizedField(decision, sizes = C_FIELD_SIZES) {
  const fields = [
    ["title", "Karar", decision.title],
    ["description", "Açıklama", decision.description],
    ["expectation", "Beklenti", decision.expectation],
    ...decision.options.map(o => ["optionName", "Yol adı", o.name]),
    ...decision.priorities.map(p => ["priorityName", "Önemli bulduğun şey", p.name]),
    ...decision.options.flatMap(o => NOTE_KEYS.flatMap(k => o[k].map(text => ["note", "Not", text])))
  ];
  const hit = fields.find(([key, , text]) => sizes[key] && utf8Bytes(text) >= sizes[key]);
  return hit ? `${hit[1]} çok uzun, kısaltman gerekiyor: “${hit[2]}”` : "";
}

/* Copies everything out of the draft. The result shares no objects with it. */
function decisionFromDraft(draft) {
  return {
    id: nextId++,
    title: draft.title.trim(),
    description: draft.description.trim(),
    options: draft.options.map(o => ({
      id: o.id, name: o.name.trim(), fit: { ...o.fit },
      pros: [...o.pros], cons: [...o.cons], risks: [...o.risks]
    })),
    priorities: draft.priorities.map(p => ({ ...p })),
    chosenOptionId: draft.chosenOptionId,
    expectation: draft.expectation.trim(),
    createdAt: addDays(0),
    reviewDate: reviewDate(draft),
    reflection: ""
  };
}

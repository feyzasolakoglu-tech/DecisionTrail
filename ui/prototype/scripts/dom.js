/* Element helpers. User text only ever goes in as text nodes, never as HTML. */
function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (key.startsWith("on")) node.addEventListener(key.slice(2), value);
    else if (key in node && key !== "list") node[key] = value;
    else node.setAttribute(key, value);
  }
  node.append(...children.flat(Infinity).filter(c => c !== null && c !== false && c !== undefined));
  return node;
}
function svg(tag, attrs = {}, ...children) {
  const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
  node.append(...children.flat(Infinity).filter(Boolean));
  return node;
}

const isoDay = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const addDays = days => { const d = new Date(); d.setDate(d.getDate() + days); return isoDay(d); };
const formatDate = (iso, options = { day: "numeric", month: "long" }) => {
  const date = new Date(iso + "T00:00:00");
  const otherYear = date.getFullYear() !== new Date().getFullYear();
  return new Intl.DateTimeFormat("tr-TR", otherYear ? { ...options, year: "numeric" } : options).format(date);
};

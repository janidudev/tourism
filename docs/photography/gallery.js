const $ = (selector) => document.querySelector(selector);
const el = (tag, value, className) => {
  const node = document.createElement(tag);
  if (value) node.textContent = value;
  if (className) node.className = className;
  return node;
};
const link = (text, href) => {
  const node = el("a", text);
  node.href = href;
  node.target = "_blank";
  node.rel = "noopener noreferrer";
  return node;
};
const image = (alt, local, remote) => {
  const node = el("img");
  node.alt = alt;
  node.loading = "lazy";
  node.src = local;
  if (remote) node.addEventListener("error", () => { node.src = remote; }, { once: true });
  return node;
};
const [catalogue, initial] = await Promise.all(
  ["/IMAGE_CANDIDATES.json", "/APPROVED_IMAGES.json"].map(async (url) => {
    const response = await fetch(url);
    if (!response.ok) throw new Error("Could not load the gallery data.");
    return response.json();
  }),
);
let manifest = initial;
const { requirements, candidates, statistics } = catalogue;
const byPage = (r) => [...new Set(r.placements.map((p) => p.url))];
const stateFor = (item) => manifest.decisions[item.id] || {};
const status = (item) => {
  const entry = stateFor(item);
  return entry.approvedCandidate ? "Approved" : entry.alternative ? "Alternative requested" : "Pending";
};
const section = (root, className) => {
  const node = el("div", "", className);
  root.append(node);
  return node;
};
const button = (label, action, className) => {
  const node = el("button", label, className);
  node.type = "button";
  node.addEventListener("click", () => action(node));
  return node;
};
async function save(item, candidate, action, note, control) {
  control.disabled = true;
  try {
    const response = await fetch("/approval", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ requirement: item.id, candidate, action, note }),
    });
    const payload = await response.json();
    if (!response.ok) throw new Error(payload.error);
    manifest = payload;
    $("#feedback").textContent = "Saved your decision for " + item.id + ".";
    const focusId = control.id;
    render();
    document.getElementById(focusId)?.focus({ preventScroll: true });
  } catch (error) {
    $("#feedback").textContent = error.message || "Could not save your decision.";
    control.disabled = false;
  }
}
function candidateCard(item, candidate, note, instance) {
  const entry = stateFor(item);
  const card = el("div", "", "photo" + (entry.approvedCandidate === candidate.id ? " selected" : ""));
  const preview = link(candidate.thumbnail ? "" : "Play preview at the source", candidate.source);
  if (candidate.thumbnail) {
    const photo = image(candidate.title, candidate.previewMode === "local-thumbnail"
      ? "/previews/" + candidate.id + ".jpg" : candidate.thumbnail,
    candidate.previewMode === "local-thumbnail" ? candidate.thumbnail : null);
    photo.addEventListener("error", () => {
      if (photo.src === candidate.thumbnail) preview.replaceChildren(el("span", "View image at the source"));
    });
    preview.append(photo);
  }
  const info = section(card, "info");
  card.prepend(preview);
  info.append(
    link(candidate.title, candidate.source),
    el("p", candidate.creator + " · " + candidate.platform + " · " + candidate.originalWidth + " × " + candidate.originalHeight),
    link(candidate.license, candidate.licenseUrl),
    el("p", candidate.locationEvidence),
    el("p", candidate.commercialUse),
  );
  const actions = section(card, "actions");
  const make = (label, action, styling) => {
    const control = button(label, (node) => save(item, candidate.id, action, note.value, node), styling);
    control.id = instance + "-" + candidate.id + "-" + action;
    return control;
  };
  actions.append(
    make(entry.approvedCandidate === candidate.id ? "Approved" : "Approve", "approve", "primary"),
    make(entry.candidates?.[candidate.id]?.status === "rejected" ? "Rejected" : "Reject", "reject"),
  );
  return card;
}
function requirementCard(item, instance) {
  const node = el("article", "", "requirement");
  node.append(
    el("p", item.id + " · " + item.priority, "eyebrow"),
    el("h3", item.subject),
    el("p", item.location + " · Master " + item.resolution + " · " + item.placements.length + " placements", "targets"),
    el("p", item.composition),
    el("span", status(item), "status"),
  );
  if (item.notes) node.append(el("p", item.notes));
  const placements = el("details");
  placements.append(el("summary", "Show website placements and crops"));
  const list = el("ul");
  const labels = new Set();
  for (const p of item.placements) {
    const label = p.url + " · " + p.role + " · " + p.state + " · " + p.orientation + " " + p.aspectRatio + " · " + p.recommendedWidth + " × " + p.recommendedHeight;
    if (!labels.has(label)) list.append(el("li", label));
    labels.add(label);
  }
  placements.append(list);
  node.append(placements);
  const note = el("textarea");
  const label = el("label", "Review note (optional)", "note");
  note.rows = 2;
  note.maxLength = 2000;
  note.value = stateFor(item).alternative?.note || "";
  label.append(note);
  const cards = section(node, "cards");
  const original = section(cards, "photo");
  for (const src of item.current) {
    const current = link("", src);
    current.append(image("Current site photo · " + src.split("/").pop(), src));
    original.append(current);
  }
  const caption = section(original, "info");
  caption.append(el("p", item.current.length ? "Current website photography" : "No current placement"));
  cards.append(...item.candidateIds.map((id) => candidateCard(item, candidates[id], note, instance)));
  if (!item.candidateIds.length) cards.append(el("p", "No matching candidate in this shortlist."));
  node.append(label);
  const alternative = button("Request alternative", (control) => save(item, null, "alternative", note.value, control));
  alternative.id = instance + "-alternative";
  node.append(alternative);
  return node;
}
function groups() {
  const pages = $("#group").value === "page";
  const map = new Map();
  for (const r of requirements) {
    const keys = pages ? byPage(r) : [r.category];
    for (const group of keys.length ? keys : ["/ · Optional motion"]) {
      if (!map.has(group)) map.set(group, []);
      map.get(group).push(r);
    }
  }
  return map;
}
function setFilter() {
  const filter = $("#filter");
  filter.replaceChildren(new Option($("#group").value === "page" ? "All pages" : "All categories", ""),
    ...[...groups().keys()].sort().map((key) => new Option(key, key)));
}
function render() {
  const requested = $("#status").value;
  const term = $("#search").value.toLowerCase().trim();
  const filter = $("#filter").value;
  const results = $("#results");
  results.replaceChildren();
  let instance = 0;
  for (const [group, items] of groups()) {
    if (filter && filter !== group) continue;
    const matching = items.filter((item) => {
      const text = [item.id, item.subject, item.location, item.category, ...byPage(item)].join(" ").toLowerCase();
      const entry = stateFor(item);
      return text.includes(term) && (!requested ||
        requested === "approved" && entry.approvedCandidate ||
        requested === "alternative" && entry.alternative && !entry.approvedCandidate ||
        requested === "pending" && !entry.approvedCandidate && !entry.alternative);
    });
    if (!matching.length) continue;
    const groupNode = el("section");
    groupNode.append(el("h2", group), ...matching.map((r) => requirementCard(r, "review-" + instance++)));
    results.append(groupNode);
  }
  if (!instance) results.append(el("p", "No entries match the current filters."));
  const approved = Object.values(manifest.decisions).filter((d) => d.approvedCandidate).length;
  $("#counts").textContent = statistics.photoRequirements + " photo briefs · " + Object.keys(candidates).length + " candidates · " + approved + " approved";
}
$("#search").addEventListener("input", render);
$("#group").addEventListener("change", () => { setFilter(); render(); });
$("#filter").addEventListener("change", render);
$("#status").addEventListener("change", render);
setFilter();
render();

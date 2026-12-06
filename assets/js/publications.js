(() => {
  const root = document.querySelector(".publications-compact");
  if (!root) return;
  root.querySelectorAll(".publication-title-toggle").forEach((button) => {
    const panel = document.getElementById(button.getAttribute("aria-controls"));
    if (!panel || !root.contains(panel)) return;
    button.addEventListener("click", () => {
      const expanded = button.getAttribute("aria-expanded") !== "true";
      button.setAttribute("aria-expanded", String(expanded));
      panel.hidden = !expanded;
    });
  });
  const input = root.querySelector("#publication-search");
  const topic = root.querySelector("#publication-topic");
  const selected = root.querySelector("#publication-selected");
  const kinds = [...root.querySelectorAll('input[name="publication-kind"]')];
  const status = root.querySelector("#publication-search-status");
  const empty = root.querySelector("#publication-empty");
  const reset = root.querySelector("#publication-reset");
  if (!input || !topic || !selected || !status || !empty || !reset) return;
  const normalize = (value) => value.normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase().replace(/[-_]/g, " ");
  const entries = [...root.querySelectorAll(".publication-entry")].map((element) => ({
    row: element.closest("li") || element,
    text: normalize(element.dataset.search || element.textContent),
    selected: element.dataset.selected === "true",
    kind: element.dataset.publicationStatus || "other",
    topics: (element.dataset.keywords || "")
      .split(",")
      .map((value) => value.trim().toLowerCase())
      .filter(Boolean),
  }));
  const groups = [...root.querySelectorAll("ol.bibliography")];
  const update = () => {
    const words = normalize(input.value).trim().split(/\s+/).filter(Boolean);
    const kind = kinds.find((option) => option.checked)?.value || "all";
    let visible = 0;
    entries.forEach((entry) => {
      const match =
        (kind === "all" || entry.kind === kind) &&
        (!selected.checked || entry.selected) &&
        (!topic.value || entry.topics.includes(topic.value)) &&
        words.every((word) => entry.text.includes(word));
      entry.row.hidden = !match;
      if (match) visible += 1;
    });
    groups.forEach((group) => {
      const hasResults = [...group.children].some((row) => !row.hidden);
      group.hidden = !hasResults;
      const heading = group.previousElementSibling;
      if (heading && heading.matches("h2.bibliography")) heading.hidden = !hasResults;
    });
    const filtered = kind !== "all" || words.length > 0 || topic.value !== "" || selected.checked;
    empty.hidden = visible !== 0;
    reset.hidden = !filtered;
    status.textContent = filtered ? `${visible} of ${entries.length} works` : `${entries.length} works`;
  };
  input.addEventListener("input", update);
  input.addEventListener("search", update);
  input.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      input.value = "";
      update();
    }
  });
  topic.addEventListener("change", update);
  selected.addEventListener("change", update);
  kinds.forEach((option) => option.addEventListener("change", update));
  reset.addEventListener("click", () => {
    input.value = "";
    topic.value = "";
    selected.checked = false;
    kinds.forEach((option) => {
      option.checked = option.value === "all";
    });
    update();
    input.focus();
  });
  update();
})();

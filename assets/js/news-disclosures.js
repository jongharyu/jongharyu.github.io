// Click, tap, and keyboard use the native disclosure. A mouse can also preview it.
for (const details of document.querySelectorAll("details.news-acceptance")) {
  const summary = details.querySelector("summary");
  const panel = details.querySelector(".paper-details");
  let hoverTimer;
  let openedByHover = false;

  summary.addEventListener("pointerenter", (event) => {
    if (event.pointerType !== "mouse" || details.open) return;
    hoverTimer = window.setTimeout(() => {
      if (details.open) return;
      details.open = true;
      openedByHover = true;
    }, 180);
  });

  function closePreview() {
    window.clearTimeout(hoverTimer);
    if (openedByHover) details.open = false;
    openedByHover = false;
  }

  details.addEventListener("pointerleave", () => {
    window.clearTimeout(hoverTimer);
    if (!panel.contains(document.activeElement)) closePreview();
  });
  details.addEventListener("focusout", (event) => {
    if (!details.contains(event.relatedTarget) && !details.matches(":hover")) closePreview();
  });
  summary.addEventListener("click", (event) => {
    window.clearTimeout(hoverTimer);
    if (openedByHover) {
      event.preventDefault();
      openedByHover = false; // Keep the preview open until the next activation.
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !details.open) return;
    if (!openedByHover && !details.contains(document.activeElement) && !details.matches(":hover")) return;
    if (panel.contains(document.activeElement)) summary.focus();
    closePreview();
    details.open = false;
  });
}

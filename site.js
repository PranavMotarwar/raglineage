const stages = {
  source: {
    label: "ORIGINAL SOURCE", meta: "PDF · PAGE 2",
    text: "The refund policy states a 30-day window after purchase.",
    reference: "refund-policy.pdf · Refund eligibility"
  },
  chunk: {
    label: "LINEAGE NODE", meta: "DATASET v1.0",
    text: "This indexed passage carries its source reference and recorded transforms.",
    reference: "ln_92af · PDF extraction / chunking"
  },
  answer: {
    label: "RETRIEVED ANSWER", meta: "DATASET v1.0",
    text: "Refunds are available within 30 days of purchase.",
    reference: "refund-policy.pdf · page 2"
  }
};

const nodes = document.querySelectorAll("[data-stage]");
const label = document.querySelector("#stage-label");
const meta = document.querySelector("#stage-meta");
const description = document.querySelector("#stage-text");
const reference = document.querySelector("#stage-ref");

for (const node of nodes) {
  node.addEventListener("click", () => {
    const stage = stages[node.dataset.stage];
    for (const other of nodes) {
      other.setAttribute("aria-pressed", String(node === other));
    }
    label.textContent = stage.label;
    meta.textContent = stage.meta;
    description.textContent = stage.text;
    reference.textContent = stage.reference;
  });
}

const copyStatus = document.querySelector("#copy-status");
for (const button of document.querySelectorAll(".copy")) {
  let reset;
  button.addEventListener("click", async () => {
    const value = button.dataset.copy ??
      document.getElementById(button.dataset.copyTarget).textContent;
    clearTimeout(reset);
    try {
      await navigator.clipboard.writeText(value);
      button.textContent = "Copied";
      copyStatus.textContent = "Copied to clipboard.";
    } catch {
      button.textContent = "Copy failed";
      copyStatus.textContent = "Clipboard unavailable. You can select and copy the text.";
    }
    reset = setTimeout(() => { button.textContent = "Copy"; }, 2200);
  });
}

const versionViews = {
  diff: "One passage changed between v1.0 and v2.0.",
  v1: "This passage appears in the v1.0 snapshot.",
  v2: "This passage appears in the v2.0 snapshot."
};
const versionButtons = document.querySelectorAll("[data-version]");
const revisions = document.querySelectorAll("[data-revision]");
const versionSummary = document.querySelector("#version-summary");

for (const button of versionButtons) {
  button.addEventListener("click", () => {
    const version = button.dataset.version;
    for (const other of versionButtons) {
      other.setAttribute("aria-pressed", String(other === button));
    }
    for (const revision of revisions) {
      revision.hidden = version !== "diff" && revision.dataset.revision !== version;
    }
    versionSummary.textContent = versionViews[version];
  });
}

const canvas = document.querySelector(".canvas");
const pointerMotion = window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)");
canvas.addEventListener("pointermove", (event) => {
  if (!pointerMotion.matches || event.pointerType !== "mouse") return;
  const bounds = canvas.getBoundingClientRect();
  canvas.style.setProperty("--glow-x", `${event.clientX - bounds.left}px`);
  canvas.style.setProperty("--glow-y", `${event.clientY - bounds.top}px`);
});
canvas.addEventListener("pointerleave", () => {
  canvas.style.removeProperty("--glow-x");
  canvas.style.removeProperty("--glow-y");
});

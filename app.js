const TOOL_DETAILS = {
  structured: {
    title: "JSON & XML Viewers",
    body: "Pretty-print, minify, validate syntax errors, and browse nodes in an expandable Tree View with one-click copy or insert into note."
  },
  html: {
    title: "HTML Viewer & Live Preview",
    body: "Edit HTML snippets side-by-side with a live rendered preview (scripts disabled by default for safety), or open the page in your default browser."
  },
  diff: {
    title: "Text Compare (Diff)",
    body: "Compare any two notes from your database—or pasted text—with line-by-line added/removed highlighting, Ignore Case, Ignore Whitespace, and Only Differences filters."
  },
  utils: {
    title: "Text Converters, Hashes & Image Editor",
    body: "Encode/decode Base64, URL, and HTML; transform case, sort or deduplicate lines; inspect word counts, MD5, and SHA-256 hashes; or double-click any note image to crop, rotate, resize, and adjust brightness/contrast."
  }
};

const tabs = document.querySelectorAll(".tab-btn");
const panel = document.getElementById("tab-panel");

if (tabs.length > 0 && panel) {
  tabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.tab;
      const entry = key ? TOOL_DETAILS[key] : null;
      if (!entry) return;

      tabs.forEach((other) => {
        const active = other === btn;
        other.classList.toggle("is-active", active);
        other.setAttribute("aria-selected", active ? "true" : "false");
      });

      panel.replaceChildren();
      const heading = document.createElement("h3");
      heading.textContent = entry.title;
      const paragraph = document.createElement("p");
      paragraph.textContent = entry.body;
      panel.append(heading, paragraph);
    });
  });
}

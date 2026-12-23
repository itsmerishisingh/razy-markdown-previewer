import { parseMarkdown, countWords, readingTimeMinutes } from "./markdown.js";

const editor = document.querySelector("#editor");
const preview = document.querySelector("#preview");
const stats = document.querySelector("#stats");
const toast = document.querySelector("#toast");
const STORAGE_KEY = "razy-markdown-previewer:draft";

const SAMPLE = `# Project notes

Write **Markdown** on the left and see the *live preview* on the right.

## Checklist

- Draft the outline
- Add a [reference link](https://example.com)
- Ship it

> Simple tools, finished properly.

\`inline code\` and fenced blocks are supported too.
`;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 1800);
}

function render() {
  preview.innerHTML = parseMarkdown(editor.value);
  const words = countWords(editor.value);
  stats.textContent = `${words} words · ${readingTimeMinutes(editor.value)} min read`;
  localStorage.setItem(STORAGE_KEY, editor.value);
}

editor.value = localStorage.getItem(STORAGE_KEY) ?? SAMPLE;
editor.addEventListener("input", render);
render();

document.querySelector("#copy-html").addEventListener("click", async () => {
  await navigator.clipboard.writeText(parseMarkdown(editor.value));
  showToast("HTML copied");
});

document.querySelector("#download").addEventListener("click", () => {
  const url = URL.createObjectURL(new Blob([editor.value], { type: "text/markdown" }));
  const link = Object.assign(document.createElement("a"), { href: url, download: "document.md" });
  link.click();
  URL.revokeObjectURL(url);
  showToast("Markdown downloaded");
});

document.querySelector("#clear").addEventListener("click", () => {
  editor.value = "";
  render();
  editor.focus();
});

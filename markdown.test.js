import { test } from "node:test";
import assert from "node:assert/strict";
import { parseMarkdown, escapeHtml, countWords, readingTimeMinutes } from "../src/markdown.js";

test("renders headings, bold, italic and inline code", () => {
  const html = parseMarkdown("# Title\n\nHello **bold**, *italic* and `code`.");
  assert.match(html, /<h1>Title<\/h1>/);
  assert.match(html, /<strong>bold<\/strong>/);
  assert.match(html, /<em>italic<\/em>/);
  assert.match(html, /<code>code<\/code>/);
});

test("escapes raw HTML so scripts cannot run", () => {
  const html = parseMarkdown('<script>alert("x")</script>');
  assert.ok(!html.includes("<script>"));
  assert.match(html, /&lt;script&gt;/);
});

test("only allows safe link protocols", () => {
  assert.match(parseMarkdown("[site](https://example.com)"), /href="https:\/\/example\.com"/);
  assert.match(parseMarkdown("[bad](javascript:alert)"), /href="#"/);
});

test("renders unordered and ordered lists", () => {
  assert.match(parseMarkdown("- one\n- two"), /<ul><li>one<\/li><li>two<\/li><\/ul>/);
  assert.match(parseMarkdown("1. first\n2. second"), /<ol><li>first<\/li><li>second<\/li><\/ol>/);
});

test("renders blockquote, rule and fenced code without formatting inside", () => {
  const html = parseMarkdown("> quoted\n\n---\n\n```\n**not bold** <b>\n```");
  assert.match(html, /<blockquote><p>quoted<\/p><\/blockquote>/);
  assert.match(html, /<hr>/);
  assert.match(html, /<pre><code>\*\*not bold\*\* &lt;b&gt;<\/code><\/pre>/);
});

test("word count and reading time handle empty text", () => {
  assert.equal(countWords(""), 0);
  assert.equal(countWords("one two  three"), 3);
  assert.equal(readingTimeMinutes(""), 0);
  assert.equal(readingTimeMinutes("word ".repeat(201)), 2);
  assert.equal(escapeHtml("<a>"), "&lt;a&gt;");
});

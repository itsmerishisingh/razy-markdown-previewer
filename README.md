# Markdown Previewer

A private, browser-based Markdown editor with a live preview, built by **Rishi Singh (RAZY)**.

![JavaScript](https://img.shields.io/badge/JavaScript-ES%20Modules-f7df1e)
![Tests](https://img.shields.io/badge/tests-node%3Atest-43853d)
![License](https://img.shields.io/badge/license-MIT-blue)

## Features

- Live side-by-side preview as you type
- Headings, bold, italic, strikethrough, links, lists, blockquotes, rules, inline code and fenced code blocks
- Safe rendering: raw HTML is escaped and only `http`, `https` and `mailto` links are allowed
- Word count and estimated reading time
- Draft auto-saved in `localStorage` — nothing leaves your browser
- Copy the rendered HTML, or download the source as a `.md` file
- Responsive layout: editor and preview stack on small screens

## Run locally

```bash
npm start        # serves the folder at http://localhost:3000
```

Or open `index.html` through any static file server. No build step and no dependencies.

## Test

```bash
npm test         # node --test
```

The parser in `src/markdown.js` is pure and covered by unit tests, including HTML-escaping and unsafe-link cases.

## Project structure

```text
index.html          Page markup
styles.css          Responsive dark UI
src/markdown.js     Markdown subset parser (pure, tested)
src/app.js          Editor wiring, autosave, copy/download
tests/              node:test unit tests
```

## Author

Rishi Singh — Full Stack Developer | Product & Brand Designer, Ranchi, Jharkhand, India.
GitHub: [@itsmerishisingh](https://github.com/itsmerishisingh)

## License

MIT — see [LICENSE](LICENSE).

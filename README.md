# Quant portfolio

Static bilingual portfolio for Naufal Azhar. No frameworks, no build step, no third-party runtime requests.

## Files

- `index.html` — page shell, pre-paint theme/language script, and English no-JS fallback content.
- `js/data.js` — single content source for both languages (achievements, education, projects, stack, links).
- `js/strings.js` — EN/ID UI strings only.
- `js/app.js` — theme, language priority, role ordering, order-book and Monte Carlo demos.
- `css/style.css` — tokens, layout, components, print rules.
- `cv.html`, `css/cv.css` — print-friendly bilingual CV generated from the same facts.
- `assets/fonts/` — self-hosted IBM Plex Serif and IBM Plex Mono (400/600 WOFF2).
- `404.html`, `favicon.svg`, `robots.txt`, `.nojekyll`.
- Legacy `JS/main.js` and the old `assets/` images are kept from the previous site but are not loaded or displayed by the rebuilt pages.

## Update content

1. Edit `js/data.js`. This is the source for both languages; an item usually carries `{ en: "...", id: "..." }`.
2. To promote a `queued` achievement into a verified fact, edit that one entry: change `state` from `"queued"` to `"recorded"`, update `title` to the achievement name, remove `target`, `deadline`, and `status`, and add `issuer`, `date` (ISO `YYYY-MM-DD`), `credentialId`, and `url` (use `null` when there is no credential link). The same fields render for both languages.
3. Edit `js/strings.js` only for interface labels; keep both language objects on the same keys.
4. Mirror factual changes in `cv.html` and in the English fallback markup in `index.html` so the no-JS view stays accurate.
5. Keep numerical formulas/demo logic in `js/app.js` unchanged unless the demo specification changes.

## Preview locally

```bash
python3 -m http.server 8766
# open http://127.0.0.1:8766/
```

Language priority: `?lang=en|id`, saved `lang`, browser language (`id`/`in`), then English. Theme priority: saved `theme`, then `prefers-color-scheme`, then light.

## Checks

- No cookies, analytics, or external requests.
- Theme is stored only after a manual click; a language opened with `?lang` is not written to storage.
- Print view forces light tokens, expands all project details, hides controls/demos, and prints external URLs.

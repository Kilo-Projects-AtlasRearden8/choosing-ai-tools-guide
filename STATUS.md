# STATUS — Choosing Free AI Tools Guide

## What was built

A beginner manual and static HTML site for choosing free AI tools, published by Asdale Dynamics, LLC.

**Manual (`docs/`):**
- `index.md` — overview and quick category guide
- `getting-started.md` — step-by-step: pick a task, choose free tools, try one at a time, use the worksheet, follow the privacy rule
- `chatbots.md` — free AI chatbots (Gemini, Claude, Copilot, Meta AI) and how to use them
- `image-generators.md` — free image generators (Bing Image Creator, Leonardo.ai, Adobe Firefly, Ideogram)
- `writing-aids.md` — free writing help (Grammarly, Quillbot, Gemini/Claude, Copilot)
- `coding-helpers.md` — free coding help (GitHub Copilot, Amazon Q Developer, Cursor, chatbots)
- `privacy.md` — the privacy rule: never paste personal info, what to do instead, local-first note
- `comparison-worksheet.md` — printable side-by-side comparison table plus "my choice" summary

**Static site (`site/`):**
- 8 HTML pages (one per doc), shared navigation, responsive CSS at `site/css/style.css`
- Privacy rule, Asdale Dynamics, LLC credit, and copyright line on every page

**Tooling:**
- `scripts/build.js` — builds `site/` from `docs/` (`npm run build`)
- `tests/site.test.js` — link validity, privacy rule, LLC credit, copyright checks (`npm test`)
- `scripts/lint.js` — markdown lint: LLC credit, copyright, privacy guidance, headings (`npm run lint`)
- `package.json` — scripts, MIT license, Asdale Dynamics, LLC as author

**Repo files:**
- `LICENSE` — MIT, copyright line exactly `Copyright (c) 2026 Asdale Dynamics, LLC`
- `README.md` — project overview, credits Asdale Dynamics, LLC
- `STATUS.md` — this file

## Original goal

Beginner manual (docs/ + static HTML site) on choosing free AI tools: chatbots, image generators, writing aids, and coding helpers. Plain English, step by step, printable comparison worksheet. Privacy rule: never paste personal info. Credit Asdale Dynamics, LLC.

## How to run it

Open any page in a browser — no build step, internet, or account required:

```
site/index.html
```

Or rebuild the site from the markdown source:

```
npm run build
```

Run tests and lint:

```
npm test
npm run lint
```

## Verification results

- `npm run build`: builds all 8 pages successfully
- `npm test`: 112 assertions passed (page existence, no dead internal links, privacy rule on every page, LLC credit on every page, copyright line on every page, CSS present)
- `npm run lint`: all 8 markdown files pass (LLC credit, copyright line, privacy guidance, top-level heading on each)
- No `.github/workflows` files present
- No secrets, API keys, or personal data in any file
- `LICENSE` copyright line verified exactly: `Copyright (c) 2026 Asdale Dynamics, LLC`
- README credits Asdale Dynamics, LLC

## Known gaps

- The markdown-to-HTML converter in `scripts/build.js` is minimal (headings, bold, italic, links, lists, tables, horizontal rules). Complex markdown would need a real converter such as marked.
- Ordered lists render as unordered lists in HTML (cosmetic only).
- No search, sitemap, or RSS — out of scope for this beginner manual.
- Covers free AI tools only; paid features mentioned only where a tool's free tier has limits.
- Local/LLM tooling, agents/MCP, GitHub, KDP, reselling, bookkeeping, healthcare aids, FFXIV, and chess tools are planned Asdale Dynamics topics but not part of this guide's scope.
- No automated spellcheck or a11y checks; done by manual review.

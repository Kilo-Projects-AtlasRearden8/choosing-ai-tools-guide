const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const DOCS = path.join(ROOT, "docs");
const SITE = path.join(ROOT, "site");
const CSS_SOURCE = path.join(SITE, "css", "style.css");

const PAGES = [
  { file: "index.md", title: "Choosing Free AI Tools — Beginner Manual" },
  { file: "getting-started.md", title: "Getting Started — Choosing Your First AI Tool" },
  { file: "chatbots.md", title: "Chatbots — Free AI Chat Tools" },
  { file: "image-generators.md", title: "Image Generators — Free AI Art Tools" },
  { file: "writing-aids.md", title: "Writing Aids — Free AI Writing Help" },
  { file: "coding-helpers.md", title: "Coding Helpers — Free AI Code Tools" },
  { file: "privacy.md", title: "Privacy Rule — Never Paste Personal Info" },
  { file: "comparison-worksheet.md", title: "Printable Comparison Worksheet" },
];

function readFile(file) {
  return fs.readFileSync(file, "utf8");
}

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

// Very small markdown-to-HTML converter. Handles headings, bold, links,
// paragraphs, lists, tables, and horizontal rules. Good enough for these docs.
function markdownToHtml(md) {
  let html = md
    .replace(/^#{1,6}\s+(.*?)$/gm, (m, text) => {
      const level = m.match(/^#+/)[0].length;
      return `<h${level}>${escapeHtml(text)}</h${level}>`;
    })
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.*?)\*/g, "<em>$1</em>")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>')
    .replace(/^-\s+(.*?)$/gm, "<li>$1</li>")
    .replace(/^(\d+)\.\s+(.*?)$/gm, "<li>$2</li>");

  // Wrap consecutive <li> lines in <ul>
  let inList = false;
  html = html
    .split("\n")
    .map((line) => {
      if (/^<li>/.test(line)) {
        if (!inList) {
          inList = true;
          return "<ul>\n" + line;
        }
        return line;
      }
      if (inList) {
        inList = false;
        return "</ul>\n" + line;
      }
      return line;
    })
    .join("\n");
  if (inList) {
    html += "\n</ul>";
  }

  // Tables
  html = html.replace(
    /^\|(.+)\|\n\|(:?-+:?\s*\|)+$/gm,
    (block) => {
      const rows = block.trim().split("\n");
      const header = rows[0];
      const body = rows.slice(2);
      const cells = (row) =>
        row
          .split("|")
          .slice(1, -1)
          .map((c) => `<td>${escapeHtml(c.trim())}</td>`)
          .join("");
      const headerCells = header
        .split("|")
        .slice(1, -1)
        .map((c) => `<th>${escapeHtml(c.trim())}</th>`)
        .join("");
      return `<table><thead><tr>${headerCells}</tr></thead><tbody>${body.map((r) => `<tr>${cells(r)}</tr>`).join("")}</tbody></table>`;
    }
  );

  // Horizontal rule
  html = html.replace(/^---$/gm, "<hr>");

  // Paragraphs: wrap non-empty lines not already in block tags
  html = html
    .split("\n")
    .map((line) => {
      const trimmed = line.trim();
      if (!trimmed) return "";
      if (
        trimmed.startsWith("<h") ||
        trimmed.startsWith("<li>") ||
        trimmed.startsWith("<ul>") ||
        trimmed.startsWith("</ul>") ||
        trimmed.startsWith("<table>") ||
        trimmed.startsWith("<thead>") ||
        trimmed.startsWith("<tbody>") ||
        trimmed.startsWith("<tr>") ||
        trimmed.startsWith("<th>") ||
        trimmed.startsWith("<td>") ||
        trimmed.startsWith("</table>") ||
        trimmed.startsWith("</thead>") ||
        trimmed.startsWith("</tbody>") ||
        trimmed.startsWith("</tr>") ||
        trimmed.startsWith("<hr>")
      ) {
        return line;
      }
      return `<p>${line}</p>`;
    })
    .join("\n");

  return html;
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function pageTemplate(title, body, active) {
  const nav = PAGES.map(
    (p) => {
      const isActive = p.file.replace(".md", ".html") === active ? ' class="active"' : "";
      const href = p.file === "index.md" ? "index.html" : p.file.replace(".md", ".html");
      return `<li><a href="${href}"${isActive}>${escapeHtml(p.title)}</a></li>`;
    }
  ).join("");

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(title)} — Choosing Free AI Tools</title>
<link rel="stylesheet" href="css/style.css">
</head>
<body>
<header class="site-header">
<div class="wrapper">
<h1><a href="index.html">Choosing Free AI Tools</a></h1>
<p class="tagline">A plain-English beginner manual from Asdale Dynamics, LLC</p>
<nav>
<ul class="nav-list">${nav}</ul>
</nav>
</div>
</header>

<main class="wrapper">
<article>${body}</article>
</main>

<footer class="site-footer">
<div class="wrapper">
<p><strong>Privacy rule:</strong> Never paste personal information (names, addresses, phone numbers, emails, passwords, bank details, health information) into an AI tool.</p>
<p>Published by <strong>Asdale Dynamics, LLC</strong> (Indiana, formed October 2026). Part of the beginner-friendly AI education line from Dylan Asdale, registered nurse turned AI author. Copyright (c) 2026 Asdale Dynamics, LLC.</p>
</div>
</footer>
</body>
</html>`;
}

function main() {
  ensureDir(SITE);
  fs.copyFileSync(CSS_SOURCE, path.join(SITE, "css", "style.css"));

  let results = [];
  for (const page of PAGES) {
    const md = readFile(path.join(DOCS, page.file));
    const body = markdownToHtml(md);
    const html = pageTemplate(page.title, body, page.file.replace(".md", ".html"));
    const outFile = page.file === "index.md" ? "index.html" : page.file.replace(".md", ".html");
    fs.writeFileSync(path.join(SITE, outFile), html);
    results.push(outFile);
  }

  console.log(`Built ${results.length} pages:`);
  results.forEach((f) => console.log(`  site/${f}`));
}

main();

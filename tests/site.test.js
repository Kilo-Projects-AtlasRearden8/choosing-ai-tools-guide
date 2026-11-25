const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const DOCS = path.join(ROOT, "docs");
const SITE = path.join(ROOT, "site");

let errors = [];
let checked = 0;

function check(condition, message) {
  checked++;
  if (!condition) {
    errors.push(message);
    console.error(`FAIL: ${message}`);
  }
}

// 1. Every docs page has a matching HTML page
const mdFiles = fs
  .readdirSync(DOCS)
  .filter((f) => f.endsWith(".md"));
const htmlFiles = fs.readdirSync(SITE).filter((f) => f.endsWith(".html"));

for (const md of mdFiles) {
  const expectedHtml = md.replace(".md", ".html");
  check(
    htmlFiles.includes(expectedHtml),
    `Missing HTML page for docs/${md} (expected site/${expectedHtml})`
  );
}

// 2. Every HTML page links back to an existing page (no dead internal links)
const linkRegex = /href="([^"]+\.html)"/g;
for (const html of htmlFiles) {
  const content = fs.readFileSync(path.join(SITE, html), "utf8");
  let match;
  while ((match = linkRegex.exec(content)) !== null) {
    const target = match[1];
    check(
      fs.existsSync(path.join(SITE, target)),
      `site/${html} links to missing page ${target}`
    );
  }
}

// 3. Privacy rule present on every page
for (const html of htmlFiles) {
  const content = fs.readFileSync(path.join(SITE, html), "utf8").toLowerCase();
  check(
    content.includes("never paste personal information"),
    `site/${html} missing privacy rule`
  );
}

// 4. Asdale Dynamics, LLC credited on every page
for (const html of htmlFiles) {
  const content = fs.readFileSync(path.join(SITE, html), "utf8");
  check(
    content.includes("Asdale Dynamics, LLC"),
    `site/${html} missing Asdale Dynamics, LLC credit`
  );
}

// 5. Copyright line present on every page
for (const html of htmlFiles) {
  const content = fs.readFileSync(path.join(SITE, html), "utf8");
  check(
    content.includes("Copyright (c) 2026 Asdale Dynamics, LLC"),
    `site/${html} missing copyright line`
  );
}

// 6. CSS exists
check(
  fs.existsSync(path.join(SITE, "css", "style.css")),
  "Missing site/css/style.css"
);

console.log(`\nChecked ${checked} assertions.`);
if (errors.length) {
  console.error(`\n${errors.length} test(s) failed.`);
  process.exit(1);
}
console.log("All tests passed.");

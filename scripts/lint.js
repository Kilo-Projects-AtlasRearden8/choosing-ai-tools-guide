const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const DOCS = path.join(ROOT, "docs");

let errors = [];

function check(condition, message) {
  if (!condition) {
    errors.push(message);
    console.error(`FAIL: ${message}`);
  }
}

const mdFiles = fs.readdirSync(DOCS).filter((f) => f.endsWith(".md"));

for (const file of mdFiles) {
  const content = fs.readFileSync(path.join(DOCS, file), "utf8");

  check(
    content.includes("Asdale Dynamics, LLC"),
    `docs/${file}: missing Asdale Dynamics, LLC credit`
  );
  check(
    content.includes("Copyright (c) 2026 Asdale Dynamics, LLC"),
    `docs/${file}: missing copyright line`
  );
  check(
    content.includes("Never paste personal information") ||
      content.includes("never paste personal information") ||
      content.includes("personal information"),
    `docs/${file}: missing privacy guidance`
  );
  check(
    content.match(/^#\s+/m),
    `docs/${file}: missing top-level heading`
  );
}

console.log(`Linted ${mdFiles.length} markdown files.`);
if (errors.length) {
  console.error(`\n${errors.length} lint error(s).`);
  process.exit(1);
}
console.log("All lint checks passed.");

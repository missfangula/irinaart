#!/usr/bin/env node
/**
 * One-time: read src/config/gallery.ts and write gallery.yaml (project root)
 * with simplified format: file, title, medium per painting (no repeated paths).
 */
const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const tsPath = path.join(root, "src/config/gallery.ts");
const yamlPath = path.join(root, "gallery.yaml");

const content = fs.readFileSync(tsPath, "utf8");

const artistMatch = content.match(/artistName: "([^"]+)"/);
const descMatch = content.match(/description:\s*\n\s*"([^"]+)"/);
const artistName = (artistMatch && artistMatch[1]) || "Irina Papuc";
const description = (descMatch && descMatch[1]) || "";

const between = content.indexOf("sections: [") + "sections: [".length;
const end = content.indexOf("\n  ],\n  secondaryNav", between);
const mid = content.slice(between, end);
const blocks = mid.split(/\n    \{\n      slug: /).filter(Boolean);

const sections = [];
for (const block of blocks) {
  const slugMatch = block.match(/^"([^"]+)",/);
  const titleMatch = block.match(/title: "((?:[^"\\]|\\.)*)"/);
  const paintingsStart = block.indexOf("paintings: [") + "paintings: [".length;
  const paintingsEnd = block.lastIndexOf("]");
  const paintingsBlock = block.slice(paintingsStart, paintingsEnd);
  const slug = slugMatch ? slugMatch[1] : "";
  const title = titleMatch ? titleMatch[1].replace(/\\"/g, '"') : "";
  const paintRe = /src: "\/paintings\/[^"]+\/([^"]+)",\s*title: "((?:[^"\\]|\\.)*)",\s*medium: "([^"]*)"/g;
  const paintings = [];
  let pm;
  while ((pm = paintRe.exec(paintingsBlock)) !== null) {
    paintings.push({
      file: pm[1],
      title: pm[2].replace(/\\"/g, '"'),
      medium: pm[3],
    });
  }
  sections.push({ slug, title, paintings });
}

function escapeYamlStr(s) {
  if (/[:\n"\\#]/.test(s) || s.includes("'")) return JSON.stringify(s);
  return s;
}

const lines = [];
lines.push("artistName: " + JSON.stringify(artistName));
lines.push("description: " + JSON.stringify(description));
lines.push("");
lines.push("secondaryNav:");
lines.push("  - { title: Prints, href: /prints }");
lines.push("  - { title: Bio, href: /bio }");
lines.push("  - { title: CV, href: /cv }");
lines.push("");
lines.push("sections:");
for (const sec of sections) {
  lines.push("  - slug: " + JSON.stringify(sec.slug));
  lines.push("    title: " + JSON.stringify(sec.title));
  lines.push("    paintings:");
  for (const p of sec.paintings) {
    lines.push("      - file: " + JSON.stringify(p.file));
    lines.push("        title: " + JSON.stringify(p.title));
    lines.push("        medium: " + JSON.stringify(p.medium));
  }
}

fs.writeFileSync(yamlPath, lines.join("\n"), "utf8");
console.log("Wrote", yamlPath, "with", sections.length, "sections");

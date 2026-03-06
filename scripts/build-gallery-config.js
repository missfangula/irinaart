#!/usr/bin/env node
/**
 * Read gallery.yaml from project root and generate src/config/gallery.generated.ts
 * so the app gets full config with src = /paintings/{slug}/{file}.
 * Run before dev/build (e.g. npm run build:config).
 */
const fs = require("fs");
const path = require("path");
const yaml = require("yaml");

const root = path.resolve(__dirname, "..");
const yamlPath = path.join(root, "gallery.yaml");
const outPath = path.join(root, "src/config/gallery.generated.ts");

const raw = fs.readFileSync(yamlPath, "utf8");
const data = yaml.parse(raw);

const sections = (data.sections || []).map((sec) => {
  const slug = sec.slug || "";
  const paintings = (sec.paintings || []).map((p) => ({
    src: `/paintings/${slug}/${p.file}`,
    title: p.title || "",
    medium: p.medium || "Acrylic on canvas",
  }));
  return {
    slug,
    title: sec.title || slug,
    paintings,
  };
});

const secondaryNav = data.secondaryNav || [
  { title: "Prints", href: "/prints" },
  { title: "Bio", href: "/bio" },
  { title: "CV", href: "/cv" },
];

function esc(s) {
  return (s || "").replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\n/g, "\\n");
}

const lines = [
  "// Generated from gallery.yaml – do not edit by hand.",
  "// Edit gallery.yaml in the project root and run: npm run build:config",
  "",
  "const config = {",
  "  artistName: \"" + esc(data.artistName) + "\",",
  "  description: \"" + esc(data.description) + "\",",
  "  sections: [",
];

for (const sec of sections) {
  lines.push("    {");
  lines.push("      slug: \"" + esc(sec.slug) + "\",");
  lines.push("      title: \"" + esc(sec.title) + "\",");
  lines.push("      paintings: [");
  for (const p of sec.paintings) {
    lines.push("        { src: \"" + esc(p.src) + "\", title: \"" + esc(p.title) + "\", medium: \"" + esc(p.medium) + "\" },");
  }
  lines.push("      ],");
  lines.push("    },");
}

lines.push("  ],");
lines.push("  secondaryNav: [");
for (const link of secondaryNav) {
  const raw = link.href || "";
  const href = raw.startsWith("http") ? raw : raw.startsWith("/") ? raw : "/" + raw;
  lines.push("    { title: \"" + esc(link.title) + "\", href: \"" + esc(href) + "\" },");
}
lines.push("  ],");
lines.push("};");
lines.push("");
lines.push("export default config;");

fs.writeFileSync(outPath, lines.join("\n"), "utf8");
console.log("Wrote", outPath, "(" + sections.length, "sections)");

#!/usr/bin/env node
// Post-build step for the Hostinger static output: give every prerendered
// page its own canonical link and og:url, derived from the page's path.
// The root route's head is rendered once with the entry location, so
// per-page canonicals cannot come from the router head; they are injected
// here, into the built HTML, on every build.
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";

const ROOT = ".output/public";
const ORIGIN = "https://extropyengine.com";

function walk(dir) {
  const out = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) out.push(...walk(full));
    else if (entry === "index.html") out.push(full);
  }
  return out;
}

let touched = 0;
for (const file of walk(ROOT)) {
  const dir = relative(ROOT, join(file, ".."));
  const path = dir === "" ? "/" : `/${dir.split("\\").join("/")}/`;
  const canonical = `${ORIGIN}${path}`;
  let html = readFileSync(file, "utf8");
  if (!html.includes("</head>")) continue;
  let next = html;
  if (!next.includes('rel="canonical"')) {
    next = next.replace(
      "</head>",
      `<link rel="canonical" href="${canonical}"/></head>`,
    );
  }
  if (!next.includes('property="og:url"')) {
    next = next.replace(
      "</head>",
      `<meta property="og:url" content="${canonical}"/></head>`,
    );
  }
  if (next !== html) {
    writeFileSync(file, next);
    touched += 1;
  }
}
console.log(`Canonical + og:url injected into ${touched} page(s).`);

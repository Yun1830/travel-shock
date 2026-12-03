import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const [mode] = process.argv.slice(2);
assert(["preview", "production"].includes(mode), "Usage: node scripts/verify-seo.mjs preview|production");
const production = mode === "production";
const origin = "https://www.travel-shock.win";
const folder = production ? "out-production" : "out";
const read = name => readFileSync(resolve(folder, name), "utf8");
const sitemap = read("sitemap.xml");
const robots = read("robots.txt");
const paths = ["/", "/tools/tokyo-subway", "/tools/trip-budget", "/tools/exchange", "/privacy"];
const titles = new Set();
const descriptions = new Set();

for (const path of paths) {
  const html = read(path === "/" ? "index.html" : `${path.slice(1)}.html`);
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
  assert(title && !titles.has(title), `Missing or duplicate title for ${path}`);
  assert(description && !descriptions.has(description), `Missing or duplicate description for ${path}`);
  titles.add(title);
  descriptions.add(description);
  const canonicals = [...html.matchAll(/<link rel="canonical" href="([^"]+)"/g)].map(match => new URL(match[1]).href);
  assert.deepEqual(canonicals, production ? [origin + path] : [], `Canonical for ${path}`);
  const directives = [...html.matchAll(/<meta name="robots" content="([^"]+)"/g)].map(match => match[1]);
  assert(directives.length && directives.every(value => value === (production ? "index, follow" : "noindex, nofollow")), `Robots meta for ${path}`);
}

const locations = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
assert.deepEqual(locations.sort(), production ? paths.map(path => origin + path).sort() : []);
assert.match(robots, /^Allow:\s*\/$/im);
assert.doesNotMatch(robots, /^Disallow:/im);
assert.deepEqual(robots.match(/^Sitemap:.*$/gim) ?? [], production ? [`Sitemap: ${origin}/sitemap.xml`] : []);
const result = read("result.html");
assert(result.includes(`name="robots" content="${production ? "noindex, follow" : "noindex, nofollow"}"`));
assert(!result.includes('rel="canonical"'));
assert(read("404.html").includes('name="robots" content="noindex'));
console.log(`${mode}: title, description, canonical, robots, sitemap, result and 404 passed`);

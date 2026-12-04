import { copyFileSync, existsSync, readdirSync } from "node:fs";
import { join, relative } from "node:path";

const output = process.env.TRAVEL_SHOCK_SEO === "production" ? "out-production" : "out";

function addFlatSegmentFiles(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const path = join(directory, entry.name);
    if (!entry.name.startsWith("__next.")) {
      addFlatSegmentFiles(path);
      continue;
    }

    // Static Next.js navigation requests dot-separated segment filenames on every OS.
    for (const segment of readdirSync(path, { recursive: true, withFileTypes: true })) {
      if (!segment.isFile() || !segment.name.endsWith(".txt")) continue;
      const source = join(segment.parentPath, segment.name);
      const target = join(directory, relative(directory, source).replace(/[\\/]/g, "."));
      if (!existsSync(target)) copyFileSync(source, target);
    }
  }
}

addFlatSegmentFiles(output);

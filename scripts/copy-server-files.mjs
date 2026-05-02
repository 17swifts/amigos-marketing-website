/**
 * Copies runtime server files (PHP scripts) from server/ into dist/ after the
 * Astro build. The PHP file is kept out of public/ so it doesn't get served
 * as a raw static asset by the local Astro dev server.
 *
 * Run automatically as `postbuild` from package.json.
 */

import { readdir, copyFile, mkdir, stat } from "node:fs/promises";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const SRC = join(ROOT, "server");
const DEST = join(ROOT, "dist");

async function copyTree(srcDir, destDir) {
  if (!existsSync(srcDir)) return;
  await mkdir(destDir, { recursive: true });
  const entries = await readdir(srcDir, { withFileTypes: true });
  for (const entry of entries) {
    const srcPath = join(srcDir, entry.name);
    const destPath = join(destDir, entry.name);
    if (entry.isDirectory()) {
      await copyTree(srcPath, destPath);
    } else {
      await copyFile(srcPath, destPath);
      const s = await stat(destPath);
      console.log(`copied  server/${entry.name}  →  dist/${entry.name}  (${s.size} bytes)`);
    }
  }
}

if (!existsSync(DEST)) {
  console.error("dist/ does not exist — run `astro build` first.");
  process.exit(1);
}

await copyTree(SRC, DEST);

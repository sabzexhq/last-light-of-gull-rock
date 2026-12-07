// The Last Light of Gull Rock — make.fun entry point (Node 22).
//
// The grader runs `node /bot/main.ts` with no network on a read-only copy
// of this repository, and an empty writable $MAKEFUN_OUTPUT_DIR. This
// program copies the playable game, its screenshots and its dossier into
// the output directory so the AI judge can see exactly what the entry is.
// It writes nothing else, reads nothing outside its own repository, and is
// fully deterministic: the same input always produces the same output.

import { cpSync, chmodSync, mkdirSync, readdirSync, statSync, writeFileSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { join, dirname, basename } from "node:path";
import { fileURLToPath } from "node:url";

const repoDir: string = dirname(fileURLToPath(import.meta.url));
const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? join(repoDir, "out");

const FILES: Array<[string, string]> = [
  ["game", "game"],
  ["screenshots", "screenshots"],
  ["dossier.md", "dossier.md"],
  ["README.md", "README.md"],
  ["LICENSE", "LICENSE"],
];

function sha256(path: string): string {
  return createHash("sha256").update(readFileSync(path)).digest("hex");
}

function listFiles(dir: string, base: string): string[] {
  const out: string[] = [];
  for (const name of readdirSync(dir).sort()) {
    const p = join(dir, name);
    const rel = base ? `${base}/${name}` : name;
    if (statSync(p).isDirectory()) out.push(...listFiles(p, rel));
    else out.push(rel);
  }
  return out;
}

function main(): void {
  mkdirSync(outDir, { recursive: true });
  const manifest: Array<{ path: string; bytes: number; sha256: string }> = [];

  for (const [src, dest] of FILES) {
    const srcPath = join(repoDir, src);
    const destPath = join(outDir, dest);
    cpSync(srcPath, destPath, { recursive: true, dereference: true });
    // The grader reads /output as another user: everything must be world-readable.
    const st = statSync(destPath);
    if (st.isDirectory()) {
      chmodSync(destPath, 0o755);
      for (const rel of listFiles(destPath, "")) {
        const p = join(destPath, rel);
        if (statSync(p).isDirectory()) chmodSync(p, 0o755);
        else {
          chmodSync(p, 0o644);
          manifest.push({ path: `${dest}/${rel}`, bytes: statSync(p).size, sha256: sha256(p) });
        }
      }
    } else {
      chmodSync(destPath, 0o644);
      manifest.push({ path: dest, bytes: st.size, sha256: sha256(destPath) });
    }
  }

  manifest.sort((a, b) => (a.path < b.path ? -1 : 1));
  const manifestText = JSON.stringify({ game: "The Last Light of Gull Rock", files: manifest }, null, 2) + "\n";
  writeFileSync(join(outDir, "manifest.json"), manifestText);
  chmodSync(join(outDir, "manifest.json"), 0o644);

  const totalBytes = manifest.reduce((n, f) => n + f.bytes, 0);
  console.log(`gull-rock: wrote ${manifest.length} files (${totalBytes} bytes) to ${outDir}`);
  for (const f of manifest) console.log(`  ${f.path} (${f.bytes} bytes)`);
}

main();

import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";

const ROOT = import.meta.dirname;

// The vibe of this codebase, in one line: a program whose entire job is
// describing its own vibe, then waiting around like it just fetched its
// own leash.
const ENTRY =
  "My codebase is one main.ts that writes a single sentence about its own vibe into entry.txt, then sits there like a dog that fetched its own leash.";

function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (!env) return join(ROOT, "out");
  return isAbsolute(env) ? env : resolve(ROOT, env);
}

const dir = outputDir();
// Never delete the output directory: the grader mounts it as a volume.
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${join(dir, "entry.txt")}`);

// Links each `.agents/skills/<name>` into `.claude/skills/<name>`.
// Committed tree: `.agents/skills` (Codex, Antigravity). Claude Code reads only `.claude/skills`.
// Offline and idempotent: junctions on Windows, relative symlinks elsewhere.
// Run by the Claude Code SessionStart hook (.claude/settings.json).
import {
  existsSync,
  lstatSync,
  mkdirSync,
  readdirSync,
  readlinkSync,
  rmSync,
  symlinkSync,
} from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const isWindows = process.platform === 'win32';

// Windows junction targets may come back with a long-path prefix, other drive-letter case
// or a trailing slash.
const LONG_PATH_PREFIX = '\\\\?\\';
const normalize = (path) => {
  const resolved = resolve(path.startsWith(LONG_PATH_PREFIX) ? path.slice(4) : path);
  return isWindows ? resolved.toLowerCase() : resolved;
};

function pointsTo(link, target) {
  try {
    return normalize(resolve(dirname(link), readlinkSync(link))) === normalize(target);
  } catch {
    return false;
  }
}

function linkSkills(directory) {
  const source = join(directory, '.agents', 'skills');
  if (!existsSync(source)) return;

  const dest = join(directory, '.claude', 'skills');
  mkdirSync(dest, { recursive: true });
  const names = readdirSync(source, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);

  let created = 0;
  for (const name of names) {
    const target = join(source, name);
    const link = join(dest, name);
    const stat = lstatSync(link, { throwIfNoEntry: false });
    if (stat && !stat.isSymbolicLink()) continue; // real directory: leave it alone
    if (stat && pointsTo(link, target)) continue;
    if (stat) rmSync(link);
    if (isWindows) symlinkSync(target, link, 'junction');
    else symlinkSync(relative(dest, target), link, 'dir');
    created++;
  }

  // Drop links whose skill no longer exists in `.agents/skills`.
  for (const entry of readdirSync(dest)) {
    const link = join(dest, entry);
    if (lstatSync(link).isSymbolicLink() && !names.includes(entry)) rmSync(link);
  }

  if (created) console.log(`link-skills: linked ${created} skill(s)`);
}

for (const directory of ['.', 'apps/web', 'packages/convex', 'packages/ui']) {
  linkSkills(resolve(root, directory));
}

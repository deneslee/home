// Links every `**/.agents/skills/<name>` into the sibling `.claude/skills/<name>`.
// Committed tree: `.agents/skills` (Codex, Antigravity). Claude Code reads only `.claude/skills`.
// Offline and idempotent: junctions on Windows, relative symlinks elsewhere. Run by the
// Claude Code SessionStart hook and by `postinstall`.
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
const skip = new Set(['node_modules', '.git', 'dist', '.output', '.tanstack', '.claude']);
const isWindows = process.platform === 'win32';

function findAgentSkillDirs(dir, found = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory() || skip.has(entry.name)) continue;
    const path = join(dir, entry.name);
    if (entry.name === '.agents') {
      const skills = join(path, 'skills');
      if (existsSync(skills)) found.push(skills);
      continue;
    }
    findAgentSkillDirs(path, found);
  }
  return found;
}

function pointsTo(link, target) {
  try {
    return resolve(dirname(link), readlinkSync(link)) === target;
  } catch {
    return false;
  }
}

let created = 0;
for (const source of findAgentSkillDirs(root)) {
  const dest = join(dirname(dirname(source)), '.claude', 'skills');
  mkdirSync(dest, { recursive: true });
  const names = readdirSync(source, { withFileTypes: true })
    .filter((e) => e.isDirectory())
    .map((e) => e.name);

  for (const name of names) {
    const target = join(source, name);
    const link = join(dest, name);
    const stat = lstatSync(link, { throwIfNoEntry: false });
    if (stat?.isSymbolicLink() && pointsTo(link, target)) continue;
    if (stat && !stat.isSymbolicLink()) continue; // real directory: leave it alone
    if (stat) rmSync(link);
    symlinkSync(isWindows ? target : relative(dest, target), link, isWindows ? 'junction' : 'dir');
    created++;
  }

  // Drop links whose skill no longer exists in `.agents/skills`.
  for (const entry of readdirSync(dest, { withFileTypes: true })) {
    const link = join(dest, entry.name);
    if (lstatSync(link).isSymbolicLink() && !names.includes(entry.name)) rmSync(link);
  }
}

if (created) console.log(`link-skills: linked ${created} skill(s)`);

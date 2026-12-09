import { existsSync, readdirSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import process from 'node:process';

const ROOT = resolve(import.meta.dirname, '..');
const NUMBERED_RE = /^(\d+)\./;

/**
 * Finds `content/` directories inside workspace packages (`docs`, `playground`, etc.).
 */
function findContentRoots(rootDir) {
  const roots = [];
  for (const entry of readdirSync(rootDir, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name.startsWith('.') || entry.name === 'node_modules') {
      continue;
    }
    const candidate = join(rootDir, entry.name, 'content');
    if (existsSync(candidate)) {
      roots.push(candidate);
    }
  }
  return roots;
}

/**
 * Recursively checks every directory under `dir`.
 * When a directory contains 10 or more numbered entries (`<n>.<name>`), every
 * numeric prefix must be zero-padded to at least `String(maxNumber).length` digits
 * so Nuxt Content v3's lexicographical ordering matches numeric order.
 */
function checkDirectory(dir, errors) {
  const entries = readdirSync(dir, { withFileTypes: true });
  const numbered = [];

  for (const entry of entries) {
    const fullPath = join(dir, entry.name);
    if (entry.isDirectory()) {
      checkDirectory(fullPath, errors);
    }

    const match = NUMBERED_RE.exec(entry.name);
    if (match) {
      numbered.push({
        name: entry.name,
        prefix: match[1],
        num: Number.parseInt(match[1], 10),
      });
    }
  }

  if (numbered.length >= 10) {
    const maxNum = Math.max(...numbered.map(item => item.num), numbered.length);
    const requiredWidth = Math.max(2, String(maxNum).length);
    const bad = numbered.filter(item => item.prefix.length < requiredWidth);

    if (bad.length > 0) {
      const relDir = relative(ROOT, dir);
      errors.push(
        `${relDir} has ${numbered.length} numbered entries; prefixes must be zero-padded to ${requiredWidth} digits (found: ${bad.map(item => item.name).join(', ')})`,
      );
    }
  }
}

const contentRoots = findContentRoots(ROOT);
const errors = [];

for (const contentRoot of contentRoots) {
  checkDirectory(contentRoot, errors);
}

if (errors.length > 0) {
  console.error('Content ordering check failed:');
  for (const error of errors) {
    console.error(`  - ${error}`);
  }
  process.exit(1);
}

console.log(`Content ordering check passed (${contentRoots.map(r => relative(ROOT, r)).join(', ')}).`);

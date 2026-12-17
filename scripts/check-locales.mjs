import { readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import process from 'node:process';

const ROOT = resolve(import.meta.dirname, '..');
const LOCALES_DIR = join(ROOT, 'layer', 'i18n', 'locales');
const BASE_LOCALE = 'en.json';
const PLACEHOLDER_RE = /\{(\w+)\}/g;

/**
 * Flattens a nested locale object into a map of dot-separated leaf keys to values.
 */
function flattenLocale(obj, prefix = '', result = new Map()) {
  for (const [key, value] of Object.entries(obj)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (value !== null && typeof value === 'object' && !Array.isArray(value)) {
      flattenLocale(value, path, result);
    } else {
      result.set(path, value);
    }
  }
  return result;
}

function extractPlaceholders(str) {
  if (typeof str !== 'string') {
    return [];
  }
  return [...str.matchAll(PLACEHOLDER_RE)].map(match => match[1]).sort();
}

const files = readdirSync(LOCALES_DIR)
  .filter(name => name.endsWith('.json'))
  .sort();

if (!files.includes(BASE_LOCALE)) {
  console.error(`Base locale file not found: ${join(LOCALES_DIR, BASE_LOCALE)}`);
  process.exit(1);
}

const baseData = JSON.parse(readFileSync(join(LOCALES_DIR, BASE_LOCALE), 'utf8'));
const baseMap = flattenLocale(baseData);
const errors = [];

for (const file of files) {
  const filePath = join(LOCALES_DIR, file);
  const data = JSON.parse(readFileSync(filePath, 'utf8'));
  const map = flattenLocale(data);

  const missing = [];
  const extra = [];
  const empty = [];
  const placeholderMismatches = [];

  for (const [key, baseValue] of baseMap.entries()) {
    if (!map.has(key)) {
      missing.push(key);
      continue;
    }

    const value = map.get(key);
    if (typeof value !== 'string' || !value.trim()) {
      empty.push(key);
      continue;
    }

    const expectedVars = extractPlaceholders(baseValue);
    const actualVars = extractPlaceholders(value);
    if (expectedVars.join(',') !== actualVars.join(',')) {
      placeholderMismatches.push(`${key} (expected {${expectedVars.join(', ')}}, got {${actualVars.join(', ')}})`);
    }
  }

  for (const key of map.keys()) {
    if (!baseMap.has(key)) {
      extra.push(key);
    }
  }

  if (missing.length || extra.length || empty.length || placeholderMismatches.length) {
    errors.push({ file, missing, extra, empty, placeholderMismatches });
  }
}

if (errors.length > 0) {
  console.error(`Locale parity check failed against ${BASE_LOCALE} (${baseMap.size} keys):`);
  for (const err of errors) {
    console.error(`\n  ${err.file}:`);
    if (err.missing.length) {
      console.error(`    missing (${err.missing.length}): ${err.missing.join(', ')}`);
    }
    if (err.extra.length) {
      console.error(`    extra (${err.extra.length}): ${err.extra.join(', ')}`);
    }
    if (err.empty.length) {
      console.error(`    empty (${err.empty.length}): ${err.empty.join(', ')}`);
    }
    if (err.placeholderMismatches.length) {
      console.error(`    placeholder mismatch: ${err.placeholderMismatches.join('; ')}`);
    }
  }
  process.exit(1);
}

console.log(`Locale parity check passed (${files.length} locales, ${baseMap.size} keys each).`);

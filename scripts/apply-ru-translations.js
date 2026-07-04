/**
 * Applies ru translations from strings-ru.json to data files.
 * Usage: node scripts/apply-ru-translations.js
 */
const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '..', 'src', 'data');
const MAP_FILE = path.join(__dirname, 'strings-ru.json');

const map = JSON.parse(fs.readFileSync(MAP_FILE, 'utf8'));

function escapeForTs(str) {
  return str
    .replace(/\\/g, '\\\\')
    .replace(/"/g, '\\"')
    .replace(/\n/g, '\\n');
}

function applyToFile(file) {
  let content = fs.readFileSync(path.join(DATA_DIR, file), 'utf8');
  let count = 0;
  let missing = 0;

  content = content.replace(
    /\{\s*es:\s*"((?:[^"\\]|\\.)*)"\s*(?!,\s*ru:)\}/g,
    (match, rawEs) => {
      const es = rawEs.replace(/\\"/g, '"').replace(/\\n/g, '\n');
      const ru = map[es];
      if (!ru) {
        missing++;
        return match;
      }
      count++;
      return `{ es: "${rawEs}", ru: "${escapeForTs(ru)}" }`;
    }
  );

  fs.writeFileSync(path.join(DATA_DIR, file), content, 'utf8');
  console.log(`${file}: applied ${count}, missing ${missing}`);
}

['source1.ts', 'source4.ts', 'source6.ts', 'source7.ts'].forEach(applyToFile);

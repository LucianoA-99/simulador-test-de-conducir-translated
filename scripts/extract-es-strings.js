/**
 * Extracts all { es: "..." } blocks without ru into a JSON map for translation.
 */
const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '..', 'src', 'data');
const OUT = path.join(__dirname, 'strings-es.json');

const ES_REGEX = /\{\s*es:\s*"((?:[^"\\]|\\.)*)"\s*(?!,\s*ru:)\}/g;

const files = ['source1.ts', 'source4.ts', 'source6.ts', 'source7.ts'];
const strings = new Map();

for (const file of files) {
  const content = fs.readFileSync(path.join(DATA_DIR, file), 'utf8');
  let m;
  const re = new RegExp(ES_REGEX.source, 'g');
  while ((m = re.exec(content)) !== null) {
    const es = m[1].replace(/\\"/g, '"').replace(/\\n/g, '\n');
    if (!strings.has(es)) strings.set(es, '');
  }
}

const obj = Object.fromEntries(strings);
fs.writeFileSync(OUT, JSON.stringify(obj, null, 2), 'utf8');
console.log(`Extracted ${Object.keys(obj).length} unique Spanish strings -> ${OUT}`);

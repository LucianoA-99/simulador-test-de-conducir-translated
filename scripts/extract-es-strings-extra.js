/**
 * Extract Spanish strings from source2, source3, source5, source8 (non-LocalizedText format).
 */
const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '..', 'src', 'data');
const OUT = path.join(__dirname, 'strings-es-extra.json');

const strings = new Map();

function add(s) {
  if (s && s.trim()) strings.set(s, '');
}

function extractQuoted(content, patterns) {
  for (const re of patterns) {
    let m;
    const r = new RegExp(re.source, 'g');
    while ((m = r.exec(content)) !== null) {
      add(m[1].replace(/\\"/g, '"').replace(/\\n/g, '\n'));
    }
  }
}

// source2/3: q: "..." and option: "..."
for (const f of ['source2.ts', 'source3.ts']) {
  const c = fs.readFileSync(path.join(DATA_DIR, f), 'utf8');
  extractQuoted(c, [/\bq:\s*"((?:[^"\\]|\\.)*)"/g, /option:\s*"((?:[^"\\]|\\.)*)"/g]);
}

// source5: Name: "..." inside questions (skip quiz name at top)
const s5 = fs.readFileSync(path.join(DATA_DIR, 'source5.ts'), 'utf8');
extractQuoted(s5, [/Name:\s*"((?:[^"\\]|\\.)*)"/g]);

// source8: text:"..." and options strings
const s8 = fs.readFileSync(path.join(DATA_DIR, 'source8.ts'), 'utf8');
extractQuoted(s8, [/text:\s*"((?:[^"\\]|\\.)*)"/g]);
// options array strings - line-based quoted
s8.replace(/options:\s*\[([\s\S]*?)\]/g, (_, inner) => {
  const r = /"((?:[^"\\]|\\.)*)"/g;
  let m;
  while ((m = r.exec(inner)) !== null) add(m[1].replace(/\\"/g, '"').replace(/\\n/g, '\n'));
  return _;
});

const obj = Object.fromEntries(strings);
fs.writeFileSync(OUT, JSON.stringify(obj, null, 2), 'utf8');
console.log(`Extracted ${Object.keys(obj).length} extra strings -> ${OUT}`);

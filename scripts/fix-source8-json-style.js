/**
 * Fix JSON-style entries at end of source8.ts ("text": "...", "options": [...])
 */
const fs = require('fs');
const path = require('path');
const { parseJsDoubleQuoted } = require('./parse-js-string');

const FILE = path.join(__dirname, '..', 'src', 'data', 'source8.ts');
const map = JSON.parse(fs.readFileSync(path.join(__dirname, 'strings-ru.json'), 'utf8'));

function escapeForTs(str) {
  return str.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, '\\n');
}

function loc(raw, value) {
  const ru = map[value];
  if (!ru) throw new Error(`Missing: ${value.slice(0, 80)}`);
  return `{ es: "${raw}", ru: "${escapeForTs(ru)}" }`;
}

let content = fs.readFileSync(FILE, 'utf8');

content = content.replace(/"text":/g, 'text:');
content = content.replace(/"options":/g, 'options:');
content = content.replace(/"correctIndex":/g, 'correctIndex:');
content = content.replace(/"image":/g, 'image:');

// text: "..." not yet { es
let result = '';
let i = 0;
while (i < content.length) {
  const m = content.slice(i).match(/^text:\s*"/);
  if (m) {
    const q = i + m[0].length - 1;
    const p = parseJsDoubleQuoted(content, q);
    if (p && !content.slice(i, q).includes('{ es:')) {
      result += `text: ${loc(p.raw, p.value)}`;
      i = q + p.length;
      continue;
    }
  }
  result += content[i];
  i++;
}
content = result;

content = content.replace(/options:\s*\[([\s\S]*?)\]/g, (match, inner) => {
  if (inner.includes('{ es:')) return match;
  let out = '';
  let j = 0;
  while (j < inner.length) {
    if (inner[j] === '"') {
      const p = parseJsDoubleQuoted(inner, j);
      if (p) {
        out += loc(p.raw, p.value);
        j += p.length;
        continue;
      }
    }
    out += inner[j];
    j++;
  }
  return `options: [${out}]`;
});

fs.writeFileSync(FILE, content, 'utf8');
console.log('Fixed JSON-style entries in source8');

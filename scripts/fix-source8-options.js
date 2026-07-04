/**
 * Convert any remaining plain strings in source8 options arrays.
 */
const fs = require('fs');
const path = require('path');
const { parseJsDoubleQuoted } = require('./parse-js-string');

const FILE = path.join(__dirname, '..', 'src', 'data', 'source8.ts');
const map = JSON.parse(fs.readFileSync(path.join(__dirname, 'strings-ru.json'), 'utf8'));

function escapeForTs(str) {
  return str.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, '\\n');
}

function convertOptionsInner(inner) {
  let result = '';
  let i = 0;
  let converted = 0;
  while (i < inner.length) {
    if (inner.slice(i).startsWith('{ es:')) {
      let depth = 0;
      let j = i;
      while (j < inner.length) {
        if (inner[j] === '{') depth++;
        if (inner[j] === '}') {
          depth--;
          if (depth === 0) {
            result += inner.slice(i, j + 1);
            i = j + 1;
            break;
          }
        }
        j++;
      }
      continue;
    }
    if (inner[i] === '"') {
      const parsed = parseJsDoubleQuoted(inner, i);
      if (parsed) {
        const ru = map[parsed.value];
        if (ru) {
          result += `{ es: "${parsed.raw}", ru: "${escapeForTs(ru)}" }`;
          converted++;
        } else {
          result += `"${parsed.raw}"`;
          console.warn('Missing:', parsed.value.slice(0, 60));
        }
        i += parsed.length;
        continue;
      }
    }
    result += inner[i];
    i++;
  }
  return { inner: result, converted };
}

let content = fs.readFileSync(FILE, 'utf8');
let total = 0;

content = content.replace(/options:\s*\[([\s\S]*?)\]/g, (match, inner) => {
  if (!inner.includes('"') || !/(?<!\{ es: )"/.test(inner.replace(/\{ es:[^}]+\}/g, ''))) {
    return match;
  }
  const { inner: newInner, converted } = convertOptionsInner(inner);
  total += converted;
  return `options: [${newInner}]`;
});

fs.writeFileSync(FILE, content, 'utf8');
console.log(`Converted ${total} option strings`);

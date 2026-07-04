/**
 * Full source8 migration: all text/options -> { es, ru } using proper JS string parser.
 */
const fs = require('fs');
const path = require('path');
const { parseJsDoubleQuoted } = require('./parse-js-string');

const FILE = path.join(__dirname, '..', 'src', 'data', 'source8.ts');
const RU_FILE = path.join(__dirname, 'strings-ru.json');

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function translateEsToRu(text) {
  const url =
    'https://translate.googleapis.com/translate_a/single?client=gtx&sl=es&tl=ru&dt=t&q=' +
    encodeURIComponent(text);
  const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  return data[0].map((p) => p[0]).join('');
}

function escapeForTs(str) {
  return str.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, '\\n');
}

function localizedBlock(raw, value, map) {
  const ru = map[value];
  if (!ru) throw new Error(`Missing translation: ${value.slice(0, 80)}`);
  return `{ es: "${raw}", ru: "${escapeForTs(ru)}" }`;
}

async function main() {
  let content = fs.readFileSync(FILE, 'utf8');
  const map = JSON.parse(fs.readFileSync(RU_FILE, 'utf8'));

  // Collect all string values from text: and options
  const toTranslate = new Set();
  const scan = (src) => {
    let i = 0;
    while (i < src.length) {
      const textM = src.slice(i).match(/^text:\s*"/);
      if (textM) {
        const q = i + textM[0].length - 1;
        const p = parseJsDoubleQuoted(src, q);
        if (p) {
          if (!map[p.value]) toTranslate.add(p.value);
          i = q + p.length;
          continue;
        }
      }
      if (src[i] === '"' && !src.slice(Math.max(0, i - 8), i).includes('{ es:')) {
        const p = parseJsDoubleQuoted(src, i);
        if (p) {
          if (!map[p.value]) toTranslate.add(p.value);
          i += p.length;
          continue;
        }
      }
      i++;
    }
  };

  const optStart = content.indexOf('export const source');
  scan(content.slice(optStart));

  console.log(`Translating ${toTranslate.size} missing strings...`);
  for (const value of toTranslate) {
    map[value] = await translateEsToRu(value);
    await sleep(100);
  }
  fs.writeFileSync(RU_FILE, JSON.stringify(map, null, 2), 'utf8');

  // Replace import/type
  content = content.replace(/import \{ RawQuestion \}/, 'import { Question }');
  content = content.replace(/export const source:RawQuestion\[\]/, 'export const source:Question[]');

  // Convert text: "..." fields
  let result = '';
  let i = 0;
  while (i < content.length) {
    const textM = content.slice(i).match(/^text:\s*"/);
    if (textM) {
      const q = i + textM[0].length - 1;
      const p = parseJsDoubleQuoted(content, q);
      if (p) {
        result += `text: ${localizedBlock(p.raw, p.value, map)}`;
        i = q + p.length;
        continue;
      }
    }
    result += content[i];
    i++;
  }
  content = result;

  // Convert options array plain strings
  content = content.replace(/options:\s*\[([\s\S]*?)\]/g, (match, inner) => {
    if (!inner.includes('"')) return match;
    let out = '';
    let j = 0;
    while (j < inner.length) {
      if (inner.slice(j).startsWith('{ es:')) {
        let depth = 0;
        let k = j;
        while (k < inner.length) {
          if (inner[k] === '{') depth++;
          if (inner[k] === '}') {
            depth--;
            if (depth === 0) {
              out += inner.slice(j, k + 1);
              j = k + 1;
              break;
            }
          }
          k++;
        }
        continue;
      }
      if (inner[j] === '"') {
        const p = parseJsDoubleQuoted(inner, j);
        if (p) {
          out += localizedBlock(p.raw, p.value, map);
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
  console.log('source8.ts fully migrated');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});

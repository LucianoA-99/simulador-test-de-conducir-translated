/**
 * Extract + translate + fix multiline source8 text fields.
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

async function main() {
  const content = fs.readFileSync(FILE, 'utf8');
  const map = JSON.parse(fs.readFileSync(RU_FILE, 'utf8'));

  const missing = new Map();
  let i = 0;
  while (i < content.length) {
    const m = content.slice(i).match(/^text:\s*"/);
    if (m) {
      const q = i + m[0].length - 1;
      const parsed = parseJsDoubleQuoted(content, q);
      if (parsed) {
        if (!map[parsed.value]) missing.set(parsed.value, parsed.raw);
        i = q + parsed.length;
        continue;
      }
    }
    i++;
  }

  console.log(`Missing multiline translations: ${missing.size}`);

  for (const [value, raw] of missing) {
    map[value] = await translateEsToRu(value);
    await sleep(120);
  }

  fs.writeFileSync(RU_FILE, JSON.stringify(map, null, 2), 'utf8');

  let result = '';
  i = 0;
  let converted = 0;
  while (i < content.length) {
    const m = content.slice(i).match(/^text:\s*"/);
    if (m) {
      const q = i + m[0].length - 1;
      const parsed = parseJsDoubleQuoted(content, q);
      if (parsed) {
        const ru = map[parsed.value];
        if (ru) {
          result += `text: { es: "${parsed.raw}", ru: "${escapeForTs(ru)}" }`;
          converted++;
          i = q + parsed.length;
          continue;
        }
      }
    }
    result += content[i];
    i++;
  }

  fs.writeFileSync(FILE, result, 'utf8');
  console.log(`Converted ${converted} multiline text fields`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});

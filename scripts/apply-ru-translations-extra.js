/**
 * Applies ru to source2, source3, source5, source8 (legacy string fields).
 */
const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '..', 'src', 'data');
const map = JSON.parse(fs.readFileSync(path.join(__dirname, 'strings-ru.json'), 'utf8'));

function escapeForTs(str) {
  return str.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, '\\n');
}

function localized(esRaw) {
  const es = esRaw.replace(/\\"/g, '"').replace(/\\n/g, '\n');
  const ru = map[es];
  if (!ru) return null;
  return `{ es: "${esRaw}", ru: "${escapeForTs(ru)}" }`;
}

function applyField(content, field) {
  const re = new RegExp(`(${field}):\\s*"((?:[^"\\\\]|\\\\.)*)"`, 'g');
  return content.replace(re, (match, name, rawEs) => {
    const loc = localized(rawEs);
    return loc ? `${name}: ${loc}` : match;
  });
}

function applySource8Options(content) {
  return content.replace(/options:\s*\[([\s\S]*?)\]/g, (match, inner) => {
    if (inner.includes('{ es:')) return match;
    const newInner = inner.replace(/"((?:[^"\\]|\\.)*)"/g, (m, rawEs) => {
      const loc = localized(rawEs);
      return loc || m;
    });
    return `options: [${newInner}]`;
  });
}

function applyFile2or3(file) {
  let c = fs.readFileSync(path.join(DATA_DIR, file), 'utf8');
  c = applyField(c, 'q');
  c = applyField(c, 'option');
  fs.writeFileSync(path.join(DATA_DIR, file), c, 'utf8');
  console.log('Updated', file);
}

function applySource5() {
  let c = fs.readFileSync(path.join(DATA_DIR, 'source5.ts'), 'utf8');
  c = applyField(c, 'Name');
  fs.writeFileSync(path.join(DATA_DIR, 'source5.ts'), c, 'utf8');
  console.log('Updated source5.ts');
}

function applySource8() {
  let c = fs.readFileSync(path.join(DATA_DIR, 'source8.ts'), 'utf8');
  c = c.replace(/import \{ RawQuestion \}/, 'import { Question }');
  c = c.replace(/export const source:RawQuestion\[\]/, 'export const source:Question[]');
  c = applyField(c, 'text');
  c = applySource8Options(c);
  fs.writeFileSync(path.join(DATA_DIR, 'source8.ts'), c, 'utf8');
  console.log('Updated source8.ts');
}

applyFile2or3('source2.ts');
applyFile2or3('source3.ts');
applySource5();
applySource8();

/**
 * Batch-translate strings-es.json -> strings-ru.json (resumable, concurrent).
 */
const fs = require('fs');
const path = require('path');

const ES_FILE = path.join(__dirname, 'strings-es.json');
const RU_FILE = path.join(__dirname, 'strings-ru.json');
const CONCURRENCY = 12;
const BATCH_DELAY_MS = 100;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function translateEsToRu(text) {
  const url =
    'https://translate.googleapis.com/translate_a/single?client=gtx&sl=es&tl=ru&dt=t&q=' +
    encodeURIComponent(text);
  const res = await fetch(url, {
    headers: { 'User-Agent': 'Mozilla/5.0' },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  return data[0].map((part) => part[0]).join('');
}

async function main() {
  const esMap = JSON.parse(fs.readFileSync(ES_FILE, 'utf8'));
  let ruMap = fs.existsSync(RU_FILE)
    ? JSON.parse(fs.readFileSync(RU_FILE, 'utf8'))
    : {};

  const pending = Object.keys(esMap).filter((es) => !ruMap[es] || !ruMap[es].length);
  console.log(`Pending: ${pending.length} / ${Object.keys(esMap).length}`);

  let done = 0;
  for (let i = 0; i < pending.length; i += CONCURRENCY) {
    const batch = pending.slice(i, i + CONCURRENCY);
    const results = await Promise.all(
      batch.map(async (es) => {
        const ru = await translateEsToRu(es);
        return [es, ru];
      })
    );
    for (const [es, ru] of results) {
      ruMap[es] = ru;
      done++;
    }
    fs.writeFileSync(RU_FILE, JSON.stringify(ruMap, null, 2), 'utf8');
    if (done % 60 === 0 || i + CONCURRENCY >= pending.length) {
      console.log(`Progress: +${done} this run (${Object.keys(ruMap).filter((k) => ruMap[k]).length} total)`);
    }
    await sleep(BATCH_DELAY_MS);
  }

  fs.writeFileSync(RU_FILE, JSON.stringify(ruMap, null, 2), 'utf8');
  console.log(`Done. Translated ${done} in this run.`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});

/**
 * Parse a JS/TS double-quoted string starting at content[start] (must be '"').
 * Returns { raw: source slice inside quotes, value: decoded string, length: total consumed }.
 */
function parseJsDoubleQuoted(content, start) {
  if (content[start] !== '"') return null;
  let i = start + 1;
  let raw = '';
  let value = '';
  while (i < content.length) {
    const ch = content[i];
    if (ch === '"') {
      return { raw, value, length: i - start + 1 };
    }
    if (ch === '\\') {
      const next = content[i + 1];
      if (next === '\r' || next === '\n') {
        // Line continuation: not part of string value
        raw += ch;
        i++;
        if (content[i] === '\r') {
          raw += content[i];
          i++;
        }
        if (content[i] === '\n') {
          raw += content[i];
          i++;
        }
        continue;
      }
      raw += ch + next;
      if (next === 'n') value += '\n';
      else if (next === 't') value += '\t';
      else if (next === '"') value += '"';
      else if (next === '\\') value += '\\';
      else value += next;
      i += 2;
      continue;
    }
    raw += ch;
    value += ch;
    i++;
  }
  return null;
}

module.exports = { parseJsDoubleQuoted };

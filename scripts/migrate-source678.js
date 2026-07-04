/**
 * Safe migration for source6/source8 to LocalizedText format.
 */
const fs = require('fs');
const path = require('path');

function wrapBareStrings(content) {
    let result = '';
    let i = 0;

    while (i < content.length) {
        const wrapped = content.slice(i).match(/^\{ es: "((?:[^"\\]|\\.)*)" \}/);
        if (wrapped) {
            result += wrapped[0];
            i += wrapped[0].length;
            continue;
        }

        const quoted = content.slice(i).match(/^"((?:[^"\\]|\\.)*)"/);
        if (quoted) {
            result += `{ es: "${quoted[1]}" }`;
            i += quoted[0].length;
            continue;
        }

        result += content[i];
        i++;
    }

    return result;
}

function migrateQuestionFile(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');

    content = content.replace(/"text":/g, 'text:');
    content = content.replace(/"options":/g, 'options:');
    content = content.replace(/"correctIndex":/g, 'correctIndex:');
    content = content.replace(/"image":/g, 'image:');

    content = content.replace(
        /text:\s*(?!\{ es: )"((?:[^"\\]|\\.)*)"/g,
        'text: { es: "$1" }'
    );

    content = content.replace(
        /const __formas_juridicas__ = \[([\s\S]*?)\]/,
        (match, inner) => `const __formas_juridicas__ = [${wrapBareStrings(inner)}]`
    );

    content = content.replace(/options:\s*\[([\s\S]*?)\]/g, (match, inner) => {
        if (inner.includes('__formas_juridicas__') || inner.includes('.map(')) {
            return match;
        }
        return `options: [${wrapBareStrings(inner)}]`;
    });

    fs.writeFileSync(filePath, content, 'utf8');
    console.log('Migrated', filePath);
}

function fixMapOptions(content) {
    return content
        .replace(/\.map\(n=>\`la \$\{n\}\`\)/g, '.map(n=>({ es: `la ${n}` }))')
        .replace(/\.map\(n=>\`En \(\$\{n\}\)\`\)/g, '.map(n=>({ es: `En (${n})` }))');
}

const dataDir = path.join(__dirname, '..', 'src', 'data');

for (const file of ['source6.ts', 'source8.ts']) {
    const filePath = path.join(dataDir, file);
    migrateQuestionFile(filePath);
    let content = fs.readFileSync(filePath, 'utf8');
    content = fixMapOptions(content);
    fs.writeFileSync(filePath, content, 'utf8');
}

console.log('Done.');

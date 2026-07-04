/**
 * One-time migration: wraps string text fields in { es: "..." }.
 * Run: node scripts/migrate-localized-text.js
 */
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..', 'src', 'data');

function wrapTextFields(content) {
    if (content.includes('text: { es:')) {
        return content;
    }

    let result = content.replace(
        /text:\s*"((?:[^"\\]|\\.)*)"/g,
        'text: { es: "$1" }'
    );

    result = result.replace(
        /text:\s*'((?:[^'\\]|\\.)*)'/g,
        "text: { es: '$1' }"
    );

    return result;
}

function wrapOptionsArrayStrings(content) {
    return content.replace(
        /options:\s*\[([\s\S]*?)\]/g,
        (match, inner) => {
            const wrapped = inner.replace(
                /^(\s*)"((?:[^"\\]|\\.)*)",?\s*$/gm,
                '$1{ es: "$2" },'
            );
            return `options: [${wrapped}]`;
        }
    );
}

function migrateSource1Or4(filePath) {
    const content = fs.readFileSync(filePath, 'utf8');
    fs.writeFileSync(filePath, wrapTextFields(content), 'utf8');
    console.log('Migrated', filePath);
}

function migrateQuestionArray(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');

    content = content.replace(
        /text:\s*"((?:[^"\\]|\\.)*)"/g,
        'text: { es: "$1" }'
    );

    content = wrapOptionsArrayStrings(content);

    fs.writeFileSync(filePath, content, 'utf8');
    console.log('Migrated', filePath);
}

migrateSource1Or4(path.join(root, 'source1.ts'));
migrateSource1Or4(path.join(root, 'source4.ts'));
migrateQuestionArray(path.join(root, 'source6.ts'));
migrateQuestionArray(path.join(root, 'source7.ts'));
migrateQuestionArray(path.join(root, 'source8.ts'));

console.log('Done.');

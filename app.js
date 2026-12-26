const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src');
const dbDir = path.join(__dirname, 'db');
const outFile = path.join(dbDir, 'data.json');

const items = [];

if (fs.existsSync(srcDir)) {
  const files = fs.readdirSync(srcDir).filter(f => f.endsWith('.html'));
  for (const file of files.sort()) {
    const name = file.replace(/\.html$/, '');
    items.push({
      name,
      file,
      url: `src/${file}`
    });
  }
}

if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

fs.writeFileSync(outFile, JSON.stringify(items, null, 2) + '\n');
console.log(`Generated ${outFile} with ${items.length} item(s).`);

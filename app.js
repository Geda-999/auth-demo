const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src');
const dbDir = path.join(__dirname, 'db');
const outFile = path.join(dbDir, 'data.json');

const items = [];

function walkDir(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      walkDir(fullPath);
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      // 相对于 src 的路径，并统一使用正斜杠（兼容 Windows）
      const relPath = path.relative(srcDir, fullPath).split(path.sep).join('/');
      const name = path.basename(entry.name, '.html');

      items.push({
        name,
        file: relPath,
        url: `src/${relPath}`
      });
    }
  }
}

if (fs.existsSync(srcDir)) {
  walkDir(srcDir);
  // 按 URL 字母顺序排序，输出更稳定
  items.sort((a, b) => a.url.localeCompare(b.url));
}

if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

fs.writeFileSync(outFile, JSON.stringify(items, null, 2) + '\n');
console.log(`Generated ${outFile} with ${items.length} item(s).`);

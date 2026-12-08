import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const [major, minor] = process.versions.node.split('.').map(Number);
const supported = (major === 20 && minor >= 19) || (major === 22 && minor >= 12) || major > 22;
console.log('Node.js: ' + process.version);
if (!supported) {
  console.error('このベースの依存関係に合うNode.jsが必要です。Codexに環境確認を依頼してください。');
  process.exit(1);
}
const root = fileURLToPath(new URL('../', import.meta.url));
if (!existsSync(path.join(root, 'node_modules/vite/bin/vite.js'))) {
  console.error('依存関係が未準備です。このフォルダーで npm ci を実行してから起動してください。');
  process.exit(1);
}
console.log('起動に必要な環境を確認しました。npm run dev で練習を始められます。');

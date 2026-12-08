import { spawnSync } from 'node:child_process';
import { access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { packageFolder } from './zip-folder.mjs';

const project = fileURLToPath(new URL('../', import.meta.url));
const cli = path.join(project, 'node_modules/vite/bin/vite.js');
try { await access(cli); } catch {
  console.error('先にこのプロジェクトで npm ci を実行して、事前の起動確認をしてください。');
  process.exit(1);
}
const build = spawnSync(process.execPath, [cli, 'build'], { cwd: project, stdio: 'inherit' });
if (build.error || build.status !== 0) process.exit(build.status || 1);
const directory = path.join(project, 'dist');
const destination = path.join(project, 'delivery/lp-public.zip');
const note = 'LP公開用ファイル\n\nZIPを解凍し、index.htmlが直下にあるフォルダーを静的ホスティングへアップロードします。\nHTMLのダブルクリックではなく、HTTPプレビューか公開URLで確認してください。\n変更するときは元のプロジェクトを編集し、npm run packageで再作成します。\n制作見本の予約・SNS・住所・地図・noindex等は、本番の確認済み情報と要件へ置き換えます。\n';
const result = await packageFolder(directory, destination, [{ name: 'README-DELIVERY.txt', content: note }]);
console.log('公開用ZIPを作成しました: ' + result.destination + ' (' + result.files + ' files)');

import { readdir, readFile, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { deflateRawSync } from 'node:zlib';

const table = Array.from({ length: 256 }, (_, value) => {
  for (let bit = 0; bit < 8; bit++) value = value & 1 ? 0xedb88320 ^ (value >>> 1) : value >>> 1;
  return value >>> 0;
});
function crc32(data) {
  let value = 0xffffffff;
  for (const byte of data) value = table[(value ^ byte) & 255] ^ (value >>> 8);
  return (value ^ 0xffffffff) >>> 0;
}
export async function packageFolder(directory, destination, extras = []) {
  const entries = [];
  async function visit(folder) {
    for (const item of (await readdir(folder, { withFileTypes: true })).sort((a, b) => a.name.localeCompare(b.name))) {
      const filename = path.join(folder, item.name);
      if (item.isDirectory()) await visit(filename);
      else if (item.isFile()) entries.push({ name: path.relative(directory, filename).split(path.sep).join('/'), data: await readFile(filename) });
    }
  }
  await visit(directory);
  entries.push(...extras.map(item => ({ name: item.name, data: Buffer.from(item.content, 'utf8') })));
  if (!entries.length || entries.length > 65535) throw new Error('公開ファイルの数を確認してください。');
  const localParts = [], centralParts = [];
  let offset = 0;
  for (const entry of entries) {
    if (entry.name.startsWith('/') || entry.name.split('/').includes('..')) throw new Error('公開ファイルのパスが不正です。');
    const name = Buffer.from(entry.name, 'utf8');
    const packed = deflateRawSync(entry.data);
    if (entry.data.length > 0xffffffff || packed.length > 0xffffffff || offset > 0xffffffff) throw new Error('このZIP作成は4GB未満のLP用です。');
    const crc = crc32(entry.data);
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0); local.writeUInt16LE(20, 4); local.writeUInt16LE(0x800, 6); local.writeUInt16LE(8, 8);
    local.writeUInt16LE(33, 12); local.writeUInt32LE(crc, 14); local.writeUInt32LE(packed.length, 18); local.writeUInt32LE(entry.data.length, 22); local.writeUInt16LE(name.length, 26);
    localParts.push(local, name, packed);
    const central = Buffer.alloc(46);
    central.writeUInt32LE(0x02014b50, 0); central.writeUInt16LE(20, 4); central.writeUInt16LE(20, 6); central.writeUInt16LE(0x800, 8); central.writeUInt16LE(8, 10);
    central.writeUInt16LE(33, 14); central.writeUInt32LE(crc, 16); central.writeUInt32LE(packed.length, 20); central.writeUInt32LE(entry.data.length, 24); central.writeUInt16LE(name.length, 28); central.writeUInt32LE(offset, 42);
    centralParts.push(central, name);
    offset += local.length + name.length + packed.length;
  }
  const central = Buffer.concat(centralParts);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0); end.writeUInt16LE(entries.length, 8); end.writeUInt16LE(entries.length, 10); end.writeUInt32LE(central.length, 12); end.writeUInt32LE(offset, 16);
  await mkdir(path.dirname(destination), { recursive: true });
  await writeFile(destination, Buffer.concat([...localParts, central, end]));
  return { files: entries.length, destination };
}

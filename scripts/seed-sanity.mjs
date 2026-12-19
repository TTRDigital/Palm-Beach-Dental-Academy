// Loads the starting content (content/seed.mjs) and its images into Sanity.
//
//   SANITY_WRITE_TOKEN=... npm run seed            create documents that do not exist yet
//   SANITY_WRITE_TOKEN=... npm run seed -- --force overwrite existing documents with the seed
//
// Without --force it never touches a document an editor has already changed.
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { documents } from '../content/seed.mjs';
import { toBlocks, newKey } from '../content/rich.mjs';

const projectId = 'kzm0bb3d';
const dataset = 'production';
const api = `https://${projectId}.api.sanity.io/v2024-01-01`;
const token = process.env.SANITY_WRITE_TOKEN;
const force = process.argv.includes('--force');
const assetsDir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'src', 'assets');
const headers = token ? { Authorization: `Bearer ${token}` } : {};
const mime = { jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp' };

async function call(url, init = {}) {
  const res = await fetch(url, { ...init, headers: { ...headers, ...init.headers } });
  const text = await res.text();
  if (!res.ok) throw new Error(`${res.status} ${url.replace(api, '')}: ${text.slice(0, 300)}`);
  return JSON.parse(text);
}

const uploaded = new Map();
async function upload(file) {
  if (!uploaded.has(file)) {
    const body = await readFile(path.join(assetsDir, file));
    const out = await call(`${api}/assets/images/${dataset}?filename=${encodeURIComponent(file)}`, {
      method: 'POST', headers: { 'Content-Type': mime[file.split('.').pop()] }, body,
    });
    uploaded.set(file, out.document._id);
    console.log(`  image  ${file}`);
  }
  return uploaded.get(file);
}

async function convert(v) {
  if (Array.isArray(v)) {
    const items = await Promise.all(v.map(convert));
    return items.map((x) => (x && typeof x === 'object' && !Array.isArray(x) ? { _key: newKey(), ...x } : x));
  }
  if (v && typeof v === 'object') {
    if ('_img' in v) return { _type: 'image', alt: v.alt, asset: { _type: 'reference', _ref: await upload(v._img) } };
    if ('_pt' in v) return toBlocks(v._pt);
    const out = {};
    for (const [k, x] of Object.entries(v)) out[k] = await convert(x);
    return out;
  }
  return v;
}

const mutations = [];
for (const [id, doc] of Object.entries(documents)) {
  console.log(doc.title);
  const body = { _id: id, _type: id, ...(await convert(doc.data)) };
  mutations.push(force ? { createOrReplace: body } : { createIfNotExists: body });
}
const result = await call(`${api}/data/mutate/${dataset}?returnIds=true`, {
  method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ mutations }),
});
console.log(`Done: ${result.results.length} documents ${force ? 'written' : 'created if missing'}.`);

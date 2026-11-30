// Downloads product photos into public/images/ so the store never depends on
// a remote image host while running. Existing files are kept, so you can drop in
// your own photos (same file names) and re-run safely.
//
//   npm run images
//
// Each target lists several candidate URLs; the first one that returns a real
// image wins. Anything that fails shows a neutral placeholder in the store.

import { mkdir, writeFile, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'public', 'images');

const unsplash = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=75`;
const flickr = (kw, lock, w = 800, h = 1000) => `https://loremflickr.com/${w}/${h}/${kw}?lock=${lock}`;
const many = (kws, w, h) => kws.flatMap((kw, i) => [flickr(kw, i * 10 + 1, w, h), flickr(kw, i * 10 + 2, w, h), flickr(kw, i * 10 + 3, w, h)]);

const targets = {
  '1.jpg': [unsplash('1556196148-1fb724238998'), ...many(['headphones'])],
  '2.jpg': [unsplash('1721535731471-3c18d2317e98'), ...many(['keyboard'])],
  '3.jpg': [unsplash('1669985457924-4d0a9bfab356'), ...many(['mouse'])],
  '4.jpg': many(['speaker', 'bluetooth']),
  '5.jpg': many(['laptop', 'macbook']),
  '6.jpg': many(['tshirt', 'tee']),
  '7.jpg': many(['shirt', 'linen']),
  '8.jpg': many(['sneakers', 'shoes']),
  '9.jpg': many(['sweater', 'knitwear']),
  '10.jpg': many(['trousers', 'pants']),
  '11.jpg': many(['mug', 'coffee']),
  '12.jpg': many(['candle']),
  '13.jpg': many(['blanket', 'throw']),
  '14.jpg': many(['lamp']),
  '15.jpg': many(['basket']),
  '16.jpg': many(['backpack', 'bag']),
  '17.jpg': many(['wallet', 'leather']),
  '18.jpg': many(['sunglasses']),
  '19.jpg': many(['wristwatch', 'watch']),
  '20.jpg': many(['beanie', 'hat']),
  'hero.jpg': many(['fashion', 'clothing'], 1400, 1000),
  'promo.jpg': many(['clothing', 'knitwear'], 1000, 800),
};

const exists = (file) => access(file).then(() => true, () => false);

async function tryDownload(url) {
  try {
    const res = await fetch(url, { redirect: 'follow', signal: AbortSignal.timeout(25000) });
    if (!res.ok) return null;
    if (!(res.headers.get('content-type') || '').startsWith('image/')) return null;
    const buf = Buffer.from(await res.arrayBuffer());
    return buf.length > 8000 ? buf : null; // tiny files are error placeholders
  } catch {
    return null;
  }
}

async function fetchTarget([name, urls]) {
  const file = path.join(OUT, name);
  if (await exists(file)) return { name, status: 'kept' };
  for (const url of urls) {
    const buf = await tryDownload(url);
    if (buf) {
      await writeFile(file, buf);
      return { name, status: 'saved', url };
    }
  }
  return { name, status: 'FAILED' };
}

await mkdir(OUT, { recursive: true });
const entries = Object.entries(targets);
const results = [];
const queue = [...entries];

// 4 downloads at a time
await Promise.all(
  Array.from({ length: 4 }, async () => {
    while (queue.length) {
      const result = await fetchTarget(queue.shift());
      results.push(result);
      console.log(`${result.status.padEnd(7)} ${result.name}`);
    }
  })
);

const failed = results.filter((r) => r.status === 'FAILED');
console.log(`\n${results.length - failed.length}/${results.length} images ready in public/images/`);
if (failed.length) {
  console.log('Failed: ' + failed.map((f) => f.name).join(', '));
  console.log('Put your own photos with those exact file names in public/images/, or run the script again.');
  process.exitCode = 1;
}

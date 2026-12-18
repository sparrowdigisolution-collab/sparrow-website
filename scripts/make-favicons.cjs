// Builds the favicon set from the circular Sparrow emblem (src/assets/sparrow-emblem.jpg).
const sharp = require('sharp'), fs = require('fs');
(async () => {
  const cx = 618, cy = 625, r = 578, size = r * 2;
  const mask = Buffer.from(`<svg width="${size}" height="${size}"><circle cx="${r}" cy="${r}" r="${r}" fill="#fff"/></svg>`);
  const circle = await sharp('src/assets/sparrow-emblem.jpg')
    .extract({ left: cx - r, top: cy - r, width: size, height: size })
    .ensureAlpha().composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer();
  const out = (n) => sharp(circle).resize(n, n, { kernel: 'lanczos3' }).png({ compressionLevel: 9 });
  for (const [f, n] of [['favicon-48x48',48],['favicon-96x96',96],['favicon-192x192',192],['favicon-512x512',512],['favicon',96],['sparrow-bird-icon',512]])
    await out(n).toFile(`public/${f}.png`);
  // iOS ignores transparency: place emblem on cream
  await sharp({ create: { width: 180, height: 180, channels: 4, background: '#fbf6ec' } })
    .composite([{ input: await out(156).toBuffer(), gravity: 'centre' }]).png().toFile('public/apple-touch-icon.png');
  // ICO (PNG-compressed entries)
  const sizes = [16, 32, 48], pngs = await Promise.all(sizes.map(n => out(n).toBuffer()));
  const head = Buffer.alloc(6); head.writeUInt16LE(1, 2); head.writeUInt16LE(sizes.length, 4);
  let off = 6 + 16 * sizes.length; const dir = [];
  sizes.forEach((n, i) => { const e = Buffer.alloc(16); e[0] = n; e[1] = n; e.writeUInt16LE(1, 4); e.writeUInt16LE(32, 6); e.writeUInt32LE(pngs[i].length, 8); e.writeUInt32LE(off, 12); off += pngs[i].length; dir.push(e); });
  fs.writeFileSync('public/favicon.ico', Buffer.concat([head, ...dir, ...pngs]));
  const b64 = (await out(128).toBuffer()).toString('base64');
  fs.writeFileSync('public/favicon.svg', `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 128 128"><image width="128" height="128" xlink:href="data:image/png;base64,${b64}"/></svg>`);
})();

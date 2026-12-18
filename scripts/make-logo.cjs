// Builds transparent Sparrow logo assets from the supplied brand artwork.
const sharp = require('sharp');
const src = process.argv[2];
const outDir = process.argv[3];
(async () => {
  const { data, info } = await sharp(src).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const mk = (rgb) => {
    const out = Buffer.alloc(w * h * 4);
    for (let i = 0; i < w * h; i++) {
      const r = data[i*3], g = data[i*3+1], b = data[i*3+2];
      const l = 0.299*r + 0.587*g + 0.114*b;
      // dark ink -> opaque, warm glow / wall -> transparent
      let a = (150 - l) / 70; a = Math.max(0, Math.min(1, a));
      out[i*4]=rgb[0]; out[i*4+1]=rgb[1]; out[i*4+2]=rgb[2]; out[i*4+3]=Math.round(a*255);
    }
    return sharp(out, { raw: { width: w, height: h, channels: 4 } });
  };
  const ink=[26,17,10], light=[247,238,222];
  for (const [name, rgb] of [['ink', ink], ['light', light]]) {
    const full = await mk(rgb).png().toBuffer();
    const trimmed = sharp(full).trim({ threshold: 5 });
    await trimmed.clone().resize({ width: 1200 }).png().toFile(`${outDir}/sparrow-logo-${name}.png`);
    await trimmed.clone().resize({ width: 600 }).webp({ quality: 90 }).toFile(`${outDir}/sparrow-logo-${name}.webp`);
    // bird emblem: top ~ 36% of the artwork, crop before trim
    const bird = sharp(full).extract({ left: Math.round(w*0.27), top: Math.round(h*0.08), width: Math.round(w*0.50), height: Math.round(h*0.34) }).trim({ threshold: 5 });
    await bird.clone().resize({ height: 256 }).png().toFile(`${outDir}/sparrow-bird-${name}.png`);
  }
  console.log('ok', w, h);
})();

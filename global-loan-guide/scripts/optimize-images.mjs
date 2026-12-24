import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const sourceDir = path.resolve('src/assets/images');
const outputDir = path.resolve('public/images');

await fs.mkdir(outputDir, { recursive: true });

const files = (await fs.readdir(sourceDir)).filter((file) => /\\.(jpe?g|png)$/i.test(file));
let originalBytes = 0;
let optimizedBytes = 0;

for (const file of files) {
  const input = path.join(sourceDir, file);
  const output = path.join(outputDir, `${path.parse(file).name}.webp`);
  const result = await sharp(input)
    .rotate()
    .resize({ width: 1920, height: 1440, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 78, effort: 5, smartSubsample: true })
    .toFile(output);

  const stat = await fs.stat(input);
  originalBytes += stat.size;
  optimizedBytes += result.size;
  console.log(`Optimized ${file}: ${Math.round(stat.size / 1024)} KB -> ${Math.round(result.size / 1024)} KB`);
}

const reduction = originalBytes ? ((1 - optimizedBytes / originalBytes) * 100).toFixed(1) : '0.0';
console.log(`Image optimization complete: ${files.length} images, ${reduction}% smaller overall.`);

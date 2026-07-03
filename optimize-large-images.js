import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const publicDir = path.resolve('public');

async function run() {
  const files = ['About image.jpg', 'contribute image.jpg'];
  for (const f of files) {
    const input = path.join(publicDir, f);
    if (!fs.existsSync(input)) continue;
    
    const outName = f.replace('.jpg', '.webp');
    const output = path.join(publicDir, outName);
    
    await sharp(input)
      .resize(1920, 1080, { fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 80, effort: 6 })
      .toFile(output);
      
    console.log(`Optimized ${f} to ${outName}`);
  }
}

run().catch(console.error);

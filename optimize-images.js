import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const publicDir = path.resolve('public');

const imagesToOptimize = [
  { name: 'Logo2.webp', width: 150 },
  { name: 'President.webp', width: 362 },
  { name: 'Nosipho Mkhwanazi.webp', width: 150 },
  { name: 'Dr Thobeka.webp', width: 150 },
  { name: 'Sbu.webp', width: 150 },
  { name: 'Dr Vusi.webp', width: 150 },
  { name: 'Dr Nkose.webp', width: 150 },
  { name: 'Dr Chris.webp', width: 150 },
  { name: 'Sam.webp', width: 150 },
  { name: 'Prof Khubisa.webp', width: 150 },
];

async function optimizeImages() {
  for (const img of imagesToOptimize) {
    const inputPath = path.join(publicDir, img.name);
    
    if (fs.existsSync(inputPath)) {
      console.log(`Optimizing ${img.name}...`);
      const tempPath = path.join(publicDir, `opt_${img.name}`);
      
      try {
        await sharp(inputPath)
          .resize(img.width)
          .webp({ quality: 80, effort: 6 })
          .toFile(tempPath);
        
        console.log(`Successfully optimized to opt_${img.name}`);
      } catch (err) {
        console.error(`Error optimizing ${img.name}:`, err);
      }
    } else {
      console.log(`File not found: ${img.name}`);
    }
  }
}

optimizeImages().catch(console.error);

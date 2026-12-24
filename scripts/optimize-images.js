const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const PUBLIC_DIR = path.join(__dirname, '..', 'public');

async function getAllImages(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  for (const file of list) {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    if (stat && stat.isDirectory()) {
      results = results.concat(await getAllImages(filePath));
    } else {
      const ext = path.extname(file).toLowerCase();
      if (['.png', '.jpg', '.jpeg'].includes(ext)) {
        results.push(filePath);
      }
    }
  }
  return results;
}

async function optimizeImages() {
  console.log('🔍 Scanning public directory for images...');
  const images = await getAllImages(PUBLIC_DIR);
  console.log(`Found ${images.length} images to optimize.`);

  let totalBefore = 0;
  let totalAfter = 0;
  let webpGenerated = 0;
  let inPlaceOptimized = 0;

  for (let i = 0; i < images.length; i++) {
    const file = images[i];
    const ext = path.extname(file).toLowerCase();
    const stat = fs.statSync(file);
    const sizeBefore = stat.size;
    totalBefore += sizeBefore;

    try {
      // 1. Generate .webp version if not already exists
      const webpPath = file.substring(0, file.length - ext.length) + '.webp';
      if (!fs.existsSync(webpPath)) {
        await sharp(file)
          .webp({ quality: 80, effort: 4 })
          .toFile(webpPath);
        webpGenerated++;
      }

      // 2. In-place compression of original PNG/JPG if > 100KB
      if (sizeBefore > 100 * 1024) {
        let compressedBuf;
        if (ext === '.png') {
          compressedBuf = await sharp(file)
            .png({ quality: 82, compressionLevel: 9, effort: 7 })
            .toBuffer();
        } else {
          compressedBuf = await sharp(file)
            .jpeg({ quality: 82, mozjpeg: true })
            .toBuffer();
        }

        if (compressedBuf.length < sizeBefore * 0.95) {
          fs.writeFileSync(file, compressedBuf);
          totalAfter += compressedBuf.length;
          inPlaceOptimized++;
        } else {
          totalAfter += sizeBefore;
        }
      } else {
        totalAfter += sizeBefore;
      }
    } catch (err) {
      console.warn(`Could not process ${file}:`, err.message);
      totalAfter += sizeBefore;
    }

    if ((i + 1) % 25 === 0 || i === images.length - 1) {
      console.log(`Processed ${i + 1}/${images.length} images...`);
    }
  }

  const savedMB = ((totalBefore - totalAfter) / (1024 * 1024)).toFixed(2);
  console.log('────────────────────────────────────────');
  console.log(`✅ Image optimization complete!`);
  console.log(`• Total images scanned: ${images.length}`);
  console.log(`• WebP versions created: ${webpGenerated}`);
  console.log(`• In-place compressed: ${inPlaceOptimized}`);
  console.log(`• Original total size: ${(totalBefore / (1024 * 1024)).toFixed(2)} MB`);
  console.log(`• Optimized total size: ${(totalAfter / (1024 * 1024)).toFixed(2)} MB`);
  console.log(`• Direct disk savings: ${savedMB} MB`);
  console.log('────────────────────────────────────────');
}

optimizeImages().catch((err) => {
  console.error('Image optimization failed:', err);
  process.exit(1);
});
